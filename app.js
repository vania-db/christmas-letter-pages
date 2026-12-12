import * as THREE from "three";

/* =========================================================
   1. ESCENA 3D AUTOMÁTICA CON THREE.JS (SIN NECESIDAD DE CLICS)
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

  const holoLight = new THREE.DirectionalLight(0x5ce1e6, 1.4);
  holoLight.position.set(-5, -2, 4);
  scene.add(holoLight);

  // Anillo futurista flotante detrás de la carta
  const holoRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.6, 0.03, 16, 100),
    new THREE.MeshStandardMaterial({
      color: 0x5ce1e6,
      emissive: 0x1b6ca8,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.8
    })
  );
  holoRing.position.set(0, 0.2, -2.5);
  scene.add(holoRing);

  // Esferas navideñas / estrellas 3D orbitando automáticamente
  const ornaments = [];
  const ornamentColors = [0xd62828, 0xf4c430, 0x2a9d8f, 0x5ce1e6];
  for (let i = 0; i < 8; i++) {
    const mesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22, 0),
      new THREE.MeshStandardMaterial({
        color: ornamentColors[i % ornamentColors.length],
        roughness: 0.3,
        metalness: 0.5
      })
    );
    scene.add(mesh);
    ornaments.push({ mesh, angle: (i / 8) * Math.PI * 2, radius: 3.4 + (i % 2) * 0.7 });
  }

  // Nieve 3D continua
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

    // Rotación y movimiento 3D automáticos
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
  }
  animate();
}

initAutoScene3D();

/* =========================================================
   2. CODIFICACIÓN DE CARTA EN URL + APERTURA AUTOMÁTICA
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

// Lluvia suave automática inicial sin pulsar botones
dropAutoParticles(["❄️", "✨", "🎄"], 22);

const params = new URLSearchParams(window.location.search);
const encodedData = params.get("d");

const creatorView = document.getElementById("creator-view");
const viewerView = document.getElementById("viewer-view");

if (!encodedData) {
  creatorView.classList.remove("hidden");

  const textarea = document.getElementById("message");
  document.querySelectorAll(".emoji-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const emoji = btn.dataset.emoji;
      const start = textarea.selectionStart ?? textarea.value.length;
      const end = textarea.selectionEnd ?? textarea.value.length;
      textarea.value = textarea.value.slice(0, start) + emoji + textarea.value.slice(end);
      textarea.focus();
      const pos = start + emoji.length;
      textarea.setSelectionRange(pos, pos);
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
      msg: textarea.value.trim()
    };

    const token = encodePayload(payload);
    shareLink.value = `${window.location.origin}${window.location.pathname}?d=${token}`;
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
    err.textContent = "El enlace de la carta no es válido.";
    err.classList.remove("hidden");
  }

  const lockScreen = document.getElementById("lock-screen");
  const autoBowStage = document.getElementById("auto-bow-stage");
  const autoGiftBox = document.getElementById("auto-gift-box");
  const letterContent = document.getElementById("letter-content");
  const unlockForm = document.getElementById("unlock-form");
  const codeInput = document.getElementById("code-input");
  const errorMsg = document.getElementById("error-msg");

  unlockForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!letterData) return;

    if (codeInput.value.trim().toUpperCase() === letterData.code) {
      errorMsg.classList.add("hidden");
      lockScreen.classList.add("hidden");
      autoBowStage.classList.remove("hidden");

      // Abre el moño y la caja automáticamente tras una breve pausa
      setTimeout(() => {
        autoGiftBox.classList.add("open");
        dropAutoParticles(["🎀", "✨", "🎁"], 25);
      }, 450);

      setTimeout(() => {
        document.getElementById("view-recipient").textContent = letterData.to;
        document.getElementById("view-message").textContent = letterData.msg;
        document.getElementById("view-sender").textContent = letterData.from;

        autoBowStage.classList.add("hidden");
        letterContent.classList.remove("hidden");
        dropAutoParticles(["🎉", "❄️", "❤️", "✨", "🎅"], 45);
      }, 1350);
    } else {
      errorMsg.classList.remove("hidden");
    }
  });
}