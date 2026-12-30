import { request } from "./pravaah-auth.js?v=13";

const form = document.querySelector("#becomeSponsorForm");
const fileInput = form.elements.proposalFile;
const uploadText = document.querySelector("#bsUploadText");
const submit = form.querySelector("button[type=submit]");
const status = document.querySelector("#bsFormStatus");
const modal = document.querySelector("#bsSuccessModal");
const close = document.querySelector("#bsCloseModalBtn");
const uploadPrompt = "Upload proposal (PDF / PNG / JPG)";

function showFileName() {
  uploadText.textContent = fileInput.files[0]?.name || uploadPrompt;
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  submit.focus();
}

function readProposal(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = () => reject(new Error("Could not read the proposal. Choose the file again."));
    reader.readAsDataURL(file);
  });
}

fileInput.addEventListener("change", showFileName);
close.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  const fields = new FormData(form);
  const payload = {
    name: fields.get("fullName").trim(),
    company: fields.get("companyName").trim(),
    email: fields.get("email").trim(),
    phone: fields.get("phone").trim(),
    message: fields.get("message").trim(),
  };
  const file = fileInput.files[0];
  if (!payload.name || !payload.company || !payload.email || !payload.phone) {
    status.textContent = "Enter your name, company, email, and phone number.";
    return;
  }
  if (file && (!/\.(pdf|png|jpe?g)$/i.test(file.name) || file.size > 8 * 1024 * 1024)) {
    status.textContent = "Choose a PDF, PNG, or JPG up to 8 MB.";
    return;
  }

  submit.disabled = true;
  form.setAttribute("aria-busy", "true");
  status.textContent = "Submitting your proposal…";
  try {
    if (file) {
      payload.fileName = file.name;
      payload.fileType = file.type;
      payload.fileData = await readProposal(file);
    }
    const result = await request("/api/sponsors", payload);
    if (result.status !== "success") throw new Error("The server did not confirm your submission.");
    form.reset();
    showFileName();
    status.textContent = "";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    close.focus();
  } catch (error) {
    const errors = {
      413: "The proposal is too large. Choose a file up to 8 MB.",
      415: "The proposal must be a PDF, PNG, or JPG.",
      422: "Check your contact details and proposal, then try again.",
    };
    status.textContent = errors[error.status]
      || (error.status ? "Could not save your proposal. Please try again." : error.message);
  } finally {
    submit.disabled = false;
    form.setAttribute("aria-busy", "false");
  }
});
