import * as THREE from "./three.module.js";

const MAX_NAME = 80;
const MAX_CODE = 32;
const MAX_MSG = 6000;
const DRAFT_KEY = "noel_holo_draft_v1";

const TEMPLATES = {
  profunda:
    "Este año ha estado lleno de aprendizajes, silencios que nos enseñaron y momentos que guardo con todo mi afecto. Quería detenerme un instante para agradecerte lo que has significado y desearte una Navidad serena y luminosa.",
  gratitud:
    "A veces el día a día nos lleva rápido y dejamos para después lo que más importa. Hoy quería escribirte con calma para recordarte cuánto valoro nuestra historia y lo que compartimos."
};

function isValidPayload(data) {
  if (!data || typeof data !== "object") return false;
  if (typeof data.to !== "string" || typeof data.from !== "string") return false;
  if (typeof data.code !== "string" || typeof data.msg !== "string") return false;
  if (!data.to.trim() || !data.from.trim() || !data.code.trim() || !data.msg.trim()) {
    return false;
  }
  if (data.to.length > MAX_NAME || data.from.length > MAX_NAME) return false;
  if (data.code.length > MAX_CODE || data.msg.length > MAX_MSG) return false;
  return true;
}

/* =========================================================
   1. ESCENA 3D AUTOMÁTICA CON THREE.JS
   ========================================================= */
function initAutoScene3D() {
  const canvas = document.getElementById("scene-3d");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0.6, 8);

  scene.add(new THREE.AmbientLight(0xcfe8ff, 1.15));

  const warmLight = new THREE.DirectionalLight(0xffe699, 2.1);
  warmLight.position.set(4, 6, 5);
  scene.add(warmLight);

    const redMat = new THREE.MeshStandardMaterial({ color: 0xd62828, roughness: 0.55 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
  const cookieMat = new THREE.MeshStandardMaterial({ color: 0xc68642, roughness: 0.8 });
  const icingMat = new THREE.MeshStandardMaterial({ color: 0xfff5f5, roughness: 0.5 });
  const deerMat = new THREE.MeshStandardMaterial({ color: 0x8d5524, roughness: 0.7 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf4c430, metalness: 0.5, roughness: 0.3 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });

  // 1. Gorro de Navidad 3D
  const santaHat = new THREE.Group();
  const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 20), redMat);
  hatCone.position.y = 0.35;
  hatCone.rotation.z = -0.22;
  const hatRim = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.11, 12, 24), whiteMat);
  hatRim.rotation.x = Math.PI / 2;
  const hatPom = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), whiteMat);
  hatPom.position.set(0.16, 0.82, 0);
  santaHat.add(hatCone, hatRim, hatPom);
  santaHat.position.set(-2.9, 1.3, -1.2);
  scene.add(santaHat);

  // 2. Muñeco de nieve 3D
  const snowman = new THREE.Group();
  const snowBottom = new THREE.Mesh(new THREE.SphereGeometry(0.48, 18, 18), whiteMat);
  snowBottom.position.y = -0.45;
  const snowTop = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 18), whiteMat);
  snowTop.position.y = 0.22;
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.25, 10), new THREE.MeshStandardMaterial({ color: 0xf97316 }));
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 0.22, 0.38);
  const miniHat = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.22, 14), darkMat);
  miniHat.position.y = 0.56;
  snowman.add(snowBottom, snowTop, nose, miniHat);
  snowman.position.set(2.9, 0.4, -1.4);
  scene.add(snowman);

  // 3. Galleta de Navidad (jengibre) 3D
  const cookie = new THREE.Group();
  const cookieBody = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.14, 24), cookieMat);
  cookieBody.rotation.x = Math.PI / 2;
  const glaze = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.045, 10, 24), icingMat);
  glaze.position.z = 0.075;
  const button1 = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), redMat);
  button1.position.set(0, 0.1, 0.09);
  const button2 = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), goldMat);
  button2.position.set(0, -0.1, 0.09);
  cookie.add(cookieBody, glaze, button1, button2);
  cookie.position.set(-2.5, -1.6, -0.8);
  scene.add(cookie);

  // 4. Reno 3D estilizado
  const reindeer = new THREE.Group();
  const deerHead = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.48, 0.5), deerMat);
  const redNose = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), redMat);
  redNose.position.set(0, -0.04, 0.3);
  const antlerL = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.55, 8), goldMat);
  antlerL.position.set(-0.22, 0.42, 0);
  antlerL.rotation.z = 0.28;
  const antlerR = antlerL.clone();
  antlerR.position.x = 0.22;
  antlerR.rotation.z = -0.28;
  reindeer.add(deerHead, redNose, antlerL, antlerR);
  reindeer.position.set(2.6, -1.5, -1.0);
  scene.add(reindeer);


  const count = 380;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 16;
    positions[i * 3 + 1] = Math.random() * 12 - 4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const snowPoints = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.085, transparent: true, opacity: 0.85 })
  );
  scene.add(snowPoints);

  let pointerX = 0;
  let pointerY = 0;
  window.addEventListener("pointermove", (e) => {
    pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    holoRing.rotation.x = Math.sin(t * 0.5) * 0.35;
    holoRing.rotation.y = t * 0.25;

    ornaments.forEach((item, idx) => {
      const a = item.angle + t * 0.32;
      item.mesh.position.x = Math.cos(a) * item.radius;
      item.mesh.position.y = Math.sin(a * 1.4 + idx) * 1.8;
      item.mesh.position.z = Math.sin(a) * 1.5 - 1.2;
      item.mesh.rotation.y = t * 1.5;
      item.mesh.rotation.x = t * 1.1;
    });

    const arr = snowGeo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] -= 0.022;
      arr[i * 3] += Math.sin(t + i) * 0.004;
      if (arr[i * 3 + 1] < -5) arr[i * 3 + 1] = 6.5;
    }
    snowGeo.attributes.position.needsUpdate = true;

    camera.position.x += (pointerX * 0.75 - camera.position.x) * 0.05;
    camera.position.y += (0.6 - pointerY * 0.45 - camera.position.y) * 0.05;
    camera.lookAt(0, 0.2, 0);

    renderer.render(scene, camera);

        santaHat.position.y = 1.3 + Math.sin(t * 1.4) * 0.18;
    santaHat.rotation.y = t * 0.55;

    snowman.position.y = 0.4 + Math.cos(t * 1.2) * 0.16;
    snowman.rotation.y = -t * 0.4;

    cookie.position.y = -1.6 + Math.sin(t * 1.7 + 1) * 0.14;
    cookie.rotation.z = Math.sin(t * 0.9) * 0.25;
    cookie.rotation.y = t * 0.6;

    reindeer.position.y = -1.5 + Math.cos(t * 1.3 + 2) * 0.16;
    reindeer.rotation.y = Math.sin(t * 0.7) * 0.45;

  }
  animate();
}

