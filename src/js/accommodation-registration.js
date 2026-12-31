import { request, sessionKey } from "./pravaah-auth.js?v=14";
import { mountUpiPayment } from "./upi-payment-fields.js?v=2";

const form = document.querySelector("#accommodationBookingForm");
const signIn = document.querySelector("#stay-sign-in");
const openSignIn = () => document.querySelector("#pravaah-sign-in")?.click();
signIn.querySelector("button").addEventListener("click", openSignIn);
const rooms = document.querySelector("#stay-rooms");
const daySection = document.querySelector("#stay-days");
const dayOptions = document.querySelector("#stay-day-options");
const singleOccupancy = document.querySelector("#stay-single-occupancy");
const total = document.querySelector("#stay-total");
const status = document.querySelector("#stay-status");
const submit = form.querySelector("button[type=submit]");
const savedSummary = document.querySelector("#stay-saved-summary");
const campusNotice = document.querySelector("#stay-campus-notice");
const paymentForm = document.querySelector("#stay-payment-form");
const paymentDialog = document.querySelector("#stay-payment-dialog");
const paymentStatus = document.querySelector("#stay-payment-status");
const openPaymentButton = document.querySelector("#stay-open-payment");
const payment = mountUpiPayment(document.querySelector("#stay-payment-fields"), "stay");
const draftKey = "pravaah.accommodation.selection";
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
});
let catalog;
let activeStay;
let holdTimer;

function selection() {
  const fields = new FormData(form);
  return {
    category: fields.get("category"),
    room_type: fields.get("room_type"),
    days: fields.getAll("days").map(Number),
  };
}

function renderSelection() {
  const { category, room_type, days } = selection();
  rooms.hidden = !category;
  daySection.hidden = !room_type;
  singleOccupancy.textContent = catalog?.single_occupancy[category] || "";
  const rates = catalog?.rates[category]?.[room_type];
  total.textContent = currency.format(rates?.[days.length] ?? 0);
}

function renderDays() {
  for (const day of catalog.days) {
    const option = document.createElement("label");
    option.className = "stay-choice";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = "days";
    input.value = day.id;
    const text = document.createElement("span");
    const title = document.createElement("strong");
    const window = document.createElement("small");
    title.textContent = `Day ${day.id}`;
    window.textContent = `${day.from}, ${day.time} → ${day.to}, ${day.time}`;
    text.append(title, window);
    option.append(input, text);
    dayOptions.append(option);
  }
}

function clearChoices(name) {
  for (const input of form.querySelectorAll(`input[name="${name}"]`)) input.checked = false;
}

function showSaved(stay, openPayment = false) {
  clearTimeout(holdTimer);
  activeStay = stay;
  form.hidden = true;
  savedSummary.hidden = false;
  const days = catalog.days.filter((day) => stay[`day${day.id}`])
    .map((day) => `Day ${day.id}`).join(", ");
  const room = stay.room_type === "single" ? "Single Room" : stay.room_type === "common" ? "Common Room" : "";
  const hostel = stay.category === "boys" ? "Boys Hostel" : stay.category === "girls" ? "Girls Hostel" : "";
  const amount = stay.quoted_amount == null ? "" : currency.format(stay.quoted_amount);
  const bookingDetails = [hostel, room, days].filter(Boolean).join(" · ");
  document.querySelector("#stay-saved-details").textContent = [bookingDetails, amount].filter(Boolean).join(" · ");
  const states = {
    reserved: "Complete UPI payment and submit your receipt.",
    expired: "Your temporary hold expired. Check availability before paying. If you already paid, you can submit the receipt for a new availability check.",
    pending: "Awaiting UPI payment review.",
    approved: "Accommodation booking confirmed.",
    rejected: "The payment submission was rejected. Contact the fest team if you already paid.",
    legacy_assigned: "Accommodation recorded.",
    unpaid: "Check availability to start payment.",
  };
  document.querySelector("#stay-saved-title").textContent = stay.status === "approved"
    ? "Booking confirmed" : "Accommodation booking";
  document.querySelector("#stay-saved-state").textContent = states[stay.status] || states.unpaid;
  openPaymentButton.hidden = !["reserved", "expired"].includes(stay.status);
  openPaymentButton.textContent = stay.status === "expired" ? "Submit an existing receipt" : "Continue to payment";
  if (openPaymentButton.hidden && paymentDialog.open) paymentDialog.close();
  document.querySelector("#stay-retry").hidden = !["unpaid", "expired", "rejected"].includes(stay.status);
  const paymentNote = stay.status === "reserved"
    ? `Pay by ${new Date(stay.hold_expires_at).toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" })} IST.`
    : states.expired;
  payment.setSummary(bookingDetails, amount, { noteText: paymentNote, showQr: stay.status === "reserved" });
  if (stay.status === "reserved") {
    holdTimer = setTimeout(
      () => showSaved({ ...stay, status: "expired" }),
      Math.max(0, new Date(stay.hold_expires_at).getTime() - Date.now()),
    );
  }
  status.textContent = "";
  if (openPayment && !openPaymentButton.hidden) showPayment();
}

