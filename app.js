import * as THREE from "./three.module.js";

const MAX_NAME = 80;
const MAX_CODE = 32;
const MAX_MSG = 6000;
const DRAFT_KEY = "noel_holo_draft_v2";
const VALID_LANGS = ["es", "fr", "en"];

const I18N = {
  es: {
    langLabel: "Traduction:",
    musicOn: "🔊 Música ON",
    musicOff: "🔇 Música OFF",
    title: "Carta de Navidad",
    subtitle: "Escribe cartas profundas con emojis, código secreto y animación 3D automática.",
    labelTo: "Para",
    labelFrom: "De parte de",
    labelCode: "Código secreto",
    labelInspiration: "Inspiración inicial",
    optScratch: "Escribir desde cero",
    optDeep: "Carta profunda de balance",
    optGratitude: "Carta de gratitud sincera",
    labelMessage: "Mensaje",
    shortcut: "Atajo: Ctrl/Cmd + Enter",
    clearDraft: "Limpiar borrador",
    btnGenerate: "Generar enlace mágico",
    btnDemo: "🎯 Probar carta demo",
    shareHeading: "Enlace generado · Sello",
    btnCopy: "Copiar",
    copied: "¡Copiado!",
    btnSend: "Enviar enlace",
    lockedTitle: "Carta Sellada",
    lockedSubtitle: "Introduce el código secreto para abrir el moño automáticamente.",
    btnUnlock: "Validar código",
    wrongCode: "Código incorrecto. Inténtalo de nuevo.",
    openingTitle: "Abriendo tu regalo...",
    openingSubtitle: "El moño 3D se está desatando automáticamente ✨",
    salutationPrefix: "Para",
    closingText: "Con cariño,",
    sealLabel: "Sello de autenticidad:",
    saveWarning: "No olvides guardar esta carta, después se borrará.",
    btnPreviewPdf: "👁️ Vista previa PDF",
    btnPrintPdf: "📄 Guardar en PDF / Imprimir",
    pdfModalTitle: "Vista previa navideña del PDF",
    createAnother: "Crear otra carta",
    createdBy: "Creado por",
    placeholderTo: "Ej. Sofía",
    placeholderFrom: "Ej. Vania",
    placeholderCode: "Ej. ESTRELLA26",
    placeholderMsg: "Escribe aquí tu carta navideña (hasta 6 000 caracteres). Atajo: Ctrl/Cmd + Enter...",
    demoHint: "Modo demo para reclutadores · Código secreto: NOEL26",
    templates: {
      profunda:
        "Este año ha estado lleno de aprendizajes, silencios que nos enseñaron y momentos que guardo con todo mi afecto. Quería detenerme un instante para agradecerte lo que has significado y desearte una Navidad serena y luminosa.",
      gratitud:
        "A veces el día a día nos lleva rápido y dejamos para después lo que más importa. Hoy quería escribirte con calma para recordarte cuánto valoro nuestra historia y lo que compartimos."
    },
    demo: {
      to: "Reclutador / Visitante",
      from: "Vania DB",
      code: "NOEL26",
      msg: "¡Hola! 🎄 Esta es una carta de demostración para que pruebes la apertura automática del moño, la escritura progresiva, el sello SHA-256 y la vista previa de PDF navideño.\n\n¡Felices fiestas! ✨🎅"
    }
  },
  fr: {
    langLabel: "Traduction :",
    musicOn: "🔊 Musique ON",
    musicOff: "🔇 Musique OFF",
    title: "Lettre de Noël",
    subtitle: "Rédigez des lettres profondes avec emojis, code secret et animations 3D automatiques.",
    labelTo: "Pour",
    labelFrom: "De la part de",
    labelCode: "Code secret",
    labelInspiration: "Inspiration initiale",
    optScratch: "Écrire depuis zéro",
    optDeep: "Lettre profonde de bilan",
    optGratitude: "Lettre de gratitude sincère",
    labelMessage: "Message",
    shortcut: "Raccourci : Ctrl/Cmd + Entrée",
    clearDraft: "Effacer le brouillon",
    btnGenerate: "Générer le lien magique",
    btnDemo: "🎯 Tester la démo",
    shareHeading: "Lien généré · Sceau",
    btnCopy: "Copier",
    copied: "Copié !",
    btnSend: "Envoyer le lien",
    lockedTitle: "Lettre Scellée",
    lockedSubtitle: "Saisissez le code secret pour ouvrir le ruban automatiquement.",
    btnUnlock: "Valider le code",
    wrongCode: "Code incorrect. Veuillez réessayer.",
    openingTitle: "Ouverture du cadeau...",
    openingSubtitle: "Le ruban 3D se défait automatiquement ✨",
    salutationPrefix: "Pour",
    closingText: "Avec affection,",
    sealLabel: "Sceau d'authenticité :",
    saveWarning: "N'oubliez pas d'enregistrer cette lettre, elle sera ensuite effacée.",
    btnPreviewPdf: "👁️ Aperçu PDF",
    btnPrintPdf: "📄 Enregistrer en PDF / Imprimer",
    pdfModalTitle: "Aperçu festif du PDF",
    createAnother: "Créer une autre lettre",
    createdBy: "Créé par",
    placeholderTo: "Ex. Sophie",
    placeholderFrom: "Ex. Vania",
    placeholderCode: "Ex. ETOILE26",
    placeholderMsg: "Écrivez ici votre lettre de Noël (jusqu'à 6 000 caractères). Raccourci : Ctrl/Cmd + Entrée...",
    demoHint: "Mode démo recruteur · Code secret : NOEL26",
    templates: {
      profunda:
        "Cette année a été riche en apprentissages, en instants calmes qui nous ont fait grandir et en souvenirs que je garde précieusement. Je voulais prendre un moment pour te remercier et te souhaiter un Noël lumineux et apaisé.",
      gratitud:
        "Le quotidien va parfois si vite que l'on remet à plus tard l'essentiel. Aujourd'hui, j'avais envie de t'écrire calmement pour te rappeler combien notre lien compte pour moi."
    },
    demo: {
      to: "Recruteur / Visiteur",
      from: "Vania DB",
      code: "NOEL26",
      msg: "Bonjour ! 🎄 Voici une lettre de démonstration pour tester l'ouverture automatique du ruban, l'écriture progressive, le sceau SHA-256 et l'aperçu PDF de Noël.\n\nJoyeuses fêtes ! ✨🎅"
    }
  },
  en: {
    langLabel: "Traduction:",
    musicOn: "🔊 Music ON",
    musicOff: "🔇 Music OFF",
    title: "Christmas Letter",
    subtitle: "Write heartfelt letters with emojis, a secret code, and automatic 3D animations.",
    labelTo: "To",
    labelFrom: "From",
    labelCode: "Secret code",
    labelInspiration: "Initial inspiration",
    optScratch: "Start from scratch",
    optDeep: "Deep year-in-review letter",
    optGratitude: "Sincere gratitude letter",
    labelMessage: "Message",
    shortcut: "Shortcut: Ctrl/Cmd + Enter",
    clearDraft: "Clear draft",
    btnGenerate: "Generate magic link",
    btnDemo: "🎯 Try demo letter",
    shareHeading: "Link generated · Seal",
    btnCopy: "Copy",
    copied: "Copied!",
    btnSend: "Send link",
    lockedTitle: "Sealed Letter",
    lockedSubtitle: "Enter the secret code to automatically untie the bow.",
    btnUnlock: "Unlock letter",
    wrongCode: "Incorrect code. Please try again.",
    openingTitle: "Opening your gift...",
    openingSubtitle: "The 3D bow is untying automatically ✨",
    salutationPrefix: "To",
    closingText: "With love,",
    sealLabel: "Authenticity seal:",
    saveWarning: "Don't forget to save this letter, it will be gone afterwards.",
    btnPreviewPdf: "👁️ PDF Preview",
    btnPrintPdf: "📄 Save as PDF / Print",
    pdfModalTitle: "Festive PDF Preview",
    createAnother: "Create another letter",
    createdBy: "Created by",
    placeholderTo: "e.g. Sophia",
    placeholderFrom: "e.g. Vania",
    placeholderCode: "e.g. STAR26",
    placeholderMsg: "Write your Christmas letter here (up to 6,000 characters). Shortcut: Ctrl/Cmd + Enter...",
    demoHint: "Recruiter demo mode · Secret code: NOEL26",
    templates: {
      profunda:
        "This year has been full of lessons, quiet moments that taught us, and memories I hold close. I wanted to pause for a moment to thank you for everything you mean to me and wish you a peaceful, glowing Christmas.",
      gratitud:
        "Sometimes daily life moves so fast that we postpone what matters most. Today I wanted to write calmly to remind you how much I value our story and everything we share."
    },
    demo: {
      to: "Recruiter / Visitor",
      from: "Vania DB",
      code: "NOEL26",
      msg: "Hello! 🎄 This is a demo letter so you can test the automatic bow reveal, progressive typing, SHA-256 seal, and festive PDF preview.\n\nHappy Holidays! ✨🎅"
    }
  }
};