initAutoScene3D();

/* =========================================================
   2. MÚSICA NAVIDEÑA DE FONDO (WEBAUDIO + MP3 LOCAL OPCIONAL)
   ========================================================= */
const musicController = (() => {
  const btn = document.getElementById("music-btn");
  let playing = false;
  let audioCtx = null;
  let timer = null;
  let localAudio = null;
  let hasLocalAudio = false;

  const probe = new Audio("audio/villancico.mp3");
  probe.loop = true;
  probe.volume = 0.35;
  probe.addEventListener("canplaythrough", () => {
    hasLocalAudio = true;
    localAudio = probe;
  }, { once: true });

  const notes = [
    { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.7 },
    { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.7 },
    { f: 659.25, d: 0.35 }, { f: 783.99, d: 0.35 }, { f: 523.25, d: 0.45 },
    { f: 587.33, d: 0.25 }, { f: 659.25, d: 0.8 },
    { f: 698.46, d: 0.35 }, { f: 698.46, d: 0.35 }, { f: 698.46, d: 0.45 },
    { f: 698.46, d: 0.25 }, { f: 698.46, d: 0.35 }, { f: 659.25, d: 0.35 },
    { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.35 }, { f: 783.99, d: 0.35 },
    { f: 783.99, d: 0.35 }, { f: 698.46, d: 0.35 }, { f: 587.33, d: 0.35 },
    { f: 523.25, d: 0.9 }
  ];

  function playNote(freq, dur) {
    if (!audioCtx || !playing) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function runSynth() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    let idx = 0;
    const step = () => {
      if (!playing) return;
      const n = notes[idx % notes.length];
      playNote(n.f, n.d);
      idx++;
      timer = setTimeout(step, n.d * 1000);
    };
    step();
  }

  async function start() {
    if (playing) return;
    playing = true;
    if (btn) {
      btn.textContent = "🔊 Música ON";
      btn.setAttribute("aria-pressed", "true");
    }
    if (hasLocalAudio && localAudio) {
      try {
        await localAudio.play();
        return;
      } catch {}
    }
    runSynth();
  }

  function stop() {
    playing = false;
    clearTimeout(timer);
    timer = null;
    if (localAudio) localAudio.pause();
    if (btn) {
      btn.textContent = "🔇 Música OFF";
      btn.setAttribute("aria-pressed", "false");
    }
  }

  if (btn) {
    btn.addEventListener("click", () => {
      if (playing) stop();
      else start();
    });
  }

  return { start, stop };
})();

