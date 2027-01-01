import { setupStaffNavigation } from "./staff-nav.js";
import { apiBaseUrl, firebaseConfig } from "./auth-config.js";

const isHomePage = location.pathname.endsWith("/index.html") || location.pathname.endsWith("/");
document.body.classList.toggle("pravaah-auth-home", isHomePage);
const markup = document.createElement("template");
markup.innerHTML = `
  <a class="pravaah-header-logo" href="index.html" aria-label="PRAVAAH home">
    <img src="assets/images/pravaah_footer_logo.png" width="105" height="70" alt="">
  </a>
  <button class="pravaah-auth-trigger" id="pravaah-sign-in" type="button" aria-haspopup="dialog" aria-controls="pravaah-auth" hidden><svg class="pravaah-auth-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 4h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5M3 12h13m-5-5 5 5-5 5"/></svg><span>Sign in</span></button>
  <dialog class="pravaah-auth" id="pravaah-auth" aria-labelledby="pravaah-auth-title">
    <button class="auth-close" type="button" aria-label="Close sign-in dialog">×</button>
    <h2 id="pravaah-auth-title">Welcome to PRAVAAH</h2>
    <p class="auth-description">Sign in or create an account.</p>
    <div class="auth-modes" role="group" aria-label="Account action">
      <button type="button" data-mode="login" aria-pressed="true">Login</button>
      <button type="button" data-mode="register" aria-pressed="false">Sign up</button>
    </div>
    <form>
      <label hidden>Full name<input name="name" autocomplete="name" maxlength="100" required disabled></label>
      <label hidden>Email<input name="email" type="email" autocomplete="email" required disabled></label>
      <label>Username<input name="username" autocomplete="username" pattern="[A-Za-z0-9_]{3,32}" title="Use 3 to 32 letters, numbers, or underscores" required></label>
      <label>Password<input name="password" type="password" autocomplete="current-password" minlength="12" maxlength="128" required></label>
      <button class="auth-action primary" type="submit">Sign in</button>
    </form>
    <div class="auth-divider">or</div>
    <button class="auth-action secondary auth-google" type="button">
      <svg class="auth-google-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6C44.4 38.03 46.98 31.87 46.98 24.55z"/>
        <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24.05 24.05 0 0 0 0 21.56l7.98-6.19z"/>
        <path fill="#34A853" d="M24 48c6.48 0 11.94-2.13 15.92-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.19 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
      </svg>
      <span>Continue with Google</span>
    </button>
    <button class="auth-action secondary auth-sign-out" type="button" hidden>Sign out</button>
    <p class="auth-status" role="status" aria-live="polite"></p>
  </dialog>
  <dialog class="pravaah-auth auth-signout-dialog" id="pravaah-signout" aria-labelledby="pravaah-signout-title" aria-describedby="pravaah-signout-copy">
    <div class="auth-signout-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5m-2-8h13m-5-5 5 5-5 5"/></svg>
    </div>
    <h2 id="pravaah-signout-title">Sign out</h2>
    <p id="pravaah-signout-copy">Are you sure you want to sign out?</p>
    <p class="auth-status" id="pravaah-signout-status" role="status"></p>
    <div class="auth-signout-actions">
      <button class="auth-action secondary" type="button" data-cancel-signout autofocus>Cancel</button>
      <button class="auth-action primary" type="button" data-confirm-signout>Sign out</button>
    </div>
  </dialog>
`;
document.body.append(markup.content);
const trigger = document.querySelector("#pravaah-sign-in");
const dialog = document.querySelector("#pravaah-auth");
const signOutDialog = document.querySelector("#pravaah-signout");
const cancelSignOut = signOutDialog.querySelector("[data-cancel-signout]");
const confirmSignOut = signOutDialog.querySelector("[data-confirm-signout]");
const signOutStatus = signOutDialog.querySelector("#pravaah-signout-status");
const form = dialog.querySelector("form");
const modes = [...dialog.querySelectorAll("[data-mode]")];
const password = form.elements.password;
const username = form.elements.username;
const submit = form.querySelector("button[type=submit]");
const google = dialog.querySelector(".auth-google");
const signOut = dialog.querySelector(".auth-sign-out");
const status = dialog.querySelector(".auth-status");
export const sessionKey = "pravaah.authToken";
const previousToken = sessionStorage.getItem(sessionKey);
if (previousToken && !localStorage.getItem(sessionKey)) {
  localStorage.setItem(sessionKey, previousToken);
}
sessionStorage.removeItem(sessionKey);
let mode = "login";
let pendingGoogleToken;
let user;
let googleAuth;

