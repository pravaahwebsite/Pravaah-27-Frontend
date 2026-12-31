const isLocal = ["localhost", "127.0.0.1"].includes(location.hostname);

export const apiBaseUrl = isLocal
  ? "http://localhost:8000"
  : "https://pravaah-backend-rxox.onrender.com";

// Copy the web app values from Firebase Project settings → General → Your apps.
export const firebaseConfig = {
  apiKey: "AIzaSyCNyo7f1cESiTfyNapMEvjRbRGUX3cpksI",
  authDomain: "pravaah-27.firebaseapp.com",
  projectId: "pravaah-27",
  storageBucket: "pravaah-27.firebasestorage.app",
    appId: "1:799803924846:web:9fa5eaa2c7621b6481617f",
};
