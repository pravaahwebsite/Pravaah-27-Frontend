import { request, sessionKey } from "./pravaah-auth.js?v=13";

const byId = (id) => document.getElementById(id);
const status = byId("profileStatus");
const passes = byId("passesContainer");
const guest = byId("profileGuest");
const profileSections = ["profileAvatarBox", "profileInfoBlock", "profilePassesBlock"].map(byId);

byId("profileGuestSignIn").addEventListener("click", () => byId("pravaah-sign-in").click());
const edit = byId("openEditModalBtn");
const modal = byId("editProfileModal");
const form = byId("editProfileForm");
const save = byId("saveProfileBtn");
const avatar = byId("avatarCustomImg");
const silhouette = byId("avatarSilhouette");
let profile;
let draftAvatar;
let currentLoad = 0;
let toastTimer;

function node(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function message(text) {
  passes.replaceChildren(node("p", "no-passes-text", text));
}

function avatarKey(user) {
  return `pravaah.avatar.${user.id}`;
}

function savedAvatar(user) {
  try {
    return user ? localStorage.getItem(avatarKey(user)) || "" : "";
  } catch {
    return "";
  }
}

function renderProfile() {
  for (const section of profileSections) section.hidden = !profile;
  for (const [field, label] of [
    ["name", "Name"], ["email", "Email"], ["username", "Username"],
    ["phone", "Phone"], ["college", "College"],
  ]) {
    byId(`profile${label}Display`).textContent = profile?.[field] || "—";
  }
  edit.disabled = !profile;
  byId("profileStaffDashboard").hidden = !["admin", "superadmin", "superaccount", "scanner"].includes(profile?.role);
  const photo = savedAvatar(profile);
  avatar.style.display = photo ? "block" : "none";
  silhouette.style.display = photo ? "none" : "block";
  if (photo) avatar.src = photo;
  else avatar.removeAttribute("src");
}

function renderPasses(items) {
  if (!items.length) {
    message("No passes yet.");
    return;
  }
  const grid = node("div", "user-passes-grid");
  for (const { ticket, status: paymentStatus, events, payment_method: paymentMethod, participant_name: participantName } of items) {
    const card = node("article", "user-pass-card");
    const paymentLabels = { approved: "Confirmed", pending: paymentMethod === "upi" ? "Awaiting payment review" : "Payment pending", rejected: "Payment rejected" };
    card.append(
      node("h3", "pass-card-name", ticket.pass_type || "Festival pass"),
      node("p", "pass-card-status", paymentLabels[paymentStatus] || "Processing"),
    );
    if (participantName) card.append(node("p", "pass-card-type", participantName));
    if (ticket.days?.length) {
      card.append(node("p", "pass-card-type", ticket.days.map((day) => `Day ${day}`).join(" · ")));
    }
    if (paymentStatus === "approved") {
      card.append(node("h4", "pass-card-name", "Selected events"));
      const entries = Object.entries(events || {}).filter(([, names]) => names.length);
      if (!entries.length) card.append(node("p", "pass-card-type", "No events selected."));
      for (const [day, names] of entries) {
        card.append(node("p", "pass-card-type", `Day ${day}`));
        const list = node("ul", "profile-event-list");
        for (const name of names) list.append(node("li", "", name));
        card.append(list);
      }
      if (ticket.qr) {
        const code = node("div", "profile-pass-qr");
        if (window.QRCode) {
          new window.QRCode(code, { text: ticket.qr, width: 144, height: 144 });
          card.append(code);
        } else {
          card.append(node("p", "pass-card-type", "QR preview unavailable."));
        }
        const details = node("details", "profile-qr-details");
        const passCode = node("code", "", ticket.qr);
        details.append(node("summary", "", "Show pass code"), passCode);

        const copy = node("button", "profile-copy-pass", "Copy pass code");
        copy.type = "button";
        copy.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(ticket.qr);
            showToast("Pass code copied.");
          } catch {
            details.open = true;
            const selection = window.getSelection();
            if (selection) {
              const range = document.createRange();
              range.selectNodeContents(passCode);
              selection.removeAllRanges();
              selection.addRange(range);
            }
            showToast("Copy the pass code from the card.");
          }
        });
        card.append(copy, details);
      }
    } else if (paymentStatus === "pending") {
      card.append(node("p", "pass-card-type", "Your selected events appear after payment is confirmed."));
    }
    grid.append(card);
  }
  passes.replaceChildren(grid);
}