/* =========================================================
   3. MODO CALMA + BARRA DE PROGRESO DE LECTURA
   ========================================================= */
(() => {
  const calmBtn = document.getElementById("calm-mode-btn");
  const indicator = document.getElementById("calm-indicator");
  const progressBar = document.getElementById("reading-progress");

  if (calmBtn && indicator) {
    calmBtn.addEventListener("click", () => {
      const active = document.body.classList.toggle("calm-mode");
      calmBtn.setAttribute("aria-pressed", String(active));
      indicator.classList.toggle("hidden", !active);
      indicator.textContent = active
        ? "🫁 Modo calma activo: inhala suavemente 4 s... exhala 4 s..."
        : "";
    });
  }

  if (progressBar) {
    window.addEventListener("scroll", () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    }, { passive: true });
  }
})();

/* =========================================================
   4. MÉTRICAS ACUMULADAS EN GITHUB (data/metrics.json)
   ========================================================= */
async function loadGlobalMetrics() {
  const visitsEl = document.getElementById("global-visits");
  const usesEl = document.getElementById("global-uses");
  const updatedEl = document.getElementById("metrics-updated");
  const listEl = document.getElementById("global-metrics-list");

  try {
    const res = await fetch("./data/metrics.json", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();

    if (visitsEl && typeof data.visits === "number") {
      visitsEl.textContent = String(Math.max(0, Math.floor(data.visits)));
    }
    if (usesEl && typeof data.uses === "number") {
      usesEl.textContent = String(Math.max(0, Math.floor(data.uses)));
    }
    if (updatedEl && typeof data.lastUpdated === "string") {
      updatedEl.textContent = `Act.: ${data.lastUpdated.slice(0, 10)}`;
    }
    if (listEl && Array.isArray(data.recentLogs)) {
      listEl.textContent = "";
      data.recentLogs.slice(0, 15).forEach((item) => {
        if (!item || typeof item.action !== "string") return;
        const li = document.createElement("li");
        li.className = "metrics-item";

        const actionSpan = document.createElement("span");
        actionSpan.textContent = item.action.slice(0, 90);

        const timeSpan = document.createElement("span");
        timeSpan.className = "metrics-time";
        timeSpan.textContent = typeof item.timestamp === "string"
          ? item.timestamp.slice(0, 16).replace("T", " ")
          : "";

        li.appendChild(actionSpan);
        li.appendChild(timeSpan);
        listEl.appendChild(li);
      });
    }
  } catch {}
}

loadGlobalMetrics();

/* =========================================================
   5. SELLO SHA-256, CODIFICACIÓN, ESCRITURA PROGRESIVA Y FLUJO
   ========================================================= */
async function generateCardSeal(payload) {
  const raw = `${payload.to}|${payload.from}|${payload.code}|${payload.msg}`;
  const data = new TextEncoder().encode(raw);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashHex = Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return hashHex.slice(0, 12).toUpperCase();
}

function encodePayload(obj) {
  if (!isValidPayload(obj)) {
    throw new Error("Datos de carta no válidos.");
  }
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodePayload(token) {
  if (typeof token !== "string" || token.length === 0 || token.length > 20000) {
    throw new Error("Token inválido.");
  }
  let base64 = token.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) base64 += "=";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const parsed = JSON.parse(new TextDecoder().decode(bytes));
  if (!isValidPayload(parsed)) {
    throw new Error("Contenido de carta no válido.");
  }
  return parsed;
}

function dropAutoParticles(symbols, total = 35) {
  for (let i = 0; i < total; i++) {
    const el = document.createElement("span");
    el.className = "auto-particle";
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = (Math.random() * 12 + 12) + "px";
    const dur = Math.random() * 2 + 2.2;
    el.style.animationDuration = dur + "s";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000);
  }
}

