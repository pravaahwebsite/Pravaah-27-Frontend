import { request, sessionKey } from "./pravaah-auth.js?v=13";

const form = document.querySelector("#staff-scan-form");
const camera = document.querySelector("#staff-camera");
const video = document.querySelector("#staff-video");
const status = document.querySelector("#staff-scan-status");
const eventField = form.elements.event;
const canvas = document.createElement("canvas");
const context = canvas.getContext("2d", { willReadFrequently: true });
let stream;
let decoder;
let frame;
let generation = 0;
let lastFrame = 0;

function stop() {
  generation++;
  cancelAnimationFrame(frame);
  stream?.getTracks().forEach((track) => track.stop());
  stream = undefined;
  video.srcObject = null;
  video.hidden = true;
  camera.textContent = "Open camera";
}

function loadDecoder() {
  if (typeof window.jsQR === "function") return Promise.resolve(window.jsQR);
  decoder ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js";
    script.onload = () => typeof window.jsQR === "function" ? resolve(window.jsQR) : reject(new Error());
    script.onerror = reject;
    document.head.append(script);
  }).catch(() => {
    decoder = undefined;
    throw new Error("QR reader could not load.");
  });
  return decoder;
}

camera.addEventListener("click", async () => {
  if (stream) { stop(); return; }
  const attempt = ++generation;
  camera.disabled = true;
  status.textContent = "";
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw new Error("Camera access is unavailable in this browser.");
    const read = await loadDecoder();
    const opened = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
    if (generation !== attempt) {
      opened.getTracks().forEach((track) => track.stop());
      return;
    }
    stream = opened;
    video.srcObject = stream;
    video.hidden = false;
    await video.play();
    if (generation !== attempt) return;
    camera.textContent = "Close camera";
    const scanFrame = (time) => {
      if (generation !== attempt) return;
      if (time - lastFrame > 100 && video.videoWidth) {
        lastFrame = time;
        const scale = Math.min(1, 720 / video.videoWidth);
        canvas.width = Math.round(video.videoWidth * scale);
        canvas.height = Math.round(video.videoHeight * scale);
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const { data, width, height } = context.getImageData(0, 0, canvas.width, canvas.height);
        const found = read(data, width, height, { inversionAttempts: "dontInvert" });
        if (found?.data) {
          form.elements.qr.value = found.data.trim();
          stop();
          status.textContent = "Pass QR read. Choose the scan action, then submit.";
          return;
        }
      }
      frame = requestAnimationFrame(scanFrame);
    };
    frame = requestAnimationFrame(scanFrame);
  } catch (error) {
    if (generation === attempt) {
      stop();
      status.textContent = `${error.message || "Camera could not open."} You can paste a pass code.`;
    }
  } finally {
    camera.disabled = false;
  }
});

function syncAction() {
  const isEvent = form.elements.action.value === "event";
  eventField.closest("label").hidden = !isEvent;
  eventField.required = isEvent;
}
form.elements.action.addEventListener("change", syncAction);
syncAction();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  status.textContent = "Checking pass…";
  try {
    const body = { qr: form.elements.qr.value.trim(), day: Number(form.elements.day.value), action: form.elements.action.value };
    if (body.action === "event") body.event = eventField.value.trim();
    const result = await request("/api/scan", body, sessionStorage.getItem(sessionKey));
    const action = { entry: "Entry recorded", exit: "Exit recorded", event: "Event attendance recorded" };
    status.textContent = result.participant_name ? `${action[body.action]} for ${result.participant_name}.` : `${action[body.action]}.`;
    form.elements.qr.value = "";
    stop();
    window.dispatchEvent(new Event("pravaah:staff-scan-complete"));
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

window.addEventListener("pagehide", stop);
window.addEventListener("pravaah:session-changed", stop);