const configReady = Object.values(firebaseConfig).every(Boolean);
const googleSdk = configReady ? (async () => {
  const cdn = "https://www.gstatic.com/firebasejs/13.5.1";
  const [{ initializeApp }, sdk] = await Promise.all([
    import(`${cdn}/firebase-app.js`),
    import(`${cdn}/firebase-auth.js`),
  ]);
  googleAuth = sdk.getAuth(initializeApp(firebaseConfig, "pravaah-web"));
  await sdk.setPersistence(googleAuth, sdk.inMemoryPersistence);
  return sdk;
})().catch(() => null) : null;

export async function request(path, body, token, method = body ? "POST" : "GET") {
  if (!apiBaseUrl) throw new Error("The backend URL still needs to be configured.");
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;
  let response;
  try {
    response = await fetch(apiBaseUrl + path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Could not reach the PRAVAAH backend.");
  }
  const result = await response.json();
  if (!response.ok) {
    const message = result.detail === "Duplicate or invalid reference"
      ? "That username or email is already in use."
      : typeof result.detail === "string" ? result.detail
        : result.detail?.[0]?.msg || "Sign-in failed.";
    throw Object.assign(new Error(message), { status: response.status });
  }
  return result;
}

const renderStaffNavigation = setupStaffNavigation();

function render() {
  renderStaffNavigation(user);
  const registering = mode === "register";
  dialog.dataset.mode = mode;
  const choosing = mode === "google";
  dialog.querySelector("h2").textContent = user ? "Your account" : choosing ? "Choose a username" : "Welcome to PRAVAAH";
  dialog.querySelector(".auth-description").textContent = user
    ? `Signed in as ${user.username}`
    : choosing ? "Choose the username for your new PRAVAAH account." : "Sign in or create an account.";
  modes.forEach((button) => button.setAttribute("aria-pressed", String(mode === button.dataset.mode)));
  dialog.querySelector(".auth-modes").hidden = Boolean(user) || choosing;
  form.hidden = Boolean(user);
  for (const name of ["name", "email"]) {
    form.elements[name].disabled = !registering;
    form.elements[name].closest("label").hidden = !registering;
  }
  password.disabled = choosing;
  password.closest("label").hidden = choosing;
  password.autocomplete = registering ? "new-password" : "current-password";
  submit.textContent = registering ? "Create account" : choosing ? "Finish sign-up" : "Sign in";
  dialog.querySelector(".auth-divider").hidden = Boolean(user) || choosing;
  google.hidden = Boolean(user) || choosing;
  signOut.hidden = !user;
  trigger.hidden = false;
  trigger.querySelector("span").textContent = user ? "Sign out" : "Sign in";
  if (user) {
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-controls", "pravaah-signout");
  } else {
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-controls", "pravaah-auth");
  }
}

function notifySessionChange() {
  window.dispatchEvent(new Event("pravaah:session-changed"));
}

window.addEventListener("pravaah:session-expired", () => {
  user = undefined;
  render();
  notifySessionChange();
});

const authNoticeKey = "pravaah.authNotice";

function goHomeWithNotice(state) {
  sessionStorage.setItem(authNoticeKey, state);
  sessionStorage.setItem("portalEntered", "true");
  location.replace(new URL("../../index.html", import.meta.url));
}

function showHomeNotice() {
  if (!isHomePage) return;
  const state = sessionStorage.getItem(authNoticeKey);
  sessionStorage.removeItem(authNoticeKey);
  if (!["signed-in", "signed-out"].includes(state)) return;

  const toast = document.createElement("div");
  toast.className = "pravaah-auth-notice";
  toast.dataset.state = state;
  toast.innerHTML = `
    <div class="auth-notice-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        ${state === "signed-in" ? '<path d="m5 12 4 4L19 6"/>' : '<path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5m-2-8h13m-5-5 5 5-5 5"/>'}
      </svg>
    </div>
    <span role="status"></span>
    <button type="button" aria-label="Dismiss confirmation">×</button>`;
  document.body.append(toast);
  requestAnimationFrame(() => {
    toast.querySelector('[role="status"]').textContent = state === "signed-in"
      ? "Signed in successfully" : "Signed out successfully";
  });

  const dismiss = () => {
    if (toast.classList.contains("is-dismissing")) return;
    clearTimeout(timer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      toast.remove();
      return;
    }
    toast.classList.add("is-dismissing");
    window.setTimeout(() => toast.remove(), 220);
  };
  const timer = window.setTimeout(dismiss, 4500);
  toast.querySelector("button").addEventListener("click", dismiss);
}

function finish(result) {
  localStorage.setItem(sessionKey, result.access_token);
  user = result.user;
  notifySessionChange();
  pendingGoogleToken = undefined;
  form.reset();
  render();
  dialog.close();
  goHomeWithNotice("signed-in");
}

function busy(value) {
  for (const button of [...modes, google, submit, signOut]) button.disabled = value;
  form.setAttribute("aria-busy", String(value));
}

function openDialog() {
  delete status.dataset.kind;
  status.textContent = "";
  render();
  dialog.showModal();
}
trigger.addEventListener("click", () => {
  if (user) openSignOutDialog();
  else openDialog();
});
dialog.querySelector(".auth-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  pendingGoogleToken = undefined;
  mode = "login";
  form.reset();
});
function animateAccountForm() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  form.getAnimations().forEach((animation) => animation.cancel());
  form.animate(
    [{ opacity: .65, transform: "translateY(5px)" }, { opacity: 1, transform: "translateY(0)" }],
    { duration: 200, easing: "cubic-bezier(.2,.8,.2,1)" }
  );
}

