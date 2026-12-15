// Couche 3D des reels CRTV (série « personnages ») : ville de nuit + 2 personnages low poly
// qui parlent à tour de rôle, bouche calée sur la voix (window.AMP, 30 valeurs/s).
// La page charge : vendor/three.module.min.js (module), puis ce fichier, puis motion/amp.js
// (window.AMP = enveloppe de la voix, window.CUTS = temps des changements de plan, window.CTA = début de l'appel final).
// Rendu image par image : window.render(t) appelle d'abord base.js, puis la 3D (déterministe, pas d'horloge).
import * as THREE from "./vendor/three.module.min.js";

const W = 1080, H = 1920;
const NIGHT = "#05060d", BLUE = "#2f2bff", FUCHSIA = "#ff2f8e", APRICOT = "#ff9c55";

// ---------- Rendu ----------
const canvas = document.createElement("canvas");
canvas.id = "three";
canvas.width = W; canvas.height = H;
canvas.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:0";
(document.getElementById("stage") || document.body).prepend(canvas);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
scene.background = new THREE.Color(NIGHT);
scene.fog = new THREE.Fog(NIGHT, 14, 46);
const camera = new THREE.PerspectiveCamera(30, W / H, 0.1, 120);

// Pseudo-aléatoire déterministe
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// ---------- Ciel ----------
{
  const c = document.createElement("canvas"); c.width = 4; c.height = 256;
  const g = c.getContext("2d"), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, "#05060d"); gr.addColorStop(0.55, "#0d0c3a"); gr.addColorStop(0.8, "#2a1460"); gr.addColorStop(1, "#4a1550");
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(160, 70), new THREE.MeshBasicMaterial({ map: tex, fog: false }));
  sky.position.set(0, 14, -60); scene.add(sky);
}

// ---------- Ville : immeubles aux fenêtres allumées ----------
function windowsTexture(cols, rows) {
  const c = document.createElement("canvas"); c.width = cols * 16; c.height = rows * 22;
  const g = c.getContext("2d");
  g.fillStyle = "#0a0b26"; g.fillRect(0, 0, c.width, c.height);
  const lit = ["#ffd38a", "#ffb870", "#8f8cff", "#5a57ff", "#ff6fb0", "#ffe2b0"];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const r = rnd();
    g.fillStyle = r < 0.42 ? lit[Math.floor(rnd() * lit.length)] : (r < 0.6 ? "#1a1b4a" : "#11122f");
    g.fillRect(x * 16 + 4, y * 22 + 5, 8, 11);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter;
  return t;
}
const city = new THREE.Group(); scene.add(city);
function building(x, z, w, h, d) {
  const tex = windowsTexture(Math.max(3, Math.round(w * 3)), Math.max(4, Math.round(h * 2.4)));
  const side = new THREE.MeshStandardMaterial({ color: "#0b0c2a", roughness: 0.9 });
  const front = new THREE.MeshStandardMaterial({ map: tex, emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: 0.5, roughness: 0.8 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, side, side, front, side]);
  m.position.set(x, h / 2 - 2, z); city.add(m);
  if (rnd() < 0.35) { // enseigne néon sur le toit
    const col = rnd() < 0.5 ? FUCHSIA : BLUE;
    const n = new THREE.Mesh(new THREE.BoxGeometry(w * 0.6, 0.12, 0.12), new THREE.MeshBasicMaterial({ color: col }));
    n.position.set(x, h - 2 + 0.25, z + d / 2); city.add(n);
  }
}
for (let i = 0; i < 26; i++) building(-26 + i * 2.1 + rnd(), -30 - rnd() * 6, 1.6 + rnd() * 1.4, 8 + rnd() * 14, 2);
for (let i = 0; i < 16; i++) building(-17 + i * 2.3 + rnd(), -18 - rnd() * 3, 1.8 + rnd() * 1.2, 5 + rnd() * 9, 2);
for (let i = 0; i < 10; i++) building(-13 + i * 2.9 + rnd(), -10 - rnd() * 2, 2 + rnd(), 3 + rnd() * 5, 2);

