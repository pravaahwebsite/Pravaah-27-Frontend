import { mountUpiPayment } from "./upi-payment-fields.js?v=2";
import { request, sessionKey } from "./pravaah-auth.js?v=14";
import { showPaymentResult } from "./payment-result.js?v=2";

const dialog = document.querySelector("#pass-checkout");
const access = document.querySelector("#checkout-access");
const accessStatus = document.querySelector("#checkout-access-status");
const secureSections = document.querySelectorAll("[data-checkout-secure]");
access.querySelector("button").addEventListener("click", () => {
  document.querySelector("#pravaah-sign-in")?.click();
});
const launchButtons = [...document.querySelectorAll("[data-open-pass-checkout]")];
const requestedPass = new URLSearchParams(location.search).get("pass");
const form = dialog.querySelector("form");
const pass = form.elements.passType;
const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const count = form.elements.participantCount;
const dayList = dialog.querySelector("#checkout-days");
const eventList = dialog.querySelector("#checkout-events");
const people = dialog.querySelector("#checkout-participants");
const details = dialog.querySelector("#checkout-details");
const stepButtons = [...dialog.querySelectorAll("[data-count-step]")];
const status = dialog.querySelector("#checkout-status");
const total = dialog.querySelector("#checkout-total");
const submit = dialog.querySelector("button[type=submit]");
const upi = dialog.querySelector("#checkout-upi");
const layout = dialog.querySelector(".checkout-layout");
const paymentFooter = dialog.querySelector("#checkout-payment-footer");
const payment = mountUpiPayment(upi, "checkout");

dialog.querySelector("[data-upi-cancel]").addEventListener("click", () => {
  upi.hidden = true;
  upi.disabled = true;
  paymentFooter.hidden = true;
  layout.hidden = false;
  updateTotal();
  dialog.scrollIntoView({ block: "nearest" });
});
let catalog;
let profile;
let verifiedToken;
let previousRequest;

function checkedDays() {
  return [...dayList.querySelectorAll("input:checked")].map((item) => Number(item.value));
}

function chosenEvents() {
  const events = {};
  for (const input of eventList.querySelectorAll("input:checked")) {
    (events[input.dataset.day] ??= []).push(input.value);
  }
  return events;
}

function checkbox(label, value, parent) {
  const item = document.createElement("label");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.value = value;
  item.className = "checkout-choice";
  const caption = document.createElement("span");
  const [title, detail] = label.split(" · ");
  caption.textContent = title;
  if (detail) {
    const amount = document.createElement("small");
    amount.textContent = detail;
    caption.append(amount);
  }
  item.append(input, caption);
  parent.append(item);
  return input;
}

function updateTotal() {
  const policy = catalog.passes[pass.value];
  const days = checkedDays();
  const amount = policy.price ?? days.reduce((sum, day) => sum + policy.prices[day], 0);
  total.textContent = catalog.student ? "Free IITBBS registration" : currency.format(amount * (Number(count.value) || 0));
  const noStudentStarnite = catalog.student && pass.value === "Starnite Pass";
  details.hidden = !days.length || noStudentStarnite;
  submit.disabled = !days.length || !Number(count.value) || noStudentStarnite;
  for (const button of stepButtons) {
    const next = Number(count.value) + Number(button.dataset.countStep);
    button.disabled = catalog.student || next < 0 || next > catalog.max_participants;
  }
  submit.textContent = catalog.student ? "Register" : "Continue to UPI";
  status.textContent = noStudentStarnite ? "IITBBS students need no Starnite registration."
    : "";
}

function createEventSection(day, policy) {
  const names = catalog.events[day];
  if (!names.length || pass.value === "Starnite Pass") {
    const summary = document.createElement("div");
    summary.className = "checkout-day-summary checkout-day-enter";
    summary.textContent = `DAY ${day}`;
    return summary;
  }

  const section = document.createElement("details");
  section.className = "checkout-day-enter";
  const heading = document.createElement("summary");
  heading.textContent = `DAY ${day}${policy.select_events ? "" : " · Spectator events"}`;
  const rows = document.createElement("div");
  rows.className = "checkout-event-grid";
  section.append(heading, rows);
  for (const name of names) {
    const row = document.createElement("div");
    row.className = "checkout-event-row";
    if (policy.select_events) {
      checkbox(name, name, row).dataset.day = day;
    } else {
      const item = document.createElement("p");
      item.textContent = name;
      row.append(item);
    }
    const rulebook = document.createElement("a");
    rulebook.href = "assets/PRAVAAH%2726%20Rulebook.pdf";
    rulebook.target = "_blank";
    rulebook.rel = "noopener";
    rulebook.textContent = "PDF";
    rulebook.setAttribute("aria-label", `Open last year's rulebook for ${name}`);
    row.append(rulebook);
    rows.append(row);
  }
  return section;
}

