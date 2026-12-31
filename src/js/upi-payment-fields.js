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
    script.onerror = reject;
    document.head.append(script);
  }).catch((error) => {
    ocrLibrary = undefined;
    throw error;
  });
  return ocrLibrary;
}

function isScreenshot(file) {
  return file && ["image/png", "image/jpeg"].includes(file.type) && file.size <= 3 * 1024 * 1024;
}

export function mountUpiPayment(container, prefix) {
  container.insertAdjacentHTML("beforeend", `
    <div class="upi-payment-panel">
      <h3 id="${prefix}-payment-heading"><i class="fa-solid fa-credit-card" aria-hidden="true"></i> Complete Payment</h3>
      <p class="upi-payment-summary"><span id="${prefix}-upi-pass"></span><strong id="${prefix}-upi-amount"></strong></p>
      <p class="upi-payment-note" hidden></p>
      <div class="upi-qr-viewport">
        <img src="assets/images/pravaah-payment-qr.png" alt="Scan this PhonePe QR to pay Kethavath Ganesh">
      </div>
      <p class="upi-payment-instructions">Scan with your UPI app. Verify the recipient and pay the exact amount above.</p>
      <div class="upi-proof-controls">
        <p class="upi-proof-warning">
          <strong>Payment screenshot required</strong>
          Upload a screenshot that clearly shows both the <strong>amount paid</strong> and the
          <strong>12-digit UTR number</strong>. Payments will only be approved if both are visible.
        </p>
        <label class="upi-upload" for="${prefix}-proof"><i class="fa-solid fa-arrow-up-from-bracket" aria-hidden="true"></i> Upload Payment Screenshot</label>
        <input class="upi-sr-only" id="${prefix}-proof" type="file" name="paymentProof" accept="image/png,image/jpeg" required>
        <p id="${prefix}-proof-status" role="status">No file selected</p>
        <label>12-digit UPI reference (UTR)
          <input name="utr" inputmode="numeric" pattern="[0-9]{12}" maxlength="12" autocomplete="off" required>
        </label>
      </div>
    </div>
  `);
  const order = container.querySelector(`#${prefix}-upi-pass`);
  const amount = container.querySelector(`#${prefix}-upi-amount`);
  const note = container.querySelector(".upi-payment-note");
  const qr = container.querySelector(".upi-qr-viewport");
  const instructions = container.querySelector(".upi-payment-instructions");
  const screenshot = container.querySelector('[name="paymentProof"]');
  const utr = container.querySelector('[name="utr"]');
  const proofStatus = container.querySelector(`#${prefix}-proof-status`);

  screenshot.addEventListener("change", async () => {
    const file = screenshot.files[0];
    if (!file) {
      proofStatus.textContent = "No file selected";
      return;
    }
    if (!isScreenshot(file)) {
      screenshot.value = "";
      proofStatus.textContent = "Choose a PNG or JPG screenshot up to 3 MB.";
      return;
    }
    proofStatus.textContent = "Reading screenshot… You can also enter the UTR below.";
    const entered = utr.value;
    let worker;
    try {
      const ocr = await loadOcr();
      worker = await ocr.createWorker("eng");
      const result = await worker.recognize(file);
      if (screenshot.files[0] !== file) return;
      const detected = findUtr(result.data.text);
      if (detected && !entered && !utr.value) {
        utr.value = detected;
        proofStatus.textContent = "Reference found. Check it against your payment receipt.";
      } else {
        proofStatus.textContent = `${file.name} · Check or enter the UTR below.`;
      }
    } catch {
      if (screenshot.files[0] === file) proofStatus.textContent = `${file.name} · Enter the UTR below.`;
    } finally {
      if (worker) await worker.terminate().catch(() => {});
    }
  });

  return {
    setSummary(orderText, amountText, { noteText = "", showQr = true } = {}) {
      order.textContent = orderText;
      amount.textContent = amountText;
      note.textContent = noteText;
      note.hidden = !noteText;
      qr.hidden = instructions.hidden = !showQr;
    },
    reset() {
      screenshot.value = utr.value = "";
      proofStatus.textContent = "No file selected";
    },
    async receipt() {
      const file = screenshot.files[0];
      if (!isScreenshot(file)) throw new Error("Choose a PNG or JPEG screenshot up to 3 MB.");
      const reference = utr.value.trim();
      const proof = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(",")[1]);
        reader.onerror = () => reject(new Error("Could not read the payment screenshot."));
        reader.readAsDataURL(file);
      });
      return { upi_utr: reference, upi_proof: proof };
    },
  };
}