// Lumières
scene.add(new THREE.HemisphereLight("#8f8cff", "#1a0b2a", 1.1));
const key = new THREE.DirectionalLight("#ffffff", 2.2); key.position.set(2.5, 4, 5); scene.add(key);
const rimB = new THREE.PointLight(BLUE, 30, 12); rimB.position.set(-2.6, 2.6, -0.6); scene.add(rimB);
const rimF = new THREE.PointLight(FUCHSIA, 26, 12); rimF.position.set(2.6, 2.2, -0.4); scene.add(rimF);

// ---------- Personnages ----------
const flat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.75, ...extra });
const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);

function makeHost() { // animateur : lunettes, cheveux en pics, sweat bleu électrique, casque
  const g = new THREE.Group();
  const skin = flat("#c98a63"), dark = flat("#14121f"), hood = flat(BLUE, { emissive: "#0d0b60", emissiveIntensity: 0.4 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 1.5, 7), hood); body.position.y = 0.2; g.add(body);
  const neck = box(0.42, 0.3, 0.42, skin); neck.position.y = 1.05; g.add(neck);
  const head = new THREE.Group(); head.position.y = 1.62; g.add(head);
  const skull = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 1), skin); skull.scale.set(1, 1.08, 0.95); head.add(skull);
  for (let i = 0; i < 11; i++) { // cheveux
    const sp = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5 + (i % 3) * 0.12, 4), dark);
    const a = -1.1 + i * 0.22; sp.position.set(Math.sin(a) * 0.45, 0.55 + Math.cos(a) * 0.12, -0.08 + Math.cos(a * 2) * 0.08);
    sp.rotation.z = -a * 0.6; head.add(sp);
  }
  const hairTop = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 0), dark); hairTop.scale.set(1.02, 0.55, 0.98); hairTop.position.set(0, 0.32, -0.06); head.add(hairTop);
  const eyes = [];
  for (const s of [-1, 1]) {
    const frame = box(0.42, 0.3, 0.05, dark); frame.position.set(s * 0.25, 0.08, 0.6); head.add(frame);
    const glass = box(0.34, 0.22, 0.02, flat("#2b2d5a", { emissive: "#1b1d55", emissiveIntensity: 0.6 })); glass.position.set(s * 0.25, 0.08, 0.63); head.add(glass);
    const eye = box(0.1, 0.13, 0.04, flat("#f4f4ff", { emissive: "#ffffff", emissiveIntensity: 0.3 })); eye.position.set(s * 0.25, 0.07, 0.65); head.add(eye); eyes.push(eye);
  }
  const bridge = box(0.1, 0.05, 0.05, dark); bridge.position.set(0, 0.12, 0.62); head.add(bridge);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 4), skin); nose.rotation.x = Math.PI / 2; nose.position.set(0, -0.08, 0.66); head.add(nose);
  const mouth = box(0.26, 0.2, 0.05, flat("#2a0d18")); mouth.position.set(0, -0.32, 0.6); head.add(mouth);
  // casque de streamer
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.06, 5, 12, Math.PI), dark); band.position.y = 0.05; head.add(band);
  for (const s of [-1, 1]) { const cup = box(0.18, 0.4, 0.34, flat(FUCHSIA, { emissive: FUCHSIA, emissiveIntensity: 0.35 })); cup.position.set(s * 0.68, 0.0, 0); head.add(cup); }
  return { g, head, mouth, eyes, mouthBase: 0.2 };
}