function typeMessage(element, text, speed = 16) {
  element.textContent = "";
  let i = 0;
  let skipped = false;

  const finishNow = () => {
    skipped = true;
    element.textContent = text;
    element.removeEventListener("click", finishNow);
  };

  element.addEventListener("click", finishNow);

  function step() {
    if (skipped) return;
    if (i < text.length) {
      element.textContent += text[i];
      i++;
      setTimeout(step, speed);
    } else {
      element.removeEventListener("click", finishNow);
    }
  }
  step();
}

dropAutoParticles(["❄️", "✨", "🎄"], 20);

const params = new URLSearchParams(window.location.search);
const encodedData = params.get("d");

const creatorView = document.getElementById("creator-view");
const viewerView = document.getElementById("viewer-view");

if (!encodedData) {
  creatorView.classList.remove("hidden");

  const recipientInput = document.getElementById("recipient");
  const senderInput = document.getElementById("sender");
  const codeInput = document.getElementById("secret-code");
  const templateSelect = document.getElementById("template-select");
  const textarea = document.getElementById("message");
  const counterEl = document.getElementById("char-counter");
  const clearDraftBtn = document.getElementById("clear-draft-btn");

  const updateCounter = () => {
    const len = textarea.value.length;
    counterEl.textContent = `${len} / ${MAX_MSG}`;
    counterEl.classList.toggle("near-limit", len > MAX_MSG * 0.9);
  };

  const persistDraft = () => {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({
        to: recipientInput.value,
        from: senderInput.value,
        code: codeInput.value,
        msg: textarea.value
      }));
    } catch {}
  };

  try {
    const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "null");
    if (saved && typeof saved === "object") {
      if (typeof saved.to === "string") recipientInput.value = saved.to.slice(0, MAX_NAME);
      if (typeof saved.from === "string") senderInput.value = saved.from.slice(0, MAX_NAME);
      if (typeof saved.code === "string") codeInput.value = saved.code.slice(0, MAX_CODE);
      if (typeof saved.msg === "string") textarea.value = saved.msg.slice(0, MAX_MSG);
    }
  } catch {}

  updateCounter();

  [recipientInput, senderInput, codeInput, textarea].forEach((el) => {
    el.addEventListener("input", () => {
      if (el === textarea) updateCounter();
      persistDraft();
    });
  });

  templateSelect.addEventListener("change", () => {
    const chosen = TEMPLATES[templateSelect.value];
    if (chosen && chosen.length <= MAX_MSG) {
      textarea.value = chosen;
      updateCounter();
      persistDraft();
    }
  });

  clearDraftBtn.addEventListener("click", () => {
    recipientInput.value = "";
    senderInput.value = "";
    codeInput.value = "";
    textarea.value = "";
    templateSelect.value = "";
    updateCounter();
    try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
  });

  document.querySelectorAll(".emoji-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const emoji = btn.dataset.emoji;
      if (!emoji) return;
      const start = textarea.selectionStart ?? textarea.value.length;
      const end = textarea.selectionEnd ?? textarea.value.length;
      const nextValue = textarea.value.slice(0, start) + emoji + textarea.value.slice(end);
      if (nextValue.length <= MAX_MSG) {
        textarea.value = nextValue;
        textarea.focus();
        const pos = start + emoji.length;
        textarea.setSelectionRange(pos, pos);
        updateCounter();
        persistDraft();
      }
    });
  });

  const form = document.getElementById("letter-form");
  const creatorError = document.getElementById("creator-error");
  const shareBox = document.getElementById("share-box");
  const cardSealEl = document.getElementById("card-seal");
  const shareLink = document.getElementById("share-link");
  const copyBtn = document.getElementById("copy-btn");
  const sendBtn = document.getElementById("send-btn");
  const urlWarningEl = document.getElementById("url-length-warning");
  const shareFeedbackEl = document.getElementById("share-feedback");

  textarea.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      if (typeof form.requestSubmit === "function") {
        form.requestSubmit();
      } else {
        form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
      }
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    creatorError.classList.add("hidden");
    shareFeedbackEl.classList.add("hidden");

    const payload = {
      to: recipientInput.value.trim(),
      from: senderInput.value.trim(),
      code: codeInput.value.trim().toUpperCase(),
      msg: textarea.value.trim()
    };

    try {
      const token = encodePayload(payload);
      const seal = await generateCardSeal(payload);
      const fullUrl = `${window.location.origin}${window.location.pathname}?d=${token}`;

      cardSealEl.textContent = seal;
      shareLink.value = fullUrl;
      shareBox.classList.remove("hidden");

      if (fullUrl.length > 2500) {
        urlWarningEl.textContent =
          `Nota: tu carta es larga y el enlace mide ${fullUrl.length} caracteres. Si algún chat lo recorta, copia o envía por correo.`;
        urlWarningEl.classList.remove("hidden");
      } else {
        urlWarningEl.textContent = "";
        urlWarningEl.classList.add("hidden");
      }

      try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
    } catch {
      creatorError.textContent = "Revisa los campos: el mensaje no puede superar los 6 000 caracteres.";
      creatorError.classList.remove("hidden");
    }
  });

  copyBtn.addEventListener("click", () => {
    if (!shareLink.value) return;
    navigator.clipboard.writeText(shareLink.value);
    copyBtn.textContent = "¡Copiado!";
    shareFeedbackEl.textContent = "Enlace copiado al portapapeles.";
    shareFeedbackEl.classList.remove("hidden");
    setTimeout(() => (copyBtn.textContent = "Copiar"), 1800);
  });

  sendBtn.addEventListener("click", async () => {
    const url = shareLink.value;
    if (!url) return;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Carta de Navidad 3D",
          text: "Tienes una carta de Navidad esperándote:",
          url
        });
        shareFeedbackEl.textContent = "Enlace compartido.";
        shareFeedbackEl.classList.remove("hidden");
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    const subj = encodeURIComponent("Tienes una carta de Navidad");
    const body = encodeURIComponent(`Abre tu carta de Navidad aquí:\n${url}`);
    window.location.href = `mailto:?subject=${subj}&body=${body}`;
    shareFeedbackEl.textContent = "Se abrió tu aplicación de correo para enviar el enlace.";
    shareFeedbackEl.classList.remove("hidden");
  });
} else {
  viewerView.classList.remove("hidden");

  let letterData = null;
  try {
    letterData = decodePayload(encodedData);
  } catch {
    const err = document.getElementById("error-msg");
    err.textContent = "El enlace de la carta no es válido o ha sido alterado.";
    err.classList.remove("hidden");
  }

  const lockScreen = document.getElementById("lock-screen");
  const autoBowStage = document.getElementById("auto-bow-stage");
  const autoGiftBox = document.getElementById("auto-gift-box");
  const letterContent = document.getElementById("letter-content");
  const unlockForm = document.getElementById("unlock-form");
  const unlockCodeInput = document.getElementById("code-input");
  const errorMsg = document.getElementById("error-msg");
  const printPdfBtn = document.getElementById("print-pdf-btn");

  unlockForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!letterData) return;

    if (unlockCodeInput.value.trim().toUpperCase() === letterData.code) {
      errorMsg.classList.add("hidden");
      lockScreen.classList.add("hidden");
      autoBowStage.classList.remove("hidden");
      musicController.start();

      setTimeout(() => {
        autoGiftBox.classList.add("open");
        dropAutoParticles(["🎀", "✨", "🎁"], 25);
      }, 450);

      setTimeout(async () => {
        const seal = await generateCardSeal(letterData);
        document.getElementById("view-recipient").textContent = letterData.to;
        document.getElementById("view-sender").textContent = letterData.from;
        document.getElementById("view-seal").textContent = seal;

        autoBowStage.classList.add("hidden");
        letterContent.classList.remove("hidden");
        typeMessage(document.getElementById("view-message"), letterData.msg, 14);
        dropAutoParticles(["🎉", "❄️", "❤️", "✨", "🎅"], 45);
      }, 1350);
    } else {
      errorMsg.classList.remove("hidden");
    }
  });

  if (printPdfBtn) {
    printPdfBtn.addEventListener("click", () => {
      window.print();
    });
  }
}