function renderEvents() {
  const days = checkedDays().map(String);
  const policy = catalog.passes[pass.value];
  const existing = new Map();
  for (const section of [...eventList.children]) {
    if (days.includes(section.dataset.day)) existing.set(section.dataset.day, section);
    else section.remove();
  }

  for (const [index, day] of days.entries()) {
    if (existing.has(day)) continue;
    const section = createEventSection(Number(day), policy);
    section.dataset.day = day;
    eventList.insertBefore(section, eventList.children[index] || null);
  }
  updateTotal();
}
function renderDays() {
  const legend = document.createElement("legend");
  legend.textContent = "Select Days";
  dayList.replaceChildren(legend);
  eventList.replaceChildren();
  const policy = catalog.passes[pass.value];
  for (const day of policy.days ?? Object.keys(policy.prices)) {
    const price = policy.prices && !catalog.student ? ` · ₹${policy.prices[day]}` : "";
    const input = checkbox(`Day ${day}${price || (policy.days ? " · Included" : "")}`, day, dayList);
    input.checked = Boolean(policy.days);
    input.disabled = Boolean(policy.days);
  }
  renderEvents();
}

function renderPeople() {
  const target = Math.max(0, Math.min(catalog.max_participants, Number(count.value) || 0));
  while (people.children.length > target) people.lastElementChild.remove();
  while (people.children.length < target) {
    const number = people.children.length + 1;
    const group = document.createElement("fieldset");
    const legend = document.createElement("legend");
    legend.textContent = `Participant ${number}`;
    const fields = document.createElement("div");
    fields.className = "checkout-participant-grid";
    group.append(legend, fields);
    for (const [field, label, type] of [
      ["name", "Full name", "text"], ["email", "Email", "email"],
      ["phone", "Phone", "tel"], ["college", "College", "text"],
    ]) {
      const wrapper = document.createElement("label");
      const input = document.createElement("input");
      input.dataset.field = field;
      input.type = type;
      input.maxLength = field === "email" ? 254 : 120;
      input.required = true;
      if (number === 1) input.value = profile[field] || "";
      if (catalog.student && field === "email") input.readOnly = true;
      wrapper.append(label, input);
      fields.append(wrapper);
    }
    people.append(group);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const height = group.getBoundingClientRect().height;
      if (height > 0) {
        group.animate([
          { height: "0px", minHeight: "0", overflow: "hidden", opacity: 0, transform: "translateY(7px)" },
          { height: `${height}px`, minHeight: "0", overflow: "hidden", opacity: 1, transform: "translateY(0)" },
        ], { duration: 320, easing: "cubic-bezier(.2,.75,.25,1)" });
      }
    }
  }
  updateTotal();
}

function showLaunchStatus(message) {
  document.querySelectorAll("[data-checkout-open-status]").forEach((element) => {
    element.textContent = message;
  });
}

