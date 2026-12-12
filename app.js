import * as THREE from "three";

/* =========================================================
   1. ESCENA 3D CON THREE.JS: SANTA CLAUS 3D, ÁRBOL Y NIEVE
   ========================================================= */
function initChristmas3D() {
  const canvas = document.getElementById("scene-3d");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 1.2, 8.5);

  // Luces cálidas y frías invernales
  const ambientLight = new THREE.AmbientLight(0xdbeafe, 1.1);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffe599, 2.2);
  keyLight.position.set(4, 7, 6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.1);
  rimLight.position.set(-5, 3, -4);
  scene.add(rimLight);

  // --- SANTA CLAUS 3D ESTILIZADO ---
  const santa = new THREE.Group();

  const redMat = new THREE.MeshStandardMaterial({ color: 0xd61f26, roughness: 0.55 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf6c7a8, roughness: 0.65 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf4c430, metalness: 0.5, roughness: 0.3 });
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });

  // Abrigo / cuerpo
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.85, 1.6, 24), redMat);
  body.position.y = -0.3;
  santa.add(body);

  // Cinturón dorado
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.68, 0.2, 24), blackMat);
  belt.position.y = -0.25;
  santa.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.12), goldMat);
  buckle.position.set(0, -0.25, 0.65);
  santa.add(buckle);

  // Cabeza
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 24, 24), skinMat);
  head.position.y = 0.85;
  santa.add(head);

  // Barba blanca
  const beard = new THREE.Mesh(new THREE.ConeGeometry(0.44, 0.65, 20), whiteMat);
  beard.rotation.x = Math.PI;
  beard.position.set(0, 0.58, 0.14);
  santa.add(beard);

  // Nariz y ojos
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), new THREE.MeshStandardMaterial({ color: 0xe11d48 }));
  nose.position.set(0, 0.86, 0.45);
  santa.add(nose);

  const eyeGeo = new THREE.SphereGeometry(0.055, 12, 12);
  const leftEye = new THREE.Mesh(eyeGeo, blackMat);
  leftEye.position.set(-0.16, 0.96, 0.41);
  const rightEye = new THREE.Mesh(eyeGeo, blackMat);
  rightEye.position.set(0.16, 0.96, 0.41);
  santa.add(leftEye, rightEye);

  // Gorro navideño
  const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.95, 24), redMat);
  hatCone.position.set(0, 1.55, -0.05);
  hatCone.rotation.z = -0.18;
  santa.add(hatCone);

  const hatTrim = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.11, 14, 28), whiteMat);
  hatTrim.rotation.x = Math.PI / 2;
  hatTrim.position.set(0, 1.18, 0.02);
  santa.add(hatTrim);

  const pomPom = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), whiteMat);
  pomPom.position.set(0.12, 2.02, -0.08);
  santa.add(pomPom);

  // Brazos
  const armGeo = new THREE.CapsuleGeometry(0.14, 0.55, 8, 14);
  const leftArm = new THREE.Mesh(armGeo, redMat);
  leftArm.position.set(-0.72, -0.1, 0);
  leftArm.rotation.z = 0.55;
  const rightArm = new THREE.Mesh(armGeo, redMat);
  rightArm.position.set(0.72, -0.1, 0);
  rightArm.rotation.z = -0.55;
  santa.add(leftArm, rightArm);

  santa.position.set(-2.9, 0.2, 0.5);
  scene.add(santa);

  // --- ÁRBOL DE NAVIDAD 3D CON ESTRELLA DORADA ---
  const tree = new THREE.Group();
  const greenMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.7 });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.7, 16), trunkMat);
  trunk.position.y = -1.1;
  tree.add(trunk);

  const tiers = [
    { r: 1.15, h: 1.2, y: -0.35 },
    { r: 0.88, h: 1.05, y: 0.35 },
    { r: 0.6, h: 0.9, y: 0.95 }
  ];
  tiers.forEach((t) => {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 24), greenMat);
    cone.position.y = t.y;
    tree.add(cone);
  });

  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), goldMat);
  star.position.y = 1.58;
  tree.add(star);

  tree.position.set(3.0, 0.1, -0.4);
  scene.add(tree);

  // --- NIEVE 3D EN PARTÍCULAS ---
  const snowCount = 450;
  const snowPositions = new Float32Array(snowCount * 3);
  for (let i = 0; i < snowCount; i++) {
    snowPositions[i * 3] = (Math.random() - 0.5) * 18;
    snowPositions[i * 3 + 1] = Math.random() * 14 - 4;
    snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 12;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPositions, 3));
  const snowMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.09, transparent: true, opacity: 0.85 });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  scene.add(snowPoints);

  // Alternar vista de enfoque 3D (Santa vs Panorama)
  let focusSanta = false;
  const toggle3dBtn = document.getElementById("toggle-3d-btn");
  toggle3dBtn.addEventListener("click", () => {
    focusSanta = !focusSanta;
    toggle3dBtn.textContent = focusSanta ? "🎄 Ver Panorama 3D" : "🎅 Ver Santa 3D";
  });

  // Parallax suave con el ratón
  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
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

    santa.position.y = 0.2 + Math.sin(t * 1.6) * 0.18;
    santa.rotation.y = Math.sin(t * 0.9) * 0.35 + mouseX * 0.25;
    rightArm.rotation.z = -0.55 + Math.sin(t * 4) * 0.22; // Saludo festivo

    tree.rotation.y = t * 0.35;
    star.rotation.y = -t * 1.4;

    const pos = snowGeo.attributes.position.array;
    for (let i = 0; i < snowCount; i++) {
      pos[i * 3 + 1] -= 0.025;
      pos[i * 3] += Math.sin(t + i) * 0.005;
      if (pos[i * 3 + 1] < -5) {
        pos[i * 3 + 1] = 7;
      }
    }
    snowGeo.attributes.position.needsUpdate = true;

    const targetCamX = focusSanta ? santa.position.x : mouseX * 0.8;
    const targetCamY = focusSanta ? santa.position.y + 0.5 : 1.2 - mouseY * 0.5;
    const targetCamZ = focusSanta ? 4.8 : 8.5;

    camera.position.x += (targetCamX - camera.position.x) * 0.05;
    camera.position.y += (targetCamY - camera.position.y) * 0.05;
    camera.position.z += (targetCamZ - camera.position.z) * 0.05;
    camera.lookAt(focusSanta ? santa.position.x : 0, focusSanta ? santa.position.y + 0.4 : 0.3, 0);

    renderer.render(scene, camera);
  }

  animate();
}