let currentLang = "es";
let musicPlaying = false;

function applyLanguage(lang) {
  if (!VALID_LANGS.includes(lang)) lang = "es";
  currentLang = lang;
  document.documentElement.lang = lang;

  const t = I18N[lang];
  const langLabel = document.getElementById("lang-label-text");
  if (langLabel) langLabel.textContent = t.langLabel;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && t[key]) {
      el.textContent = t[key];
    }
  });

  const musicBtn = document.getElementById("music-btn");
  if (musicBtn) musicBtn.textContent = musicPlaying ? t.musicOn : t.musicOff;

  const recipient = document.getElementById("recipient");
  const sender = document.getElementById("sender");
  const code = document.getElementById("secret-code");
  const msg = document.getElementById("message");
  const codeInput = document.getElementById("code-input");
  if (recipient) recipient.placeholder = t.placeholderTo;
  if (sender) sender.placeholder = t.placeholderFrom;
  if (code) code.placeholder = t.placeholderCode;
  if (msg) msg.placeholder = t.placeholderMsg;
  if (codeInput) codeInput.placeholder = t.labelCode;
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.dataset.lang || "es");
  });
});

/* =========================================================
   1. ESCENA 3D CON SPRITES NAVIDEÑOS LOCALES + NIEVE
   ========================================================= */