async function openCheckout(event) {
  if (event?.currentTarget.closest('[data-wall="0"]')) {
    const target = new URL("register.html", location.href);
    target.searchParams.set("pass", "Day Pass");
    location.assign(target.href);
    return;
  }
  const token = sessionStorage.getItem(sessionKey);
  if (!token || token !== verifiedToken) {
    showCheckoutAccess(false);
    return;
  }
  launchButtons.forEach((button) => { button.disabled = true; });
  showLaunchStatus("");
  try {
    const options = await request("/api/passes/catalog", undefined, token);
    if (token !== sessionStorage.getItem(sessionKey)) return;
    catalog = options;
    const selected = document.querySelector(".pass-tower-card.selected")?.dataset.name;
    const currentPass = requestedPass || selected || pass.value;
    pass.replaceChildren(...Object.keys(catalog.passes).map((name) => new Option(name, name)));
    if (catalog.passes[currentPass]) pass.value = currentPass;
    dialog.querySelector("#checkout-title").textContent = `Selected: ${pass.value}`;
    const mode = document.querySelector("#checkout-mode");
    mode.textContent = catalog.student ? "IITBBS registration" : "PhonePe UPI";
    mode.hidden = !mode.textContent;
    count.max = catalog.max_participants;
    count.value = catalog.student ? 1 : 0;
    count.disabled = catalog.student;
    upi.hidden = true;
    upi.disabled = true;
    layout.hidden = false;
    payment.reset();
    paymentFooter.hidden = true;
    people.replaceChildren();
    renderDays();
    renderPeople();
    dialog.hidden = false;
    dialog.previousElementSibling?.querySelector("button")?.setAttribute("hidden", "");
  } catch (error) {
    if (error.status === 401) showCheckoutAccess(false);
    else showLaunchStatus(error.message);
  } finally {
    launchButtons.forEach((button) => { button.disabled = false; });
  }
}
launchButtons.forEach((button) => button.addEventListener("click", openCheckout));
function showCheckoutAccess(allowed) {
  access.hidden = allowed;
  for (const section of secureSections) section.hidden = !allowed;
  if (!allowed) {
    verifiedToken = undefined;
    dialog.hidden = true;
  }
}

async function initializeCheckoutAccess() {
  const token = sessionStorage.getItem(sessionKey);
  if (!token) return;
  accessStatus.textContent = "Checking your sign-in…";
  try {
    const account = await request("/api/me", undefined, token);
    if (token !== sessionStorage.getItem(sessionKey)) return;
    profile = account;
    verifiedToken = token;
    showCheckoutAccess(true);
    if (requestedPass && [...document.querySelectorAll(".pass-tower-card")].some((card) => card.dataset.name === requestedPass)) {
      await openCheckout();
    }
  } catch (error) {
    if (error.status !== 401) accessStatus.textContent = error.message;
  } finally {
    if (accessStatus.textContent === "Checking your sign-in…") accessStatus.textContent = "";
  }
}

window.addEventListener("pravaah:session-changed", () => {
  if (!sessionStorage.getItem(sessionKey)) showCheckoutAccess(false);
});
initializeCheckoutAccess();

pass.addEventListener("change", renderDays);
for (const button of stepButtons) {
  button.addEventListener("click", () => {
    count.value = Number(count.value) + Number(button.dataset.countStep);
    renderPeople();
  });
}
dayList.addEventListener("change", renderEvents);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const token = sessionStorage.getItem(sessionKey);
  if (!token || token !== verifiedToken) {
    showCheckoutAccess(false);
    return;
  }
  const selection = {
    pass_type: pass.value,
    days: checkedDays(),
    events: chosenEvents(),
    participants: [...people.children].map((group) => Object.fromEntries(
      [...group.querySelectorAll("input")].map((input) => [input.dataset.field, input.value.trim()])
    )),
  };
  if (!catalog.student && upi.hidden) {
    upi.hidden = false;
    upi.disabled = false;
    layout.hidden = true;
    status.textContent = "";
    const policy = catalog.passes[selection.pass_type];
    const unit = policy.price ?? selection.days.reduce((sum, day) => sum + policy.prices[day], 0);
    const amount = unit * selection.participants.length;
    payment.setSummary(selection.pass_type, currency.format(amount));
    paymentFooter.hidden = false;
    submit.textContent = "Confirm Payment";
    upi.scrollIntoView({ block: "nearest" });
    return;
  }

  if (!catalog.student) selection.upi_utr = form.elements.utr.value.trim();
  const fingerprint = JSON.stringify(selection);
  if (previousRequest?.fingerprint !== fingerprint) {
    previousRequest = { fingerprint, id: crypto.randomUUID() };
  }
  submit.disabled = true;
  status.textContent = "Preparing checkout…";
  try {
    if (!catalog.student) Object.assign(selection, await payment.receipt());
    const order = await request("/api/passes/checkout", { checkout_id: previousRequest.id, ...selection }, token);
    dialog.hidden = true;
    const state = order.status === "approved" ? (catalog.student ? "free" : "approved") : "upi_pending";
    showPaymentResult(state);
  } catch (error) {
    if (error.status === 401) showCheckoutAccess(false);
    else if (!dialog.hidden) status.textContent = error.message;
    else showLaunchStatus(error.message);
  } finally {
    submit.disabled = false;
  }
});
