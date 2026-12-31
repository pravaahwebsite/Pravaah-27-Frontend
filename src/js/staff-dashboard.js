import { request, sessionKey } from "./pravaah-auth.js?v=13";

const label = {
  user: "User", scanner: "Scanner", admin: "Admin", superadmin: "SuperAdmin", superaccount: "SuperAccount",
};
const byId = (id) => document.getElementById(id);
const status = byId("staff-status");
const dataLoader = byId("staff-data-loader");
const loaderRing = document.querySelector("#cosmic-page-loader .circular-dotted-loader-container");
if (loaderRing) dataLoader.append(loaderRing.cloneNode(true));
const badge = byId("staff-role");
const metrics = byId("staff-metrics");
const overview = byId("staff-overview");
const passPanel = byId("staff-passes");
const stayPanel = byId("staff-stay");
const eventPanel = byId("staff-events");
const searchPanel = byId("staff-search");
const scanner = byId("staff-scanner");
const scannerJump = byId("staff-scanner-jump");
const paymentReview = byId("staff-payment-review");
const paymentHistory = byId("staff-payment-history");
const sponsorInquiries = byId("staff-sponsor-inquiries");
const recentPanel = byId("staff-recent");
const day = byId("staff-day");
const stayDay = byId("staff-stay-day");
const eventSelect = byId("staff-event");
const roles = byId("staff-roles");
const primary = byId("staff-primary");
const roleForm = byId("staff-role-form");
const primaryForm = byId("staff-primary-form");
const dialog = byId("staff-transfer-dialog");
const transferButton = dialog.querySelector("[data-transfer]");
const transferError = byId("staff-transfer-status");
const formatRupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const formatNumber = new Intl.NumberFormat("en-IN");
const colors = ["#5ef2ff", "#9b7bff", "#ff6fb5", "#ffc560"];
let transferEmail;
let latestRequest = 0;
let eventCounts = {};

function fillMetrics(container, stats) {
  container.replaceChildren();
  for (const [name, value, share] of stats) {
    if (value === undefined) continue;
    const tile = document.createElement("div");
    tile.className = "stat";
    const title = document.createElement("span");
    title.className = "mute";
    title.textContent = name;
    const count = document.createElement("b");
    count.textContent = typeof value === "number" ? formatNumber.format(value) : value;
    tile.append(title, count);
    if (share) {
      const [total, color] = share;
      const percentage = total > 0 ? (value / total) * 100 : 0;
      const track = document.createElement("div");
      track.className = "bar";
      track.setAttribute("aria-hidden", "true");
      const fill = document.createElement("i");
      fill.style.width = `${percentage}%`;
      fill.style.setProperty("--c", color);
      const caption = document.createElement("span");
      caption.className = "mute";
      caption.textContent = `${Math.round(percentage)}% of ${formatNumber.format(total)}`;
      track.append(fill);
      tile.append(track, caption);
    }
    container.append(tile);
  }
}

function showRing(container, stops, number, label) {
  const ring = document.createElement("div");
  ring.className = "ring";
  ring.style.setProperty("--g", `conic-gradient(${stops})`);
  ring.setAttribute("aria-hidden", "true");
  const inner = document.createElement("div");
  const value = document.createElement("b");
  value.textContent = typeof number === "number" ? formatNumber.format(number) : number;
  const caption = document.createElement("span");
  caption.className = "mute";
  caption.textContent = label;
  inner.append(value, caption);
  ring.append(inner);
  container.replaceChildren(ring);
}

function gauge(value, denominator) {
  const percent = denominator > 0 ? Math.min(100, Math.max(0, (value / denominator) * 100)) : 0;
  return percent ? `${colors[0]} 0 ${percent}%, var(--line) ${percent}% 100%` : "var(--line) 0 100%";
}