function makeCreatrice() { // créatrice : queue de cheval brune, boucles fuchsia, sweat dégradé fuchsia -> abricot
  const g = new THREE.Group();
  const skin = flat("#b07a62", { emissive: "#4a2a20", emissiveIntensity: 0.55 }), hair = flat("#2a1712"), lip = flat("#8a2440");
  const geo = new THREE.CylinderGeometry(0.9, 1.1, 1.5, 7, 3);
  const col = [], pos = geo.attributes.position, cA = new THREE.Color(APRICOT), cB = new THREE.Color(FUCHSIA), tmp = new THREE.Color();
  for (let k = 0; k < pos.count; k++) { tmp.copy(cA).lerp(cB, (pos.getY(k) + 0.75) / 1.5); col.push(tmp.r, tmp.g, tmp.b); }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const body = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.6, emissive: "#3a0820", emissiveIntensity: 0.35 }));
  body.position.y = 0.2; g.add(body);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.1, 4, 8), flat("#f2f2ff")); collar.rotation.x = Math.PI / 2; collar.position.y = 0.96; g.add(collar);
  const neck = box(0.36, 0.3, 0.36, skin); neck.position.y = 1.05; g.add(neck);
  const head = new THREE.Group(); head.position.y = 1.6; g.add(head);
  const skull = new THREE.Mesh(new THREE.IcosahedronGeometry(0.58, 1), skin); skull.scale.set(0.95, 1.1, 0.95); head.add(skull);
  const cap = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 1), hair); cap.scale.set(1.0, 0.72, 1.0); cap.position.set(0, 0.25, -0.08); head.add(cap);
  const bang = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.2, 0.25), hair); bang.position.set(0.05, 0.45, 0.42); bang.rotation.z = -0.15; head.add(bang);
  for (const s_ of [-1, 1]) { const side = box(0.18, 0.75, 0.5, hair); side.position.set(s_ * 0.55, -0.05, -0.05); head.add(side); }
  const tie = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.04, 4, 8), flat(FUCHSIA)); tie.position.set(0, 0.42, -0.6); head.add(tie);
  const tail = new THREE.Group(); tail.position.set(0, 0.42, -0.64); head.add(tail);
  const tailM = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.1, 5), hair); tailM.rotation.x = Math.PI; tailM.position.y = -0.55; tail.add(tailM);
  const eyes = [];
  for (const s_ of [-1, 1]) {
    const eye = box(0.13, 0.16, 0.04, flat("#15101c")); eye.position.set(s_ * 0.22, 0.05, 0.56); head.add(eye); eyes.push(eye);
    const shine = box(0.04, 0.04, 0.02, new THREE.MeshBasicMaterial({ color: "#ffffff" })); shine.position.set(s_ * 0.22 + 0.03, 0.09, 0.585); head.add(shine);
    const lash = box(0.2, 0.04, 0.04, hair); lash.position.set(s_ * 0.23, 0.17, 0.56); lash.rotation.z = s_ * -0.15; head.add(lash);
    const ear = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), new THREE.MeshBasicMaterial({ color: FUCHSIA })); ear.position.set(s_ * 0.6, -0.3, 0.05); head.add(ear);
  }
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.16, 4), skin); nose.rotation.x = Math.PI / 2; nose.position.set(0, -0.1, 0.6); head.add(nose);
  const mouth = box(0.16, 0.08, 0.05, lip); mouth.position.set(0, -0.29, 0.56); head.add(mouth);
  return { g, head, mouth, eyes, mouthBase: 0.12, tail };
}

const who = window.CHAR === "creatrice" ? makeCreatrice() : makeHost();
scene.add(who.g);
const chars = [who];