function initAutoScene3D() {
  const canvas = document.getElementById("scene-3d");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0.4, 8.5);

  scene.add(new THREE.AmbientLight(0xfff1d6, 1.25));
  const warmLight = new THREE.DirectionalLight(0xffe699, 2.0);
  warmLight.position.set(4, 6, 5);
  scene.add(warmLight);

  // Decoración navideña flotante usando tus imágenes locales
  const loader = new THREE.TextureLoader();
  const spriteFiles = [
    "assets/3d/cookie-3d.png",
    "assets/3d/boot-3d.png",
    "assets/3d/hat-3d.png",
    "assets/3d/reindeer-3d.png",
    "assets/3d/ornament-3d.png"
  ];

  const floatingDecor = [];
  for (let i = 0; i < 10; i++) {
    const file = spriteFiles[i % spriteFiles.length];
    const side = i % 2 === 0 ? -1 : 1;
    const baseX = side * (3.6 + (i % 3) * 0.9);
    const baseY = -2.6 + ((i * 1.15) % 5.4);
    const baseZ = -1.5 - (i % 3) * 0.8;

    const group = new THREE.Group();
    group.position.set(baseX, baseY, baseZ);

    const fallbackMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 16, 16),
      new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xf4c430 : 0xffffff,
        metalness: 0.45,
        roughness: 0.25
      })
    );
    group.add(fallbackMesh);

    loader.load(
      file,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
        const sprite = new THREE.Sprite(mat);
        sprite.scale.set(1.25, 1.25, 1);
        group.remove(fallbackMesh);
        group.add(sprite);
      },
      undefined,
      () => {
        // Mantiene fallbackMesh si falta la imagen
      }
    );

    scene.add(group);
    floatingDecor.push({
      group,
      baseX,
      baseY,
      speed: 0.6 + (i % 4) * 0.2,
      phase: i * 1.1
    });
  }

  // Nieve 3D continua
  const count = 420;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = Math.random() * 14 - 5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const snowPoints = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.095, transparent: true, opacity: 0.9 })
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

    floatingDecor.forEach((item) => {
      item.group.position.y = item.baseY + Math.sin(t * item.speed + item.phase) * 0.45;
      item.group.position.x = item.baseX + Math.cos(t * 0.4 + item.phase) * 0.2;
      item.group.rotation.z = Math.sin(t * 0.5 + item.phase) * 0.14;
    });

    const arr = snowGeo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] -= 0.024;
      arr[i * 3] += Math.sin(t + i) * 0.005;
      if (arr[i * 3 + 1] < -6) arr[i * 3 + 1] = 7.5;
    }
    snowGeo.attributes.position.needsUpdate = true;

    camera.position.x += (pointerX * 0.65 - camera.position.x) * 0.05;
    camera.position.y += (0.4 - pointerY * 0.35 - camera.position.y) * 0.05;
    camera.lookAt(0, 0.1, 0);

    renderer.render(scene, camera);
  }
  animate();
}