function showPassBreakdown(types) {
  const items = Object.entries(types);
  const total = items.reduce((sum, [, count]) => sum + count, 0);
  let edge = 0;
  const stops = items.flatMap(([, count], index) => {
    if (!count || !total) return [];
    const start = edge;
    edge += (count / total) * 100;
    return [`${colors[index % colors.length]} ${start}% ${edge}%`];
  });
  showRing(byId("staff-pass-ring"), stops.join(", ") || "var(--line) 0 100%", total, "passes");
  fillMetrics(byId("staff-pass-types"), [
    ["All passes", total], ...items.map(([name, count], index) => [name, count, [total, colors[index % colors.length]]]),
  ]);
}

function showEventTotal() {
  const result = byId("staff-event-total");
  if (!Object.keys(eventCounts).length) {
    result.textContent = "No scheduled events for this day.";
    return;
  }
  if (!eventSelect.value) {
    result.textContent = "Select an event to see its registration count.";
    return;
  }
  fillMetrics(result, [[eventSelect.value, eventCounts[eventSelect.value]]]);
}

function showRoomGauges(groups, unclassified) {
  const container = byId("staff-stay-ring");
  container.replaceChildren();
  const labels = {
    boys_single: "Boys · Single", boys_common: "Boys · Common",
    girls_single: "Girls · Single", girls_common: "Girls · Common",
  };
  for (const [key, title] of Object.entries(labels)) {
    const item = document.createElement("article");
    const name = document.createElement("h3");
    name.textContent = title;
    const dial = document.createElement("div");
    const description = document.createElement("p");
    description.className = "mute";
    const data = groups[key];
    if (!data) {
      description.textContent = "Room information unavailable.";
    } else {
      const value = data.capacity == null ? data.assigned : `${data.assigned}/${data.capacity}`;
      showRing(dial, gauge(data.assigned, data.capacity), value, data.capacity == null ? "confirmed" : "filled");
      description.textContent = `Day ${data.day} · ${data.requested} requests · ${data.assigned} confirmed`;
      if (data.capacity == null) description.textContent += " · capacity unset";
    }
    item.append(name, dial, description);
    container.append(item);
  }
  byId("staff-stay-note").textContent = unclassified
    ? `${unclassified} older request${unclassified === 1 ? " has" : "s have"} no room category and only appear in the totals.` : "";
}

function showScans(scans) {
  const list = byId("staff-scans");
  list.replaceChildren();
  if (!scans.length) {
    const row = document.createElement("li");
    row.textContent = "No scans for this day filter. Use the pass scanner to record an entry or exit.";
    list.append(row);
    return;
  }
  for (const scan of scans) {
    const row = document.createElement("li");
    row.textContent = scanText(scan);
    list.append(row);
  }
}

function scanText(scan) {
  const time = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })
    .format(new Date(scan.time));
  return `Day ${scan.day} · ${scan.event || scan.type} · ${time} IST`;
}

function passText(match) {
  return `${match.name} · ${match.pass_type} · ${match.days.map((value) => `Day ${value}`).join(", ")} · ${match.status}`;
}

function showAccommodationRecord(row, item) {
  row.replaceChildren();
  const title = document.createElement("strong");
  title.textContent = item.name;
  const stay = document.createElement("p");
  const hostels = { boys: "Boys Hostel", girls: "Girls Hostel" };
  const rooms = { single: "Single Room", common: "Common Room" };
  stay.textContent = [
    hostels[item.category],
    rooms[item.room_type],
    item.days.map((value) => `Day ${value}`).join(", "),
    ({
      approved: "Confirmed booking", pending: "Awaiting payment review",
      reserved: "Payment slot held", expired: "Payment hold expired",
      rejected: "Payment rejected", legacy_assigned: "Previously assigned", unpaid: "Awaiting payment",
    })[item.status],
    item.quoted_amount == null ? "" : formatRupees.format(item.quoted_amount),
  ].filter(Boolean).join(" · ");
  const contact = document.createElement("p");
  contact.textContent = [item.email, item.phone, item.college].filter(Boolean).join(" · ");
  row.append(title, stay, contact);
  row.className = "staff-accommodation-record";

}