// Sol réfléchissant léger (toit-terrasse)
const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), new THREE.MeshStandardMaterial({ color: "#0b0b24", roughness: 0.35, metalness: 0.4 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -0.55; scene.add(floor);

// ---------- Animation ----------
const AMP = () => window.AMP || [];
const amp = (t) => { const a = AMP(); const i = Math.max(0, Math.min(a.length - 1, Math.round(t * 30))); return a.length ? a[i] : 0; };
const smooth = (x) => x * x * (3 - 2 * x);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

function speakerAt(t) { // alterne à chaque changement de plan
  const cuts = window.CUTS || [];
  let k = 0; for (const c of cuts) if (t >= c) k++;
  return { idx: 0, shot: k, since: t - (k ? cuts[k - 1] : 0) };
}

function render3d(t) {
  const { idx, shot, since } = speakerAt(t);
  const from = window.CHAR_FROM || 0;
  const cta = window.CTA || 1e9;
  chars.forEach((c, i) => {
    const on = i === idx;
    // intervalles où le personnage est visible (window.CHARON), sinon tout le reel
    const iv = (window.CHARON || [[0, 1e9]]).find(([a, b]) => t >= a - 1e-3 && t < b);
    c.g.visible = on && !!iv && t >= from;
    if (!c.g.visible) return;
    const a = clamp(amp(t) * 1.6);
    // apparition : petit rebond quand il arrive ; sortie : il descend hors champ
    const st = Math.min(t - iv[0], t - from); const pop = st < 0.35 ? 1 - Math.pow(1 - Math.max(0, st) / 0.35, 3) : 1;
    const out = smooth(clamp((t - (iv[1] - 0.25)) / 0.25));
    const sc = 0.85 + 0.15 * pop;
    c.g.scale.setScalar(sc);
    c.g.position.y = -0.6 * (1 - pop) - 3 * out;
    // bouche
    c.mouth.scale.y = (c.tail ? 0.45 : 0.3) + a * (c.tail ? 0.9 : 0.95); c.mouth.scale.x = 1 - a * 0.15;
    if (c.tail) c.tail.rotation.x = Math.sin(t * 2.4) * 0.12 + a * 0.1;
    // clignement toutes les ~3 s
    const bl = (t + i * 1.3) % 3.1; const close = bl < 0.12 ? 1 - Math.abs(bl - 0.06) / 0.06 : 0;
    c.eyes.forEach((e) => (e.scale.y = 1 - 0.85 * close));
    // tête vivante : balancement + hochement sur les syllabes
    c.head.rotation.y = Math.sin(t * 1.3 + i) * 0.16;
    c.head.rotation.z = Math.sin(t * 0.9 + i * 2) * 0.05;
    c.head.rotation.x = -0.05 + a * 0.12 + Math.sin(t * 2.1) * 0.02;
    c.g.rotation.y = Math.sin(t * 0.5 + i) * 0.12;
    if (c.bulb) c.bulb.material.color.set(Math.sin(t * 6) > 0 ? BLUE : FUCHSIA);
  });
  // caméra : personnage en bas de l'image (texte au-dessus), léger travelling ; plus bas pendant l'appel final
  const k = smooth(clamp((t - cta) / 0.5));
  const punch = since < 0.4 ? (1 - since / 0.4) * 0.8 : 0;
  const side = [0, 0.7, -0.6, 0.4, -0.3][shot % 5];
  const drift = Math.sin(t * 0.35) * 0.35 + side;
  camera.position.set(drift * (1 - 0.6 * k), 2.5 + 0.6 * k, 9.4 + Math.sin(t * 0.25) * 0.25 + 4.2 * k - punch);
  camera.lookAt(drift * 0.4 * (1 - k), 2.95 + 1.0 * k, 0);
  city.position.x = -drift * 0.8; // parallaxe
  rimB.intensity = 26 + 8 * Math.sin(t * 2);
  renderer.render(scene, camera);
}

// Brancher sur le moteur 2D (base.js) : la 3D est dessinée sous le texte.
const base2d = window.render;
window.render = (t) => { if (base2d) base2d(t); render3d(t); };
window.ready = Promise.resolve(window.ready).then(() => { render3d(0); });
document.documentElement.classList.add("with3d");
const st = document.createElement("style");
st.textContent = ".with3d #b1,.with3d #b2,.with3d #b3,.with3d #grid{display:none}.with3d #stage{background:transparent}.with3d #vignette{opacity:.55}" +
  "#shade3d{position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:0;pointer-events:none;" +
  "background:linear-gradient(180deg,rgba(5,6,13,.9) 0%,rgba(5,6,13,.72) 42%,rgba(5,6,13,.2) 56%,rgba(5,6,13,0) 62%,rgba(5,6,13,0) 85%,rgba(5,6,13,.5) 100%)}";
document.head.appendChild(st);
const shade = document.createElement("div"); shade.id = "shade3d"; canvas.after(shade);