function closeModal() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  draftAvatar = undefined;
  byId("avatarFileInput").value = "";
}

async function loadProfile() {
  const load = ++currentLoad;
  const token = sessionStorage.getItem(sessionKey);
  const stillCurrent = () => load === currentLoad && token === sessionStorage.getItem(sessionKey);
  profile = undefined;
  renderProfile();
  closeModal();
  guest.hidden = Boolean(token);
  if (!token) {
    status.textContent = "";
    passes.replaceChildren();
    return;
  }
  status.textContent = "Loading your profile…";
  message("Loading passes…");
  const [account, orders] = await Promise.allSettled([
    request("/api/me", undefined, token),
    request("/api/passes", undefined, token),
  ]);
  if (!stillCurrent()) return;
  if (account.status === "rejected" || orders.reason?.status === 401) {
    const error = account.reason || orders.reason;
    if ([401, 403].includes(error.status)) {
      sessionStorage.removeItem(sessionKey);
      window.dispatchEvent(new Event("pravaah:session-expired"));
      return;
    }
    status.textContent = error.message;
    message("Passes are unavailable.");
    return;
  }
  profile = account.value;
  status.textContent = "";
  renderProfile();
  if (orders.status === "fulfilled") renderPasses(orders.value);
  else message("Could not load your passes. Refresh to try again.");
}

function showToast(text) {
  clearTimeout(toastTimer);
  byId("profileToastText").textContent = text;
  byId("profileToast").classList.add("show");
  toastTimer = setTimeout(() => byId("profileToast").classList.remove("show"), 3500);
}

edit.addEventListener("click", () => {
  if (!profile) return;
  for (const field of ["Name", "Email", "Phone", "College"]) {
    byId(`editInput${field}`).value = profile[field.toLowerCase()] || "";
  }
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  byId("editInputName").focus();
});
byId("closeEditModalBtn").addEventListener("click", closeModal);
byId("cancelEditModalBtn").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
modal.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });

byId("avatarFileInput").addEventListener("change", (event) => {
  const file = event.target.files[0];
  draftAvatar = undefined;
  if (!file) return;
  if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type) || file.size > 2 * 1024 * 1024) {
    showToast("Choose a JPG, PNG, WebP, or GIF under 2 MB.");
    return;
  }
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    if (event.target.files[0] === file) draftAvatar = reader.result;
  });
  reader.readAsDataURL(file);
});
byId("resetAvatarBtn").addEventListener("click", () => {
  byId("avatarFileInput").value = "";
  draftAvatar = "";
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const token = sessionStorage.getItem(sessionKey);
  if (!profile || !token) return;
  const photo = draftAvatar;
  save.disabled = true;
  try {
    const updated = await request("/api/me", {
      name: byId("editInputName").value.trim(),
      phone: byId("editInputPhone").value.trim(),
      college: byId("editInputCollege").value.trim(),
      gender: profile.gender ?? "",
    }, token, "PUT");
    if (token !== sessionStorage.getItem(sessionKey)) return;
    profile = updated;
    let message = "Profile saved.";
    if (photo !== undefined) {
      try {
        if (photo) localStorage.setItem(avatarKey(profile), photo);
        else localStorage.removeItem(avatarKey(profile));
      } catch {
        message = "Profile saved. This browser could not store the photo.";
      }
    }
    renderProfile();
    closeModal();
    showToast(message);
  } catch (error) {
    if (error.status === 401) {
      sessionStorage.removeItem(sessionKey);
      window.dispatchEvent(new Event("pravaah:session-expired"));
    } else showToast(error.message);
  } finally {
    save.disabled = false;
  }
});

window.addEventListener("pravaah:session-changed", loadProfile);
loadProfile();

const activeNav = document.querySelector(".nav-item.active");
const pill = byId("nav-indicator-pill");
if (activeNav && pill) {
  const align = () => {
    pill.style.left = `${activeNav.offsetLeft}px`;
    pill.style.width = `${activeNav.offsetWidth}px`;
  };
  align();
  window.addEventListener("resize", align);
  document.fonts?.ready.then(align);
}