async function loadDashboard() {
  const requestId = ++latestRequest;
  const available = [roles, primary, overview, passPanel, stayPanel, eventPanel, searchPanel, scanner, scannerJump, paymentReview, paymentHistory, sponsorInquiries, recentPanel, day, badge];
  const token = sessionStorage.getItem(sessionKey);
  dataLoader.hidden = !token;
  dataLoader.parentElement.setAttribute("aria-busy", String(Boolean(token)));
  if (!token) {
    available.forEach((panel) => { panel.hidden = true; });
    byId("staff-email").textContent = "";
    status.textContent = "Sign in with a staff account to open this dashboard.";
    return;
  }
  status.textContent = "";
  try {
    const params = new URLSearchParams();
    if (day.value) params.set("day", day.value);
    if (stayDay.value) params.set("stay_day", stayDay.value);
    const data = await request(`/api/admin/dashboard?${params}`, undefined, token);
    if (requestId !== latestRequest || token !== sessionStorage.getItem(sessionKey)) return;
    badge.textContent = data.is_primary ? "Primary SuperAccount" : label[data.role];
    badge.hidden = false;
    byId("staff-email").textContent = data.email;
    overview.hidden = data.inside === undefined;
    recentPanel.hidden = day.hidden = overview.hidden;
    searchPanel.hidden = data.role === "scanner";
    scanner.hidden = false;
    scannerJump.hidden = false;
    paymentReview.hidden = !data.can_review_payments;
    paymentHistory.hidden = !data.can_review_payments;
    sponsorInquiries.hidden = !data.can_review_sponsors;
    fillMetrics(metrics, [
      ["Inside campus", data.inside], ["Peak inside campus", data.peak_inside],
      ["Entries", data.entries], ["Exits", data.exits], ["Total scans", data.scan_count],
      ["Confirmed registrations", data.confirmed_passes],
      ["Confirmed payments · all days", data.confirmed_payments == null ? undefined : formatRupees.format(data.confirmed_payments)],
    ]);
    if (!overview.hidden) showRing(byId("staff-campus-ring"), gauge(data.inside, data.peak_inside), data.inside, "inside campus");
    showScans(data.recent_scans || []);
    passPanel.hidden = !data.pass_types;
    if (data.pass_types) showPassBreakdown(data.pass_types);
    stayPanel.hidden = data.stay_requests === undefined;
    if (!stayPanel.hidden) {
      fillMetrics(byId("staff-stay-stats"), [["Requests", data.stay_requests], ["Confirmed bookings", data.assigned_rooms], ["Awaiting confirmation", data.stay_requests - data.assigned_rooms]]);
      showRoomGauges(data.room_gauges ?? {}, data.unclassified_stays ?? 0);
    }
    eventPanel.hidden = !data.events;
    eventCounts = data.events ?? {};
    const previous = eventSelect.value;
    eventSelect.replaceChildren(new Option("Select an event", ""));
    for (const event of Object.keys(eventCounts)) eventSelect.add(new Option(event, event));
    if (Object.hasOwn(eventCounts, previous)) eventSelect.value = previous;
    showEventTotal();
    roleForm.elements.role.replaceChildren(new Option("Choose a role", ""));
    for (const role of data.assignable_roles) {
      roleForm.elements.role.add(new Option(label[role], role));
    }
    roles.hidden = !data.assignable_roles.length;
    primary.hidden = !data.is_primary;
    status.textContent = "";
  } catch (error) {
    if (requestId !== latestRequest) return;
    if ([401, 403].includes(error.status)) available.forEach((panel) => { panel.hidden = true; });
    status.textContent = error.status === 403 ? "Staff access is required." : error.message;
  } finally {
    if (requestId === latestRequest) {
      dataLoader.hidden = true;
      dataLoader.parentElement.setAttribute("aria-busy", "false");
    }
  }
}

day.addEventListener("change", loadDashboard);
stayDay.addEventListener("change", loadDashboard);
eventSelect.addEventListener("change", showEventTotal);
window.addEventListener("pravaah:staff-scan-complete", loadDashboard);

