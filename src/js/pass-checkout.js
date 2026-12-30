import { request, sessionKey } from "./pravaah-auth.js?v=13";
import { showPaymentResult } from "./payment-result.js?v=2";

const dialog = document.querySelector("#pass-checkout");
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
const paymentProof = form.elements.paymentProof;
const utrInput = form.elements.utr;
const proofStatus = dialog.querySelector("#checkout-proof-status");
let ocrLibrary;

function findUtr(text) {
  const labeled = text.match(/(?:UTR|UPI\s*(?:REF(?:ERENCE)?|TRANSACTION)\s*(?:ID|NO\.?|NUMBER)?)[\s:#-]*([0-9][0-9\s-]{10,26}[0-9])/i);
  const digits = labeled?.[1].replace(/\D/g, "");
  if (digits?.length === 12) return digits;
  const candidates = [...new Set([...text.matchAll(/\b[0-9]{12}\b/g)].map(([value]) => value))];
  return candidates.length === 1 ? candidates[0] : "";
}

function loadOcr() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  ocrLibrary ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
    script.onload = () => window.Tesseract ? resolve(window.Tesseract) : reject(new Error("OCR unavailable"));
    script.onerror = () => reject(new Error("OCR unavailable"));
    document.head.append(script);
  }).catch((error) => {
    ocrLibrary = undefined;
    throw error;
  });
  return ocrLibrary;
}

paymentProof.addEventListener("change", async () => {
  const file = paymentProof.files[0];
  if (!file) {
    proofStatus.textContent = "No file selected";
    return;
  }
  if (!["image/png", "image/jpeg"].includes(file.type) || file.size > 3 * 1024 * 1024) {
    paymentProof.value = "";
    proofStatus.textContent = "Choose a PNG or JPG screenshot up to 3 MB.";
    return;
  }
  proofStatus.textContent = "Reading screenshot… You can also enter the UTR below.";
  const entered = utrInput.value;
  let worker;
  try {
    const ocr = await loadOcr();
    worker = await ocr.createWorker("eng");
    const result = await worker.recognize(file);
    if (paymentProof.files[0] !== file) return;
    const detected = findUtr(result.data.text);
    if (detected && !entered && !utrInput.value) {
      utrInput.value = detected;
      proofStatus.textContent = "Reference found. Check it against your payment receipt.";
    } else {
      proofStatus.textContent = `${file.name} · Check or enter the UTR below.`;
    }
  } catch {
    if (paymentProof.files[0] === file) proofStatus.textContent = `${file.name} · Enter the UTR below.`;
  } finally {
    if (worker) await worker.terminate().catch(() => {});
  }
});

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
  if (!token) {
    document.querySelector("#pravaah-sign-in").click();
    return;
  }
  launchButtons.forEach((button) => { button.disabled = true; });
  showLaunchStatus("");
  try {
    [catalog, profile] = await Promise.all([
      request("/api/passes/catalog", undefined, token),
      request("/api/me", undefined, token),
    ]);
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
    form.elements.utr.value = "";
    form.elements.paymentProof.value = "";
    proofStatus.textContent = "No file selected";
    paymentFooter.hidden = true;
    people.replaceChildren();
    renderDays();
    renderPeople();
    dialog.hidden = false;
    dialog.previousElementSibling?.querySelector("button")?.setAttribute("hidden", "");
  } catch (error) {
    showLaunchStatus(error.message);
  } finally {
    launchButtons.forEach((button) => { button.disabled = false; });
  }
}
launchButtons.forEach((button) => button.addEventListener("click", openCheckout));
if (requestedPass && [...document.querySelectorAll(".pass-tower-card")].some((card) => card.dataset.name === requestedPass)) {
  openCheckout();
}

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
    dialog.querySelector("#checkout-upi-pass").textContent = selection.pass_type;
    dialog.querySelector("#checkout-upi-amount").textContent = currency.format(amount);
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
    if (!catalog.student) {
      const file = form.elements.paymentProof.files[0];
      if (!file || file.size > 3 * 1024 * 1024 || !["image/png", "image/jpeg"].includes(file.type)) {
        throw new Error("Choose a PNG or JPEG screenshot up to 3 MB.");
      }
      selection.upi_proof = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(",")[1]);
        reader.onerror = () => reject(new Error("Could not read the payment screenshot."));
        reader.readAsDataURL(file);
      });
    }
    const order = await request("/api/passes/checkout", { checkout_id: previousRequest.id, ...selection }, token);
    dialog.hidden = true;
    const state = order.status === "approved" ? (catalog.student ? "free" : "approved") : "upi_pending";
    showPaymentResult(state);
  } catch (error) {
    if (!dialog.hidden) status.textContent = error.message;
    else showLaunchStatus(error.message);
  } finally {
    submit.disabled = false;
  }
});