function showPayment() {
  if (!paymentDialog.open) {
    paymentStatus.textContent = "";
    paymentDialog.showModal();
  }
}

openPaymentButton.addEventListener("click", showPayment);
for (const button of paymentDialog.querySelectorAll("[data-close-payment]")) {
  button.addEventListener("click", () => paymentDialog.close());
}

document.querySelector("#stay-retry").addEventListener("click", () => {
  for (const input of form.querySelectorAll("input[type=checkbox]")) {
    input.checked = input.name === "days"
      ? Boolean(activeStay[`day${input.value}`])
      : input.value === activeStay[input.name];
  }
  for (const field of ["name", "email", "phone", "college"]) {
    const value = activeStay.student_details?.[field];
    if (value) form.elements[field].value = value;
  }
  savedSummary.hidden = true;
  form.hidden = false;
  submit.disabled = false;
  renderSelection();
});

paymentForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = paymentForm.querySelector("button[type=submit]");
  if (button.disabled) return;
  button.disabled = true;
  paymentStatus.textContent = "Submitting your payment for review…";
  try {
    const proof = await payment.receipt();
    const stay = await request("/api/accommodation/payment", {
      payment_id: activeStay.payment_id,
      ...proof,
    }, sessionStorage.getItem(sessionKey));
    payment.reset();
    showSaved(stay);
  } catch (error) {
    paymentStatus.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

form.addEventListener("change", (event) => {
  const input = event.target;
  if (input.name === "category" || input.name === "room_type") {
    if (input.checked) {
      for (const other of form.querySelectorAll(`input[name="${input.name}"]`)) {
        if (other !== input) other.checked = false;
      }
    }
    if (input.name === "category") clearChoices("room_type");
    clearChoices("days");
  }
  renderSelection();
  if (catalog) status.textContent = "";
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  if (!catalog) return;
  const chosen = selection();
  if (!chosen.category || !chosen.room_type || !chosen.days.length) {
    status.textContent = "Select a hostel, room type, and at least one stay day.";
    return;
  }
  const token = sessionStorage.getItem(sessionKey);
  if (!token) {
    showSignIn();
    openSignIn();
    return;
  }
  const fields = new FormData(form);
  const student_details = Object.fromEntries(
    ["name", "email", "phone", "college"].map((key) => [key, fields.get(key).trim()]),
  );
  if (Object.values(student_details).some((value) => !value)) {
    status.textContent = "Complete all four student details.";
    return;
  }
  submit.disabled = true;
  status.textContent = "Checking availability for your selected days…";
  try {
    const stay = await request("/api/accommodation", { ...chosen, student_details }, token);
    sessionStorage.removeItem(draftKey);
    showSaved(stay, true);
  } catch (error) {
    status.textContent = error.message;
  } finally {
    submit.disabled = false;
  }
});

function showSignIn() {
  form.hidden = true;
  savedSummary.hidden = true;
  campusNotice.hidden = true;
  signIn.hidden = false;
  status.textContent = "";
  clearTimeout(holdTimer);
  if (paymentDialog.open) paymentDialog.close();
}

async function initialize() {
  const token = sessionStorage.getItem(sessionKey);
  if (!token) {
    showSignIn();
    return;
  }

  signIn.hidden = true;
  status.textContent = "Checking your sign-in…";
  try {
    const account = await request("/api/me", undefined, token);
    if (token !== sessionStorage.getItem(sessionKey)) return;

    const [stayCatalog, booking] = await Promise.all([
      request("/api/accommodation/catalog"),
      request("/api/accommodation", undefined, token),
    ]);
    if (token !== sessionStorage.getItem(sessionKey)) return;

    catalog = stayCatalog;
    renderDays();
    status.textContent = "";
    if (account.email.toLowerCase().endsWith("@iitbbs.ac.in")) {
      campusNotice.hidden = false;
      if (booking?.status === "approved") showSaved(booking);
      return;
    }
    if (booking) {
      showSaved(booking);
      return;
    }

    const draft = sessionStorage.getItem(draftKey);
    if (draft) {
      const saved = JSON.parse(draft);
      for (const input of form.querySelectorAll("input[type=checkbox]")) {
        input.checked = input.name === "days"
          ? saved.days.includes(Number(input.value))
          : input.value === saved[input.name];
      }
    }
    for (const field of ["name", "email", "phone", "college"]) {
      form.elements[field].value = account[field] || "";
    }
    renderSelection();
    form.hidden = false;
    submit.disabled = false;
  } catch (error) {
    if ([401, 403].includes(error.status) || !sessionStorage.getItem(sessionKey)) showSignIn();
    else status.textContent = error.message;
  }
}

window.addEventListener("pravaah:session-changed", () => {
  if (!sessionStorage.getItem(sessionKey)) showSignIn();
});
initialize();
