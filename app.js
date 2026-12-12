// Codificación UTF-8 segura a Base64 para incluir en el parámetro ?d= de la URL
function encodePayload(obj) {
  const jsonStr = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(jsonStr);
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodePayload(token) {
  let base64 = token.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) base64 += "=";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const jsonStr = new TextDecoder().decode(bytes);
  return JSON.parse(jsonStr);
}

// Nieve continua
function startSnow() {
  const container = document.getElementById("snow-container");
  const flakes = ["❄", "❅", "✦", "•"];
  setInterval(() => {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = flakes[Math.floor(Math.random() * flakes.length)];
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = (Math.random() * 12 + 10) + "px";
    const duration = Math.random() * 4 + 4;
    flake.style.animationDuration = duration + "s";
    container.appendChild(flake);
    setTimeout(() => flake.remove(), duration * 1000);
  }, 220);
}

// Confeti al pulsar el botón sorpresa
function launchConfetti() {
  const colors = ["#e63946", "#ffb703", "#2a9d8f", "#ffffff", "#fb8500"];
  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    const duration = Math.random() * 2 + 1.8;
    piece.style.animationDuration = duration + "s";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), duration * 1000);
  }
}

startSnow();

const params = new URLSearchParams(window.location.search);
const encodedData = params.get("d");

const creatorView = document.getElementById("creator-view");
const viewerView = document.getElementById("viewer-view");

if (!encodedData) {
  creatorView.classList.remove("hidden");

  const form = document.getElementById("letter-form");
  const shareBox = document.getElementById("share-box");
  const shareLink = document.getElementById("share-link");
  const copyBtn = document.getElementById("copy-btn");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const payload = {
      to: document.getElementById("recipient").value.trim(),
      from: document.getElementById("sender").value.trim(),
      code: document.getElementById("secret-code").value.trim().toUpperCase(),
      msg: document.getElementById("message").value.trim()
    };

    const token = encodePayload(payload);
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    shareLink.value = `${baseUrl}?d=${token}`;
    shareBox.classList.remove("hidden");
  });

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(shareLink.value);
    copyBtn.textContent = "¡Copiado!";
    setTimeout(() => (copyBtn.textContent = "Copiar enlace"), 1800);
  });
} else {
  viewerView.classList.remove("hidden");

  let letterData = null;
  try {
    letterData = decodePayload(encodedData);
  } catch {
    document.getElementById("error-msg").textContent = "El enlace de la carta no es válido.";
    document.getElementById("error-msg").classList.remove("hidden");
  }

  const unlockForm = document.getElementById("unlock-form");
  const codeInput = document.getElementById("code-input");
  const errorMsg = document.getElementById("error-msg");
  const lockScreen = document.getElementById("lock-screen");
  const letterContent = document.getElementById("letter-content");

  unlockForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!letterData) return;

    const entered = codeInput.value.trim().toUpperCase();
    if (entered === letterData.code) {
      document.getElementById("view-recipient").textContent = letterData.to;
      document.getElementById("view-message").textContent = letterData.msg;
      document.getElementById("view-sender").textContent = letterData.from;

      lockScreen.classList.add("hidden");
      letterContent.classList.remove("hidden");
      launchConfetti();
    } else {
      errorMsg.classList.remove("hidden");
    }
  });

  document.getElementById("confetti-btn").addEventListener("click", launchConfetti);
  document.getElementById("gift-btn").addEventListener("click", () => {
    document.getElementById("gift-message").classList.toggle("hidden");
  });
}