initAutoScene3D();

/* =========================================================
   2. MÚSICA NAVIDEÑA DE FONDO
   ========================================================= */
const musicController = (() => {
  const btn = document.getElementById("music-btn");
  let audioCtx = null;
  let timer = null;
  let localAudio = null;
  let hasLocalAudio = false;

  const probe = new Audio("assets/audio/villancico.mp3");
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
    if (!audioCtx || !musicPlaying) return;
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
      if (!musicPlaying) return;
      const n = notes[idx % notes.length];
      playNote(n.f, n.d);
      idx++;
      timer = setTimeout(step, n.d * 1000);
    };
    step();
  }

  async function start() {
    if (musicPlaying) return;
    musicPlaying = true;
    if (btn) {
      btn.textContent = I18N[currentLang].musicOn;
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
    musicPlaying = false;
    clearTimeout(timer);
    timer = null;
    if (localAudio) localAudio.pause();
    if (btn) {
      btn.textContent = I18N[currentLang].musicOff;
      btn.setAttribute("aria-pressed", "false");
    }
  }

  if (btn) {
    btn.addEventListener("click", () => (musicPlaying ? stop() : start()));
  }

  return { start, stop };
})();

/* =========================================================
   3. PROGRESO DE LECTURA + VALIDACIÓN + SELLO SHA-256
   ========================================================= */