initChristmas3D();

/* =========================================================
   2. CODIFICACIÓN DE CARTA EN URL + FLUJO INTERACTIVO
   ========================================================= */
function encodePayload(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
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
  return JSON.parse(new TextDecoder().decode(bytes));
}

function spawnParticles(items, count = 55) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "fx-particle";
    el.textContent = items[Math.floor(Math.random() * items.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = (Math.random() * 14 + 14) + "px";
    const duration = Math.random() * 2.2 + 2.2;
    el.style.animationDuration = duration + "s";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000);
  }
}

const params = new URLSearchParams(window.location.search);
const encodedData = params.get("d");

const creatorView = document.getElementById("creator-view");
const viewerView = document.getElementById("viewer-view");

if (!encodedData) {
  creatorView.classList.remove("hidden");

  // Insertar emojis en el textarea respetando la posición del cursor
  const messageTextarea = document.getElementById("message");
  document.querySelectorAll(".emoji-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const emoji = btn.dataset.emoji;
      const start = messageTextarea.selectionStart ?? messageTextarea.value.length;
      const end = messageTextarea.selectionEnd ?? messageTextarea.value.length;
      const text = messageTextarea.value;
      messageTextarea.value = text.slice(0, start) + emoji + text.slice(end);
      messageTextarea.focus();
      const newPos = start + emoji.length;
      messageTextarea.setSelectionRange(newPos, newPos);
    });
  });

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
      msg: messageTextarea.value.trim()
    };

    const token = encodePayload(payload);
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    shareLink.value = `${baseUrl}?d=${token}`;
    shareBox.classList.remove("hidden");
  });

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(shareLink.value);
    copyBtn.textContent = "¡Copiado!";
    setTimeout(() => (copyBtn.textContent = "Copiar"), 1800);
  });
} else {
  viewerView.classList.remove("hidden");

  let letterData = null;
  try {
    letterData = decodePayload(encodedData);
  } catch {
    const err = document.getElementById("error-msg");
    err.textContent = "El enlace no contiene una carta válida.";
    err.classList.remove("hidden");
  }

  const lockScreen = document.getElementById("lock-screen");
  const giftBoxStage = document.getElementById("gift-box-stage");
  const letterContent = document.getElementById("letter-content");
  const unlockForm = document.getElementById("unlock-form

    /* =========================================================
   MÚSICA NAVIDEÑA (MP3 LOCAL OPCIONAL + WEBAUDIO FALLBACK)
   ========================================================= */
function initChristmasMusic() {
  const toggleBtn = document.getElementById("music-toggle-btn");
  if (!toggleBtn) return;

  let isPlaying = false;
  let audioCtx = null;
  let loopTimer = null;
  let htmlAudio = null;
  let useHtmlAudio = false;

  // Intenta cargar un MP3 local en español si el usuario lo añade a /audio/villancico-es.mp3
  const testAudio = new Audio("audio/villancico-es.mp3");
  testAudio.loop = true;
  testAudio.volume = 0.35;
  testAudio.addEventListener("canplaythrough", () => {
    useHtmlAudio = true;
    htmlAudio = testAudio;
  }, { once: true });

  // Melodía navideña suave (frecuencias en Hz + duración en segundos)
  const melody = [
    { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.7 }, // Mi - Mi - Mi
    { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.7 }, // Mi - Mi - Mi
    { f: 659.25, d: 0.35 }, { f: 783.99, d: 0.35 }, { f: 523.25, d: 0.45 }, { f: 587.33, d: 0.25 }, { f: 659.25, d: 0.8 },
    { f: 698.46, d: 0.35 }, { f: 698.46, d: 0.35 }, { f: 698.46, d: 0.45 }, { f: 698.46, d: 0.25 },
    { f: 698.46, d: 0.35 }, { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.35 }, { f: 659.25, d: 0.35 },
    { f: 783.99, d: 0.35 }, { f: 783.99, d: 0.35 }, { f: 698.46, d: 0.35 }, { f: 587.33, d: 0.35 }, { f: 523.25, d: 0.9 }
  ];

  function playBellNote(freq, duration) {
    if (!audioCtx || !isPlaying) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function startSynthLoop() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    let index = 0;
    function step() {
      if (!isPlaying) return;
      const note = melody[index % melody.length];
      playBellNote(note.f, note.d);
      index++;
      loopTimer = setTimeout(step, note.d * 1000);
    }
    step();
  }

  function stopSynthLoop() {
    clearTimeout(loopTimer);
    loopTimer = null;
  }

  async function startMusic() {
    isPlaying = true;
    toggleBtn.textContent = "🔊 Música ON";
    toggleBtn.setAttribute("aria-pressed", "true");

    if (useHtmlAudio && htmlAudio) {
      try {
        await htmlAudio.play();
        return;
      } catch {
        // Si falla el MP3, cae a la melodía sintetizada
      }
    }
    startSynthLoop();
  }

  function stopMusic() {
    isPlaying = false;
    toggleBtn.textContent = "🔇 Música OFF";
    toggleBtn.setAttribute("aria-pressed", "false");
    stopSynthLoop();
    if (htmlAudio) {
      htmlAudio.pause();
    }
  }

  toggleBtn.addEventListener("click", () => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  });

  // Activa suavemente la música al abrir el moño si aún está apagada
  const openBowBtn = document.getElementById("open-bow-btn");
  if (openBowBtn) {
    openBowBtn.addEventListener("click", () => {
      if (!isPlaying) {
        startMusic();
      }
    }, { once: true });
  }
}

initChristmasMusic();