modes.forEach((button) => button.addEventListener("click", () => {
  if (mode === button.dataset.mode) return;
  mode = button.dataset.mode;
  delete status.dataset.kind;
  status.textContent = "";
  render();
  animateAccountForm();
}));

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  delete status.dataset.kind;
  status.textContent = "";
  busy(true);
  try {
    if (mode === "google") {
      finish(await request("/api/auth/google", { id_token: pendingGoogleToken, username: username.value.trim() }));
    } else {
      const fields = Object.fromEntries(new FormData(form));
      if (mode === "register") {
        const registered = await request("/api/auth/register", fields);
        form.reset();
        mode = "login";
        render();
        username.value = registered.user.username;
        animateAccountForm();
        status.dataset.kind = "success";
        status.textContent = "Account created. Enter your password to sign in.";
        if (dialog.open) password.focus();
      } else {
        finish(await request("/api/auth/login", fields));
      }
    }
  } catch (error) {
    status.textContent = error.message;
  } finally {
    busy(false);
  }
});

google.addEventListener("click", async () => {
  delete status.dataset.kind;
  status.textContent = "";
  if (!apiBaseUrl || !configReady) {
    status.textContent = "Google sign-in needs the Firebase web settings and backend URL.";
    return;
  }
  busy(true);
  try {
    const sdk = await googleSdk;
    if (!sdk) throw new Error("Could not load Google sign-in. Reload and try again.");
    const { user: googleUser } = await sdk.signInWithPopup(googleAuth, new sdk.GoogleAuthProvider());
    pendingGoogleToken = await googleUser.getIdToken();
    try {
      finish(await request("/api/auth/google", { id_token: pendingGoogleToken }));
    } catch (error) {
      if (error.status !== 422 || error.message !== "Choose a username") throw error;
      mode = "google";
      render();
      username.focus();
    }
  } catch (error) {
    status.textContent = error.code === "auth/unauthorized-domain"
      ? "Add this site's hostname to Firebase Authorized domains."
      : error.code === "auth/popup-closed-by-user" ? "The Google sign-in window was closed."
        : error.message;
  } finally {
    busy(false);
  }
});

async function endSession() {
  const token = localStorage.getItem(sessionKey);
  if (token) {
    try {
      await request("/api/auth/logout", undefined, token, "POST");
    } catch (error) {
      if (error.status !== 401) throw error;
    }
    if (localStorage.getItem(sessionKey) === token) localStorage.removeItem(sessionKey);
  }
  signOutDialog.close();
  user = undefined;
  notifySessionChange();
  mode = "login";
  render();
  if (dialog.open) dialog.close();
  const sdk = await googleSdk;
  if (sdk) await sdk.signOut(googleAuth).catch(() => {});
  goHomeWithNotice("signed-out");
}
function openSignOutDialog() {
  signOutStatus.textContent = "";
  signOutDialog.showModal();
  cancelSignOut.focus();
}

signOut.addEventListener("click", openSignOutDialog);
cancelSignOut.addEventListener("click", () => signOutDialog.close());
signOutDialog.addEventListener("cancel", (event) => {
  if (confirmSignOut.disabled) event.preventDefault();
});
confirmSignOut.addEventListener("click", async () => {
  confirmSignOut.disabled = true;
  cancelSignOut.disabled = true;
  signOutStatus.textContent = "Signing out…";
  try {
    await endSession();
  } catch {
    signOutStatus.textContent = "Could not sign out. Please try again.";
  } finally {
    confirmSignOut.disabled = false;
    cancelSignOut.disabled = false;
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === sessionKey) location.reload();
});

const token = localStorage.getItem(sessionKey);
if (token) {
  request("/api/me", undefined, token).then((profile) => {
    if (token !== localStorage.getItem(sessionKey)) return;
    user = profile;
    render();
  }).catch((error) => {
    if ([401, 403].includes(error.status) && token === localStorage.getItem(sessionKey)) {
      localStorage.removeItem(sessionKey);
      render();
      notifySessionChange();
    }
  });
}

if (!token) render();

showHomeNotice();
