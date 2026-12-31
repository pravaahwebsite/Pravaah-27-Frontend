import { request, sessionKey } from "./pravaah-auth.js?v=14";

const result = document.querySelector("#pass-payment-result");
const title = result.querySelector("h2");
const message = result.querySelector("[role=status]");
const reference = result.querySelector("[data-order-reference]");
const check = result.querySelector("[data-confirm-payment]");
const profileLink = result.querySelector("[data-view-passes]");
const recentKey = "pravaah.recentPassOrder";
let currentOrder;
let operation = 0;

const states = {
  approved: ["Payment confirmed", "Your passes and event selections are ready in Profile."],
  free: ["Registration confirmed", "Your pass and event selections are ready in Profile."],
  awaiting_capture: ["Payment received", "Razorpay is confirming the payment. Check again before paying twice."],
  payment_failed: ["Payment failed", "You can reopen checkout to retry your payment."],
  unpaid: ["Payment incomplete", "Razorpay has no completed payment for this order."],
  upi_pending: ["Payment submitted", "Your UTR and screenshot are awaiting review. Check Profile for your pass status."],
  pending: ["Checking payment", "You can check the order status here before paying again."],
  rejected: ["Payment rejected", "Your pass has not been issued."],
};

export function rememberOrder(orderId, owner) {
  currentOrder = orderId;
  sessionStorage.setItem(recentKey, JSON.stringify({ orderId, owner }));
}

export function showPaymentResult(state, orderId) {
  currentOrder = orderId;
  const [heading, description] = states[state] ?? states.pending;
  title.textContent = heading;
  message.textContent = description;
  reference.textContent = orderId ? `Order ${orderId}` : "";
  reference.hidden = !orderId;
  profileLink.hidden = !["approved", "free", "upi_pending"].includes(state);
  check.hidden = !orderId || state === "approved";
  if (!result.open) result.showModal();
}

export async function checkPayment(orderId, token) {
  return (await request(`/api/payments/orders/${encodeURIComponent(orderId)}/check`, {}, token)).status;
}

async function checkCurrentOrder() {
  const token = sessionStorage.getItem(sessionKey);
  const orderId = currentOrder;
  if (!token || !orderId) return;
  const checkId = ++operation;
  check.disabled = true;
  message.textContent = "Checking with Razorpay…";
  try {
    const state = await checkPayment(orderId, token);
    if (checkId === operation && result.open) showPaymentResult(state, orderId);
  } catch (error) {
    if (checkId === operation && result.open) message.textContent = error.message;
  } finally {
    check.disabled = false;
  }
}

check.addEventListener("click", checkCurrentOrder);
result.addEventListener("close", () => { operation++; });
result.querySelector(".auth-close").addEventListener("click", () => result.close());

const lookups = [...document.querySelectorAll("[data-check-recent-payment]")];
for (const button of lookups) {
  button.addEventListener("click", async () => {
    const token = sessionStorage.getItem(sessionKey);
    if (!token) {
      document.querySelector("#pravaah-sign-in").click();
      return;
    }
    button.disabled = true;
    try {
      const recent = JSON.parse(sessionStorage.getItem(recentKey) || "null");
      const user = recent && await request("/api/me", undefined, token);
      if (!recent || user.id !== recent.owner) {
        title.textContent = "No recent payment";
        message.textContent = "Start checkout to create a payment order.";
        reference.hidden = true;
        profileLink.hidden = true;
        check.hidden = true;
        if (!result.open) result.showModal();
        return;
      }
      showPaymentResult("pending", recent.orderId);
      await checkCurrentOrder();
    } catch (error) {
      title.textContent = "Could not check payment";
      message.textContent = error.message;
      reference.hidden = true;
      profileLink.hidden = true;
      check.hidden = true;
      if (!result.open) result.showModal();
    } finally {
      button.disabled = false;
    }
  });
}
