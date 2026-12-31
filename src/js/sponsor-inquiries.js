import { apiBaseUrl } from "./auth-config.js";
import { request, sessionKey } from "./pravaah-auth.js?v=14";

const trigger = document.querySelector("#staff-sponsor-inquiries");
const dialog = document.querySelector("#staff-sponsor-dialog");
const results = dialog.querySelector("#staff-sponsor-list");
const status = dialog.querySelector("#staff-sponsor-status");
const previous = dialog.querySelector("[data-sponsor-previous]");
const next = dialog.querySelector("[data-sponsor-next]");
const pageSize = 15;
let offset = 0;
let hasMore = false;
let generation = 0;

function add(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

function addDownload(parent, inquiry, token) {
  const button = add(parent, "button", "Download proposal");
  button.type = "button";
  button.className = "auth-action secondary";
  button.addEventListener("click", async () => {
    button.disabled = true;
    try {
      const url = `${apiBaseUrl}/api/admin/sponsors/${encodeURIComponent(inquiry.id)}/file`;
      const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
      if (!response.ok) throw new Error("Could not download the proposal.");
      const blob = await response.blob();
      if (!dialog.open || token !== sessionStorage.getItem(sessionKey)) return;
      const extensions = { "application/pdf": "pdf", "image/png": "png", "image/jpeg": "jpg" };
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = `sponsor-proposal.${extensions[blob.type] || "bin"}`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 2000);
    } catch (error) {
      if (button.isConnected) status.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });
}

function renderInquiry(inquiry, token) {
  const card = add(results, "article", "");
  const heading = add(card, "div", "");
  heading.className = "sponsor-inquiry-heading";
  add(heading, "h3", inquiry.company);
  const reviewed = inquiry.status === "reviewed";
  const badge = add(heading, "span", reviewed ? "Reviewed" : "Pending");
  badge.className = "sponsor-inquiry-badge";
  badge.dataset.reviewed = String(reviewed);

  const details = add(card, "dl", "");
  for (const [label, value] of [
    ["Contact", inquiry.contact],
    ["Email", inquiry.email],
    ["Phone", inquiry.phone],
  ]) {
    const row = add(details, "div", "");
    add(row, "dt", label);
    add(row, "dd", value);
  }
  if (inquiry.message) add(card, "p", inquiry.message).className = "sponsor-inquiry-message";

  const actions = add(card, "div", "");
  actions.className = "sponsor-inquiry-actions";
  if (inquiry.has_attachment) addDownload(actions, inquiry, token);
  if (reviewed) return;
  const review = add(actions, "button", "Mark as reviewed");
  review.type = "button";
  review.className = "auth-action primary";
  review.addEventListener("click", async () => {
    review.disabled = true;
    try {
      await request(
        `/api/admin/sponsors/${encodeURIComponent(inquiry.id)}/review`,
        undefined, token, "PUT",
      );
      badge.textContent = "Reviewed";
      badge.dataset.reviewed = "true";
      review.textContent = "Reviewed";
      if (review.isConnected) status.textContent = "Inquiry marked as reviewed.";
    } catch (error) {
      if (review.isConnected) status.textContent = error.message;
      review.disabled = false;
    }
  });
}

async function loadPage(newOffset) {
  const attempt = ++generation;
  const token = sessionStorage.getItem(sessionKey);
  previous.disabled = next.disabled = true;
  results.setAttribute("aria-busy", "true");
  status.textContent = "Loading sponsor inquiries…";
  try {
    const query = new URLSearchParams({ offset: newOffset, limit: pageSize + 1 });
    const inquiries = await request(`/api/admin/sponsors?${query}`, undefined, token);
    if (attempt !== generation || !dialog.open) return;
    offset = newOffset;
    hasMore = inquiries.length > pageSize;
    const page = inquiries.slice(0, pageSize);
    results.replaceChildren();
    for (const inquiry of page) renderInquiry(inquiry, token);
    status.textContent = page.length
      ? `Showing inquiries ${offset + 1}–${offset + page.length}.`
      : "No sponsor inquiries yet.";
  } catch (error) {
    if (attempt === generation) status.textContent = error.message;
  } finally {
    if (attempt === generation) {
      previous.disabled = offset === 0;
      next.disabled = !hasMore;
      results.setAttribute("aria-busy", "false");
    }
  }
}

trigger.addEventListener("click", () => {
  offset = 0;
  hasMore = false;
  dialog.showModal();
  loadPage(0);
});
dialog.querySelector(".auth-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  generation++;
  results.replaceChildren();
  status.textContent = "";
});
previous.addEventListener("click", () => loadPage(Math.max(0, offset - pageSize)));
next.addEventListener("click", () => loadPage(offset + pageSize));
window.addEventListener("pravaah:session-changed", () => {
  if (dialog.open) dialog.close();
});