(() => {
  const progressBar = document.getElementById("reading-progress");
  if (!progressBar) return;
  window.addEventListener("scroll", () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct}%`;
  }, { passive: true });
})();

function isValidPayload(data) {
  if (!data || typeof data !== "object") return false;
  if (typeof data.to !== "string" || typeof data.from !== "string") return false;
  if (typeof data.code !== "string" || typeof data.msg !== "string") return false;
  if (!data.to.trim() || !data.from.trim() || !data.code.trim() || !data.msg.trim()) return false;
  if (data.to.length > MAX_NAME || data.from.length > MAX_NAME) return false;
  if (data.code.length > MAX_CODE || data.msg.length > MAX_MSG) return false;
  if (data.lang !== undefined && !VALID_LANGS.includes(data.lang)) return false;
  return true;
}

async function generateCardSeal(payload) {
  const raw = `${payload.to}|${payload.from}|${payload.code}|${payload.msg}`;
  const data = new TextEncoder().encode(raw);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 12)
    .toUpperCase();
}

function encodePayload(obj) {
  if (!isValidPayload(obj)) throw new Error("Invalid payload");
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodePayload(token) {
  if (typeof token !== "string" || token.length === 0 || token.length > 20000) {
    throw new Error("Invalid token");
  }
  let base64 = token.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) base64 += "=";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const parsed = JSON.parse(new TextDecoder().decode(bytes));
  if (!isValidPayload(parsed)) throw new Error("Invalid content");
  return parsed;
}

function dropAutoParticles(symbols, total = 32) {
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

function typeMessage(element, text, speed = 15) {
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

/* =========================================================
   4. LÓGICA PRINCIPAL (CREADOR vs VISOR + UNDO/REDO + DEMO)
   ========================================================= */
const params = new URLSearchParams(window.location.search);
const encodedData = params.get("d");
const isDemo = params.get("demo") === "1";

const creatorView = document.getElementById("creator-view");
const viewerView = document.getElementById("viewer-view");

applyLanguage("es");
dropAutoParticles(["❄️", "✨", "🎄"], 20);

if (!encodedData && !isDemo) {
  creatorView.classList.remove("hidden");

  const recipientInput = document.getElementById("recipient");
  const senderInput = document.getElementById("sender");
  const codeInput = document.getElementById("secret-code");
  const templateSelect = document.getElementById("template-select");
  const textarea = document.getElementById("message");
  const counterEl = document.getElementById("char-counter");
  const clearDraftBtn = document.getElementById("clear-draft-btn");
  const undoBtn = document.getElementById("undo-btn");
  const redoBtn = document.getElementById("redo-btn");
  const demoBtn = document.getElementById("demo-btn");

  // Pila Undo/Redo (Ctrl+Z / Ctrl+Y)
  let undoStack = [""];
  let redoStack = [];

  const syncHistoryButtons = () => {
    undoBtn.disabled = undoStack.length <= 1;
    redoBtn.disabled = redoStack.length === 0;
  };

  const pushSnapshot = (val) => {
    if (undoStack[undoStack.length - 1] !== val) {
      undoStack.push(val);
      if (undoStack.length > 50) undoStack.shift();
      redoStack = [];
      syncHistoryButtons();
    }
  };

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
      undoStack = [textarea.value];
    }
  } catch {}

  updateCounter();
  syncHistoryButtons();

  const applyUndo = () => {
    if (undoStack.length <= 1) return;
    const current = undoStack.pop();
    redoStack.push(current);
    textarea.value = undoStack[undoStack.length - 1] ?? "";
    updateCounter();
    persistDraft();
    syncHistoryButtons();
  };

  const applyRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack.pop();
    undoStack.push(next);
    textarea.value = next;
    updateCounter();
    persistDraft();
    syncHistoryButtons();
  };

  undoBtn.addEventListener("click", applyUndo);
  redoBtn.addEventListener("click", applyRedo);

  textarea.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !e.shiftKey) {
      e.preventDefault();
      applyUndo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === "y" || (e.shiftKey && e.key.toLowerCase() === "z"))) {
      e.preventDefault();
      applyRedo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  [recipientInput, senderInput, codeInput].forEach((el) => {
    el.addEventListener("input", persistDraft);
  });

  textarea.addEventListener("input", () => {
    pushSnapshot(textarea.value);
    updateCounter();
    persistDraft();
  });

  // Al elegir "Escribir desde cero", limpia el campo y guarda el estado previo en undoStack
  templateSelect.addEventListener("change", () => {
    const val = templateSelect.value;
    pushSnapshot(textarea.value);
    if (!val) {
      textarea.value = "";
    } else {
      const chosen = I18N[currentLang].templates[val];
      if (chosen) textarea.value = chosen;
    }
    pushSnapshot(textarea.value);
    updateCounter();
    persistDraft();
  });

  clearDraftBtn.addEventListener("click", () => {
    pushSnapshot(textarea.value);
    recipientInput.value = "";
    senderInput.value = "";
    codeInput.value = "";
    textarea.value = "";
    templateSelect.value = "";
    pushSnapshot("");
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
        pushSnapshot(textarea.value);
        updateCounter();
        persistDraft();
      }
    });
  });

  demoBtn.addEventListener("click", () => {
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    window.location.href = `${baseUrl}?demo=1&lang=${currentLang}`;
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

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    creatorError.classList.add("hidden");
    shareFeedbackEl.classList.add("hidden");

    const payload = {
      to: recipientInput.value.trim(),
      from: senderInput.value.trim(),
      code: codeInput.value.trim().toUpperCase(),
      msg: textarea.value.trim(),
      lang: currentLang
    };

    try {
      const token = encodePayload(payload);
      const seal = await generateCardSeal(payload);
      const fullUrl = `${window.location.origin}${window.location.pathname}?d=${token}`;
      cardSealEl.textContent = seal;
      shareLink.value = fullUrl;
      shareBox.classList.remove("hidden");

      if (fullUrl.length > 2500) {
        urlWarningEl.textContent = `${fullUrl.length} chars — URL long.`;
        urlWarningEl.classList.remove("hidden");
      } else {
        urlWarningEl.textContent = "";
        urlWarningEl.classList.add("hidden");
      }

      try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
    } catch {
      creatorError.textContent = "Error: max 6000 chars.";
      creatorError.classList.remove("hidden");
    }
  });

  copyBtn.addEventListener("click", () => {
    if (!shareLink.value) return;
    navigator.clipboard.writeText(shareLink.value);
    copyBtn.textContent = I18N[currentLang].copied;
    setTimeout(() => (copyBtn.textContent = I18N[currentLang].btnCopy), 1800);
  });

  sendBtn.addEventListener("click", async () => {
    const url = shareLink.value;
    if (!url) return;
    if (navigator.share) {
      try {
        await navigator.share({ title: I18N[currentLang].title, url });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    const subj = encodeURIComponent(I18N[currentLang].title);
    const body = encodeURIComponent(url);
    window.location.href = `mailto:?subject=${subj}&body=${body}`;
  });
} else {
  viewerView.classList.remove("hidden");

  let letterData = null;
  const demoHintEl = document.getElementById("demo-hint");

  if (isDemo) {
    const demoLang = params.get("lang");
    if (demoLang && VALID_LANGS.includes(demoLang)) applyLanguage(demoLang);
    letterData = { ...I18N[currentLang].demo, lang: currentLang };
    demoHintEl.textContent = I18N[currentLang].demoHint;
    demoHintEl.classList.remove("hidden");
  } else {
    try {
      letterData = decodePayload(encodedData);
      if (letterData.lang) applyLanguage(letterData.lang);
    } catch {
      const err = document.getElementById("error-msg");
      err.classList.remove("hidden");
    }
  }

  const lockScreen = document.getElementById("lock-screen");
  const autoBowStage = document.getElementById("auto-bow-stage");
  const autoGiftBox = document.getElementById("auto-gift-box");
  const letterContent = document.getElementById("letter-content");
  const unlockForm = document.getElementById("unlock-form");
  const unlockCodeInput = document.getElementById("code-input");
  const errorMsg = document.getElementById("error-msg");
  const printPdfBtn = document.getElementById("print-pdf-btn");
  const previewPdfBtn = document.getElementById("preview-pdf-btn");
  const pdfModal = document.getElementById("pdf-preview-modal");
  const closePreviewBtn = document.getElementById("close-preview-btn");
  const confirmPrintBtn = document.getElementById("confirm-print-btn");

  unlockForm.addEventListener("submit", (e) => {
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

  if (previewPdfBtn && pdfModal) {
    previewPdfBtn.addEventListener("click", () => {
      if (!letterData) return;
      document.getElementById("preview-recipient").textContent = letterData.to;
      document.getElementById("preview-message").textContent = letterData.msg;
      document.getElementById("preview-sender").textContent = letterData.from;
      pdfModal.classList.remove("hidden");
    });
  }

  if (closePreviewBtn && pdfModal) {
    closePreviewBtn.addEventListener("click", () => pdfModal.classList.add("hidden"));
  }

  if (printPdfBtn) printPdfBtn.addEventListener("click", () => window.print());
  if (confirmPrintBtn) {
    confirmPrintBtn.addEventListener("click", () => {
      pdfModal.classList.add("hidden");
      window.print();
    });
  }
}