byId("staff-search-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector("button");
  const result = byId("staff-search-results");
  const message = byId("staff-search-status");
  result.replaceChildren();
  message.textContent = "Searching…";
  button.disabled = true;
  try {
    const token = sessionStorage.getItem(sessionKey);
    const query = new URLSearchParams({ q: form.elements.query.value.trim() });
    const matches = await request(`/api/admin/participants?${query}`, undefined, token);
    if (token !== sessionStorage.getItem(sessionKey)) return;
    message.textContent = matches.length ? "" : "No matching passes.";
    for (const match of matches) {
      const row = document.createElement("li");
      row.textContent = passText(match);
      result.append(row);
    }
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

const recordsDialog = byId("staff-records-dialog");
const recordsPrevious = recordsDialog.querySelector("[data-records-previous]");
const recordsNext = recordsDialog.querySelector("[data-records-next]");
let recordKind;
let recordOffset;
let nextRecordOffset;
let recordRequest = 0;

async function loadRecords(offset) {
  const id = ++recordRequest;
  const list = byId("staff-records-list");
  const message = byId("staff-records-status");
  const params = new URLSearchParams({ offset });
  if (recordKind === "scans" && day.value) params.set("day", day.value);
  if (recordKind === "accommodation" && stayDay.value) params.set("day", stayDay.value);
  recordsPrevious.disabled = recordsNext.disabled = true;
  message.textContent = "Loading records…";
  list.replaceChildren();
  try {
    const data = await request(
      `/api/admin/records/${recordKind}?${params}`, undefined, sessionStorage.getItem(sessionKey),
    );
    if (id !== recordRequest || !recordsDialog.open) return;
    recordOffset = offset;
    nextRecordOffset = data.next_offset;
    recordsPrevious.disabled = !offset;
    recordsNext.disabled = data.next_offset == null;
    message.textContent = data.items.length
      ? `Records ${offset + 1}–${offset + data.items.length}`
      : recordKind === "accommodation" ? "No accommodation requests for this day filter." : "No records in this view.";
    for (const item of data.items) {
      const row = document.createElement("li");
      if (recordKind === "accommodation") showAccommodationRecord(row, item);
      else row.textContent = recordKind === "scans" ? scanText(item) : passText(item);
      list.append(row);
    }
  } catch (error) {
    if (id === recordRequest) message.textContent = error.message;
  }
}

for (const button of document.querySelectorAll("[data-records]")) {
  button.addEventListener("click", () => {
    recordKind = button.dataset.records;
    byId("staff-records-title").textContent = {
      scans: "Gate and event logs", passes: "Pass records", accommodation: "Accommodation requests",
    }[recordKind];
    recordsDialog.showModal();
    loadRecords(0);
  });
}
recordsDialog.querySelector(".auth-close").addEventListener("click", () => recordsDialog.close());
recordsDialog.addEventListener("close", () => { recordRequest++; });
recordsPrevious.addEventListener("click", () => loadRecords(Math.max(0, recordOffset - 30)));
recordsNext.addEventListener("click", () => { if (nextRecordOffset != null) loadRecords(nextRecordOffset); });

roleForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = roleForm.querySelector("button");
  const message = byId("staff-role-status");
  button.disabled = true;
  message.textContent = "Saving…";
  try {
    const payload = Object.fromEntries(new FormData(roleForm));
    const result = await request("/api/admin/roles", payload, sessionStorage.getItem(sessionKey), "PUT");
    message.textContent = `${result.email} is now ${label[result.role]}.`;
    roleForm.reset();
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

primaryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  transferEmail = primaryForm.elements.email.value.trim();
  byId("staff-transfer-copy").textContent = `Transfer Primary to ${transferEmail}?`;
  transferError.textContent = "";
  dialog.showModal();
});
dialog.querySelector("[data-cancel]").addEventListener("click", () => dialog.close());
transferButton.addEventListener("click", async () => {
  transferButton.disabled = true;
  try {
    const result = await request(
      "/api/admin/roles/transfer-primary", { email: transferEmail }, sessionStorage.getItem(sessionKey),
    );
    dialog.close();
    primaryForm.reset();
    await loadDashboard();
    status.textContent = `${result.email} is now the Primary SuperAccount.`;
  } catch (error) {
    transferError.textContent = error.message;
  } finally {
    transferButton.disabled = false;
  }
});

window.addEventListener("pravaah:session-changed", loadDashboard);
loadDashboard();
