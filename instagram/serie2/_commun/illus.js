/* Illustrations animées (SVG) qui habillent les propos des reels de la série 2.
   Style : bonshommes schématiques et objets en aplats, charte CRTV (nuit, bleu électrique, dégradé fuchsia -> abricot).
   Chaque illustration : ILLU[nom] = { svg(o), anim(r, lt, t, o) } ; lt = temps local depuis o.s.
   Les éléments sont rendus dans une boîte 1000 x 720 (viewBox), animés image par image (pas d'horloge). */
const BL = "#2f2bff", FU = "#ff2f8e", AP = "#ff9c55", NI = "#05060d", PA = "#14163f", PA2 = "#1d2060", WH = "#ffffff";
const SKINS = ["#f0c4a2", "#c98a63", "#8d5a3e", "#e8b38e"];
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const eo = (x) => 1 - Math.pow(1 - cl(x), 3);
const eb = (x) => { x = cl(x); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const ap_ = (lt, a, d = 0.35) => eo((lt - a) / d);
const f1 = (v) => v.toFixed(1);

/* ---------- briques ---------- */
function person(n, o = {}) {
  const skin = o.skin || SKINS[0], shirt = o.shirt || BL, pants = o.pants || "#23265e", hair = o.hair || "#2a1712";
  const x = o.x || 0, y = o.y || 0, s = o.s || 1, flip = o.flip ? -1 : 1;
  let legs = "";
  if (o.pose === "sit") legs = `<path d="M-30,-105 L-30,-70 L40,-70 L40,0" stroke="${pants}" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M14,-105 L14,-64 L70,-64 L70,0" stroke="${pants}" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  else if (o.pose === "lie") legs = "";
  else legs = `<g class="${n}-lg"><rect x="-36" y="-112" width="30" height="108" rx="15" fill="${pants}"/><rect x="6" y="-112" width="30" height="108" rx="15" fill="${pants}"/><ellipse cx="-22" cy="-4" rx="24" ry="11" fill="#0d0e24"/><ellipse cx="22" cy="-4" rx="24" ry="11" fill="#0d0e24"/></g>`;
  const tool = (t) => ({
    hammer: `<rect x="-6" y="-112" width="12" height="80" rx="6" fill="#8a5a3a"/><rect x="-30" y="-46" width="60" height="26" rx="6" fill="#c9cdff"/>`,
    phone: `<rect x="-24" y="-60" width="48" height="84" rx="10" fill="${NI}" stroke="${WH}" stroke-width="5"/><circle cx="0" cy="-48" r="4" fill="${FU}"/>`,
    pan: `<rect x="-5" y="-100" width="10" height="60" rx="5" fill="#333"/><ellipse cx="0" cy="-30" rx="46" ry="14" fill="#2b2b3a" stroke="#9aa0c8" stroke-width="4"/>`,
    mic: `<rect x="-9" y="-40" width="18" height="40" rx="8" fill="#ccd"/><circle cx="0" cy="-48" r="16" fill="#444a7a"/>`,
    brush: `<rect x="-5" y="-80" width="10" height="56" rx="5" fill="${AP}"/><path d="M-9,-24 L9,-24 L4,4 L-4,4Z" fill="${FU}"/>`,
    plane: `<rect x="-40" y="-26" width="80" height="26" rx="8" fill="${AP}"/><rect x="-14" y="-42" width="28" height="18" rx="6" fill="#8a5a3a"/>`,
    pen: `<rect x="-6" y="-70" width="12" height="60" rx="5" fill="${WH}"/><path d="M-6,-12 L6,-12 L0,6Z" fill="${FU}"/>`,
  }[t] || "");
  const arm = (side, t) => {
    const sx = side * 40;
    return `<g class="${n}-a${side < 0 ? "L" : "R"}"><path d="M${sx},-196 L${sx + side * 4},-122" stroke="${shirt}" stroke-width="28" stroke-linecap="round"/>` +
      `<g transform="translate(${sx + side * 4},-112)">${tool(t)}</g><circle cx="${sx + side * 4}" cy="-112" r="15" fill="${skin}"/></g>`;
  };
  let hat = "";
  if (o.hat === "helmet") hat = `<path d="M-50,-270 A50,46 0 0 1 50,-270 Z" fill="${AP}"/><rect x="-58" y="-276" width="116" height="14" rx="7" fill="${AP}"/><rect x="-6" y="-314" width="12" height="40" rx="6" fill="#ffc48f"/>`;
  if (o.hat === "chef") hat = `<rect x="-34" y="-318" width="68" height="40" rx="8" fill="${WH}"/><circle cx="-24" cy="-322" r="22" fill="${WH}"/><circle cx="0" cy="-332" r="26" fill="${WH}"/><circle cx="24" cy="-322" r="22" fill="${WH}"/>`;
  if (o.hat === "cap") hat = `<path d="M-44,-276 A44,40 0 0 1 44,-276 Z" fill="${FU}"/><rect x="${flip > 0 ? 10 : -70}" y="-282" width="60" height="12" rx="6" fill="${FU}"/>`;
  if (o.hat === "headset") hat = `<path d="M-46,-262 A46,48 0 0 1 46,-262" stroke="#20223f" stroke-width="10" fill="none"/><rect x="-56" y="-280" width="18" height="40" rx="8" fill="${FU}"/><rect x="38" y="-280" width="18" height="40" rx="8" fill="${FU}"/>`;
  let hr = `<path d="M-42,-268 Q-40,-312 0,-310 Q40,-312 42,-268 Q20,-292 -42,-268Z" fill="${hair}"/>`;
  if (o.hairStyle === "long") hr = `<path d="M-46,-250 Q-50,-316 0,-312 Q50,-316 46,-250 L50,-200 L30,-200 L32,-262 Q0,-292 -32,-262 L-30,-200 L-50,-200Z" fill="${hair}"/>`;
  if (o.hairStyle === "bun") hr += `<circle cx="0" cy="-318" r="20" fill="${hair}"/>`;
  if (o.hat === "helmet" || o.hat === "chef") hr = "";
  const glasses = o.glasses ? `<rect x="-30" y="-272" width="24" height="18" rx="6" fill="none" stroke="#15101c" stroke-width="5"/><rect x="6" y="-272" width="24" height="18" rx="6" fill="none" stroke="#15101c" stroke-width="5"/><path d="M-6,-264 L6,-264" stroke="#15101c" stroke-width="4"/>` : "";
  const body = o.pose === "lie" ? "" : `<rect x="-50" y="-218" width="100" height="124" rx="42" fill="${shirt}"/>` + (o.apron ? `<rect x="-36" y="-170" width="72" height="80" rx="12" fill="${WH}" opacity=".9"/>` : "");
  return `<g class="${n}" transform="translate(${x} ${y}) scale(${s * flip} ${s})">${legs}${o.armsBehind ? "" : ""}${body}${arm(-1, o.toolL)}${arm(1, o.toolR)}` +
    `<g class="${n}-hd"><rect x="-14" y="-232" width="28" height="22" fill="${skin}"/><circle cx="0" cy="-262" r="44" fill="${skin}"/>${hr}${hat}` +
    `<circle cx="-15" cy="-262" r="5.5" fill="#15101c"/><circle cx="15" cy="-262" r="5.5" fill="#15101c"/>${glasses}` +
    `<path class="${n}-mo" d="M-10,-240 Q0,-232 10,-240" stroke="#7a2038" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>`;
}
const PIV = { L: [-40, -196], R: [40, -196] };
function armRot(r, n, side, a) { const e = r.querySelector(`.${n}-a${side}`); if (e) e.setAttribute("transform", `rotate(${f1(a)} ${PIV[side][0]} ${PIV[side][1]})`); }
function headRot(r, n, a) { const e = r.querySelector(`.${n}-hd`); if (e) e.setAttribute("transform", `rotate(${f1(a)} 0 -230)`); }
function setT(r, c, x, y, s = 1, rot = 0) { const e = r.querySelector("." + c); if (e) e.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s.toFixed(3)})`); }
function setO(r, c, v) { r.querySelectorAll("." + c).forEach((e) => e.setAttribute("opacity", cl(v).toFixed(3))); }

const phoneS = (c, x, y, w, h, inner = "", extra = "") => `<g class="${c}" transform="translate(${x} ${y})" ${extra}><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${w * 0.14}" fill="${NI}" stroke="${WH}" stroke-width="7"/>` +
  `<svg x="${-w / 2 + 10}" y="${-h / 2 + 10}" width="${w - 20}" height="${h - 20}" viewBox="0 0 ${w - 20} ${h - 20}">${inner}</svg></g>`;
const playTri = (x, y, s = 1, col = WH) => `<path d="M${x - 14 * s},${y - 18 * s} L${x + 20 * s},${y} L${x - 14 * s},${y + 18 * s}Z" fill="${col}"/>`;
const tripod = (x, y, h = 170) => `<path d="M${x},${y - h} L${x - 50},${y} M${x},${y - h} L${x + 50},${y} M${x},${y - h} L${x},${y}" stroke="#9aa0c8" stroke-width="8" stroke-linecap="round"/>`;
const recDot = (c, x, y) => `<g class="${c}"><circle cx="${x}" cy="${y}" r="9" fill="#ff2f55"/><text x="${x + 16}" y="${y + 8}" font-family="Nunito" font-weight="800" font-size="24" fill="${WH}">REC</text></g>`;
const spark = (c, x, y, s = 1, col = AP) => `<path class="${c}" transform="translate(${x} ${y}) scale(${s})" d="M0,-30 L7,-7 L30,0 L7,7 L0,30 L-7,7 L-30,0 L-7,-7Z" fill="${col}"/>`;
const heart = (c, x, y, s = 1) => `<path class="${c}" transform="translate(${x} ${y}) scale(${s})" d="M0,12 C-30,-8 -22,-34 0,-20 C22,-34 30,-8 0,12Z" fill="${FU}"/>`;
const floorSh = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.12}" fill="#000" opacity=".35"/>`;
const card = (x, y, w, h, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="34" fill="${PA}" stroke="rgba(160,170,255,.35)" stroke-width="3" ${extra}/>`;
const clipCard = (c, w, h, col1 = FU, col2 = AP) => `<g class="${c}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="url(#gFA)" stroke="${WH}" stroke-width="5"/>${playTri(0, 0, w / 90)}</g>`;
const laptop = (x, y, s = 1, screen = "") => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-120" y="-170" width="240" height="160" rx="14" fill="${PA2}" stroke="#c9cdff" stroke-width="6"/>` +
  `<svg x="-108" y="-158" width="216" height="136" viewBox="0 0 216 136">${screen}</svg><path d="M-150,-8 L150,-8 L130,10 L-130,10Z" fill="#c9cdff"/></g>`;
const tlBlocks = (c) => `<rect x="0" y="0" width="216" height="136" fill="#0b0c2a"/>` +
  [0, 1, 2].map((k) => `<rect x="10" y="${30 + k * 32}" width="196" height="20" rx="6" fill="#1c1f55"/>`).join("") +
  [[14, 30, 60, FU], [80, 30, 46, AP], [130, 30, 70, FU], [20, 62, 90, BL], [116, 62, 80, "#6f6bff"], [40, 94, 120, AP]].map(([x, y, w, col], k) => `<rect class="${c}${k}" x="${x}" y="${y}" width="${w}" height="20" rx="6" fill="${col}"/>`).join("") +
  `<rect class="${c}h" x="0" y="22" width="4" height="96" fill="${WH}"/>`;
const desk = (x, y, w) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="22" rx="8" fill="#3a3f86"/><rect x="${x - w / 2 + 20}" y="${y + 22}" width="14" height="${130}" fill="#2a2e6a"/><rect x="${x + w / 2 - 34}" y="${y + 22}" width="14" height="130" fill="#2a2e6a"/>`;

/* ---------- personnages en situation (réutilisés) ---------- */
// Monteur assis devant un ordinateur portable (timeline qui se remplit)
function editorS(n, x, y, s = 1, o = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${floorSh(0, 150, 220)}` +
    person(n, { x: -70, y: 150, pose: "sit", shirt: o.shirt || FU, skin: o.skin || SKINS[1], hairStyle: o.hairStyle, glasses: o.glasses, hair: o.hair }) +
    desk(70, 20, 300) + laptop(80, 20, 1, tlBlocks(n + "b")) + `</g>`;
}
function editorA(r, n, lt) {
  armRot(r, n, "R", -78 + Math.sin(lt * 14) * 6); armRot(r, n, "L", -70 + Math.cos(lt * 13) * 6);
  headRot(r, n, Math.sin(lt * 1.5) * 4);
  for (let k = 0; k < 6; k++) setO(r, `${n}b${k}`, ap_(lt, 0.2 + k * 0.18, 0.2));
  const h = r.querySelector(`.${n}bh`); if (h) h.setAttribute("x", f1(((lt * 70) % 216)));
}

/* ---------- bibliothèque ---------- */
const ILLU = {
  // L'artisan à son établi, filmé par un téléphone sur trépied ; à o.s2 la vidéo devient un reel soigné
  artisan: {
    svg: (o) => `${floorSh(560, 640, 330)}
      ${tripod(170, 640, 200)}
      ${phoneS("ph", 170, 380, 150, 250, `<rect width="130" height="230" fill="#0b0c2a"/><g class="scr"><rect x="20" y="150" width="90" height="16" rx="4" fill="#8a5a3a"/><circle cx="64" cy="96" r="18" fill="${SKINS[1]}"/><rect x="46" y="112" width="36" height="40" rx="12" fill="${BL}"/></g><g class="pol" opacity="0"><rect width="130" height="230" fill="url(#gFA)"/>${playTri(65, 105, 1.3)}<rect x="18" y="176" width="94" height="12" rx="6" fill="${WH}"/><rect x="34" y="196" width="62" height="10" rx="5" fill="${WH}" opacity=".7"/></g>`)}
      ${recDot("rec", 120, 234)}
      <g transform="translate(0 0)">${desk(620, 470, 420)}
      <rect x="470" y="430" width="240" height="40" rx="8" fill="#c58a52"/><path d="M490,440 L690,440 M500,452 L680,452" stroke="#9a6532" stroke-width="4"/></g>
      ${person("ar", { x: 600, y: 640, shirt: BL, skin: SKINS[2], hat: "helmet", apron: true, toolR: "hammer" })}
      <g class="chips">${[0, 1, 2, 3, 4].map((k) => `<rect class="c${k}" width="14" height="8" rx="3" fill="#e0a56a"/>`).join("")}</g>
      ${spark("sp1", 260, 210, 0, AP)}${spark("sp2", 90, 300, 0, FU)}${spark("sp3", 250, 520, 0, WH)}`,
    anim(r, lt, t, o) {
      const cyc = (lt * 2.6) % 1, hit = cyc < 0.25;
      armRot(r, "ar", "R", hit ? -150 + cyc * 4 * 90 : -60 - 90 * Math.sin((cyc - 0.25) / 0.75 * Math.PI / 2) * 1);
      armRot(r, "ar", "L", -40);
      headRot(r, "ar", 6 + Math.sin(lt * 2) * 3);
      for (let k = 0; k < 5; k++) {
        const ph = ((lt * 2.6) % 1) * 1.6, a = k * 1.25;
        setT(r, `c${k}`, 680 + Math.cos(a) * 90 * ph, 430 - Math.sin(a * 0.7 + 0.6) * 120 * ph + 140 * ph * ph, 1, k * 40 + lt * 300);
        setO(r, `c${k}`, ph < 1.2 ? 1 - ph / 1.2 : 0);
      }
      setO(r, "rec", Math.floor(lt * 2) % 2 ? 0.3 : 1);
      const k2 = o.s2 != null ? ap_(t, o.s2, 0.4) : 0;
      setO(r, "pol", k2); setO(r, "scr", 1 - k2);
      setT(r, "ph", 170, 380 - 20 * k2, 1 + 0.25 * eb(k2));
      [["sp1", 0], ["sp2", 0.15], ["sp3", 0.3]].forEach(([c, d]) => { const x = o.s2 != null ? cl((t - o.s2 - d) / 0.6) : 0; const e = r.querySelector("." + c); if (e) e.setAttribute("transform", `translate(${e.getAttribute("transform").match(/translate\(([^)]+)\)/)[1]}) scale(${(Math.sin(Math.PI * x) * 1.1).toFixed(3)}) rotate(${f1(x * 90)})`); });
    },
  },

  // Trois vignettes : le geste, la matière, le résultat (o.at = temps d'apparition)
  trio: {
    svg: (o) => [0, 1, 2].map((k) => `<g class="v${k}" transform="translate(${170 + k * 330} 360)">${card(-150, -200, 300, 400)}<g class="in${k}">${[
      `<rect x="-120" y="70" width="240" height="44" rx="10" fill="#c58a52"/><path d="M-110,82 L110,82 M-100,96 L100,96" stroke="#9a6532" stroke-width="4"/><g class="pl"><rect x="-50" y="36" width="100" height="34" rx="8" fill="${AP}"/><rect x="-18" y="14" width="36" height="24" rx="6" fill="#8a5a3a"/><path d="M-20,8 Q0,-60 40,-40" stroke="${SKINS[1]}" stroke-width="26" fill="none" stroke-linecap="round"/></g>${[0, 1, 2].map((j) => `<path class="sh${j}" d="M0,0 q12,-14 24,0 q-12,10 -24,0Z" fill="#f2c28a"/>`).join("")}`,
      `<g class="blk"><rect x="-90" y="-60" width="180" height="150" rx="10" fill="#c58a52"/><path d="M-80,-30 Q0,-50 80,-30 M-80,0 Q0,-22 80,0 M-80,30 Q0,10 80,30 M-80,60 Q0,42 80,60" stroke="#9a6532" stroke-width="6" fill="none"/></g>${[0, 1, 2, 3, 4, 5].map((j) => `<circle class="dust${j}" r="7" fill="#f2c28a"/>`).join("")}`,
      `<g class="ch"><rect x="-60" y="-110" width="18" height="190" rx="6" fill="#c58a52"/><rect x="-60" y="-10" width="130" height="22" rx="6" fill="#c58a52"/><rect x="52" y="0" width="18" height="80" rx="6" fill="#c58a52"/><rect x="-60" y="-110" width="18" height="18" fill="#9a6532"/><rect x="-42" y="-90" width="10" height="80" fill="#9a6532"/></g>${spark("s1", 70, -90, 0, AP)}${spark("s2", -90, 40, 0, FU)}${spark("s3", 90, 40, 0, WH)}`,
    ][k]}</g></g>`).join(""),
    anim(r, lt, t, o) {
      const at = o.at || [o.s, o.s + 0.8, o.s + 1.6];
      [0, 1, 2].forEach((k) => { const x = ap_(t, at[k], 0.35); const e = r.querySelector(".v" + k); if (e) { e.setAttribute("opacity", x.toFixed(3)); e.setAttribute("transform", `translate(${170 + k * 330} ${f1(360 + (1 - eb(x)) * 60)}) scale(${(0.85 + 0.15 * eb(x)).toFixed(3)})`); } });
      const g = Math.sin((t - at[0]) * 5); setT(r, "pl", g * 50, 0);
      [0, 1, 2].forEach((j) => { const ph = ((t - at[0]) * 1.6 + j / 3) % 1; setT(r, "sh" + j, 40 + g * 50 + ph * 60, 40 - ph * 120 + ph * ph * 90, 1, ph * 200); setO(r, "sh" + j, 1 - ph); });
      [0, 1, 2, 3, 4, 5].forEach((j) => { const ph = ((t - at[1]) * 0.9 + j / 6) % 1; setT(r, "dust" + j, -80 + j * 32, 120 - ph * 220, 1 - ph * 0.5); setO(r, "dust" + j, Math.sin(Math.PI * ph) * 0.9); });
      setT(r, "blk", 0, Math.sin((t - at[1]) * 3) * 6, 1, Math.sin((t - at[1]) * 2) * 3);
      setT(r, "ch", 0, Math.sin((t - at[2]) * 2) * -6, 1);
      ["s1", "s2", "s3"].forEach((c, j) => { const x = ((t - at[2]) * 0.9 + j * 0.33) % 1; const e = r.querySelector("." + c); if (e && t > at[2]) { const tr = e.getAttribute("transform").match(/translate\(([^)]+)\)/)[1]; e.setAttribute("transform", `translate(${tr}) scale(${(Math.sin(Math.PI * x) * 0.9).toFixed(3)}) rotate(${f1(x * 90)})`); } });
    },
  },

  // Des clients regardent la vidéo de l'artisan sur un grand téléphone (cœurs)
  watchers: {
    svg: (o) => `${floorSh(500, 690, 380)}
      ${phoneS("big", 500, 300, 280, 470, `<rect width="260" height="450" fill="#0b0c2a"/><rect x="40" y="300" width="180" height="26" rx="6" fill="#c58a52"/>${person("mini", { x: 120, y: 320, s: 0.62, shirt: BL, skin: SKINS[2], hat: (o.hat || "helmet"), toolR: o.tool || "hammer", apron: true })}<rect x="0" y="410" width="260" height="8" fill="#2a2e6a"/><rect class="prog" x="0" y="410" width="0" height="8" fill="${FU}"/>`)}
      ${person("w1", { x: 160, y: 690, s: 0.8, shirt: FU, skin: SKINS[0], hairStyle: "long", toolR: "phone" })}
      ${person("w2", { x: 830, y: 690, s: 0.8, shirt: AP, skin: SKINS[1], hat: "cap", toolL: "phone", flip: true })}
      ${person("w3", { x: 290, y: 700, s: 0.62, shirt: "#6f6bff", skin: SKINS[3], hairStyle: "bun" })}
      ${[0, 1, 2, 3, 4].map((k) => heart("h" + k, 0, 0, 1)).join("")}`,
    anim(r, lt) {
      const cyc = (lt * 2.4) % 1; armRot(r, "mini", "R", cyc < 0.3 ? -150 + cyc / 0.3 * 100 : -50 - (cyc - 0.3) / 0.7 * 100);
      armRot(r, "w1", "R", -150); armRot(r, "w2", "L", 150); armRot(r, "w3", "L", 160 + Math.sin(lt * 8) * 15);
      headRot(r, "w1", 10); headRot(r, "w2", 10); headRot(r, "w3", Math.sin(lt * 3) * 5);
      const pr = r.querySelector(".prog"); if (pr) pr.setAttribute("width", f1((lt * 60) % 260));
      for (let k = 0; k < 5; k++) { const ph = (lt * 0.7 + k / 5) % 1; setT(r, "h" + k, 380 + k * 60 + Math.sin(ph * 6 + k) * 20, 520 - ph * 420, 0.6 + ph * 0.8); setO(r, "h" + k, Math.sin(Math.PI * ph)); }
    },
  },

  // Gauche : la personne fait son métier ; droite : le monteur ; des clips passent de l'un à l'autre
  duo: {
    svg: (o) => {
      const L = {
        artisan: `${desk(210, 470, 280)}<rect x="110" y="430" width="200" height="40" rx="8" fill="#c58a52"/>` + person("lf", { x: 200, y: 640, shirt: BL, skin: SKINS[2], hat: "helmet", apron: true, toolR: "hammer" }),
        streamer: desk(220, 470, 300) + `<rect x="230" y="330" width="170" height="130" rx="12" fill="${PA2}" stroke="#c9cdff" stroke-width="6"/><g class="live"><rect x="250" y="346" width="72" height="30" rx="8" fill="#ff2f55"/><text x="260" y="369" font-family="Nunito" font-weight="800" font-size="22" fill="${WH}">LIVE</text></g>` + person("lf", { x: 140, y: 640, pose: "sit", shirt: BL, skin: SKINS[1], hat: "headset", glasses: true }),
        youtuber: tripod(330, 640, 230) + `<rect x="280" y="380" width="100" height="70" rx="12" fill="#20223f" stroke="#c9cdff" stroke-width="5"/><circle cx="330" cy="415" r="22" fill="#0b0c2a" stroke="${BL}" stroke-width="6"/>` + recDot("rec", 300, 360) + person("lf", { x: 150, y: 640, shirt: BL, skin: SKINS[0], glasses: true }),
        creator: person("lf", { x: 200, y: 640, shirt: "#6f6bff", skin: SKINS[1], hairStyle: "bun", toolR: "phone" }) + recDot("rec", 260, 330),
      }[o.left || "artisan"];
      return `${floorSh(220, 650, 230)}${L}${editorS("ed", 760, 490, 1, { shirt: FU, skin: SKINS[3], hairStyle: "long" })}
        <path d="M380,250 Q500,150 620,250" stroke="rgba(201,205,255,.5)" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round" fill="none"/>
        ${[0, 1, 2].map((k) => clipCard("cc" + k, 70, 110)).join("")}
        <g class="ok" opacity="0"><circle cx="900" cy="240" r="46" fill="url(#gFA)"/><path d="M878,240 L895,258 L925,222" stroke="${WH}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    },
    anim(r, lt, t, o) {
      const lf = o.left || "artisan";
      if (lf === "artisan") { const c = (lt * 2.6) % 1; armRot(r, "lf", "R", c < 0.25 ? -150 + c * 360 : -60 - 90 * Math.sin((c - 0.25) / 0.75 * Math.PI / 2)); armRot(r, "lf", "L", -40); headRot(r, "lf", 6); }
      if (lf === "streamer") { armRot(r, "lf", "R", -80 + Math.sin(lt * 12) * 8); armRot(r, "lf", "L", -70 + Math.sin(lt * 11) * 8); headRot(r, "lf", Math.sin(lt * 4) * 6); setO(r, "live", Math.floor(lt * 2) % 2 ? 0.45 : 1); }
      if (lf === "youtuber") { armRot(r, "lf", "R", -40 + Math.sin(lt * 5) * 30); armRot(r, "lf", "L", 30 + Math.sin(lt * 4 + 1) * 25); headRot(r, "lf", Math.sin(lt * 3) * 6); setO(r, "rec", Math.floor(lt * 2) % 2 ? 0.3 : 1); }
      if (lf === "creator") { armRot(r, "lf", "R", -160); armRot(r, "lf", "L", 20 + Math.sin(lt * 5) * 25); headRot(r, "lf", -6 + Math.sin(lt * 3) * 5); setO(r, "rec", Math.floor(lt * 2) % 2 ? 0.3 : 1); }
      editorA(r, "ed", lt);
      for (let k = 0; k < 3; k++) { const ph = cl((lt - 0.3 - k * 0.45) / 0.9); const x = 380 + 240 * eo(ph), y = 250 - Math.sin(Math.PI * ph) * 110; setT(r, "cc" + k, x, y, 0.6 + 0.4 * Math.sin(Math.PI * ph), -10 + 20 * ph); setO(r, "cc" + k, ph > 0 && ph < 1 ? 1 : 0); }
      const ok = r.querySelector(".ok"); if (ok) { const x = ap_(lt, 1.8, 0.3); ok.setAttribute("opacity", x.toFixed(3)); ok.setAttribute("transform", `translate(900 240) scale(${eb(x).toFixed(3)}) translate(-900 -240)`); }
    },
  },

  // Le monteur seul (montage qui avance)
  editor: {
    svg: (o) => `${editorS("ed", 470, 520, 1.3, { shirt: o.shirt || FU, skin: SKINS[3], hairStyle: o.hairStyle || "long" })}${spark("s1", 820, 140, 0, AP)}${spark("s2", 140, 200, 0, FU)}`,
    anim(r, lt) { editorA(r, "ed", lt); ["s1", "s2"].forEach((c, j) => { const x = (lt * 0.8 + j * 0.5) % 1; const e = r.querySelector("." + c); if (e) { const tr = e.getAttribute("transform").match(/translate\(([^)]+)\)/)[1]; e.setAttribute("transform", `translate(${tr}) scale(${(Math.sin(Math.PI * x) * 0.9).toFixed(3)}) rotate(${f1(x * 90)})`); } }); },
  },
};

/* ---------- bibliothèque (suite) ---------- */
const spk = (c, x, y, col = AP) => `<path class="${c}" data-x="${x}" data-y="${y}" transform="translate(${x} ${y}) scale(0)" d="M0,-30 L7,-7 L30,0 L7,7 L0,30 L-7,7 L-30,0 L-7,-7Z" fill="${col}"/>`;
function spkA(r, c, x) { const e = r.querySelector("." + c); if (e) e.setAttribute("transform", `translate(${e.dataset.x} ${e.dataset.y}) scale(${(Math.max(0, Math.sin(Math.PI * cl(x))) * 0.9).toFixed(3)}) rotate(${f1(x * 90)})`); }
const popT = (r, c, x, bx, by, s0 = 0.4) => { const e = r.querySelector("." + c); if (e) { e.setAttribute("opacity", cl(x * 3).toFixed(3)); e.setAttribute("transform", `translate(${bx} ${by}) scale(${(s0 + (1 - s0) * eb(x)).toFixed(3)})`); } };
const txt = (x, y, s, w, col, t, anchor = "middle") => `<text x="${x}" y="${y}" font-family="Nunito" font-weight="${w}" font-size="${s}" fill="${col}" text-anchor="${anchor}">${t}</text>`;
const screenGrad = (w, h, k = 0) => {
  const g = [["url(#gFA)"], ["url(#gBL)"], [AP]][k % 3][0];
  return `<rect width="${w}" height="${h}" fill="${g}"/><circle cx="${w * 0.7}" cy="${h * 0.38}" r="${w * 0.2}" fill="${NI}" opacity=".35"/><rect x="${w * 0.12}" y="${h * 0.62}" width="${w * 0.5}" height="${h * 0.06}" rx="6" fill="${WH}" opacity=".85"/>`;
};

Object.assign(ILLU, {
  // Pellicule qui défile, ciseaux, et les clips qui en sortent
  cut: {
    bleed: true, // la pellicule traverse volontairement tout l'écran
    svg: () => `<g class="strip">${Array.from({ length: 14 }, (_, k) => `<rect x="${k * 150}" y="130" width="150" height="150" fill="#14163f" stroke="#2a2e6a" stroke-width="4"/><rect x="${k * 150 + 18}" y="160" width="114" height="90" rx="8" fill="${[BL, "#6f6bff", FU, AP][k % 4]}" opacity=".75"/>` +
      [0, 1, 2, 3].map((j) => `<rect x="${k * 150 + 12 + j * 36}" y="138" width="20" height="12" rx="3" fill="${NI}"/><rect x="${k * 150 + 12 + j * 36}" y="260" width="20" height="12" rx="3" fill="${NI}"/>`).join("")).join("")}</g>
      <g class="sc" transform="translate(500 205)"><g class="bl1"><path d="M0,0 L-150,-26 L-150,-6Z" fill="#dfe2ff"/><circle cx="40" cy="-40" r="30" fill="none" stroke="${FU}" stroke-width="14"/></g><g class="bl2"><path d="M0,0 L-150,26 L-150,6Z" fill="#c9cdff"/><circle cx="40" cy="40" r="30" fill="none" stroke="${FU}" stroke-width="14"/></g><circle r="9" fill="${NI}"/></g>
      ${[0, 1, 2].map((k) => clipCard("cl" + k, 130, 220)).join("")}`,
    anim(r, lt) {
      setT(r, "strip", -((lt * 220) % 600) - 100, 0);
      const o = Math.abs(Math.sin(lt * 7)) * 22;
      const b1 = r.querySelector(".bl1"), b2 = r.querySelector(".bl2");
      if (b1) b1.setAttribute("transform", `rotate(${f1(-o)})`); if (b2) b2.setAttribute("transform", `rotate(${f1(o)})`);
      [0, 1, 2].forEach((k) => { const x = cl((lt - 0.3 - k * 0.5) / 0.6), tx = [230, 500, 770][k]; setT(r, "cl" + k, lerp(500, tx, eo(x)), lerp(205, 560, eo(x)) - Math.sin(Math.PI * x) * 120, 0.4 + 0.6 * eb(x), (1 - x) * 40 + Math.sin(lt * 2 + k) * 3); setO(r, "cl" + k, x > 0 ? 1 : 0); });
    },
  },

  // Trois téléphones verticaux (variantes : plain, sub = sous-titres, styles, wide = une vidéo longue qui se découpe)
  phones: {
    svg: (o) => (o.v === "wide" ? `<g class="wd"><rect x="190" y="180" width="620" height="350" rx="24" fill="url(#gBL)" stroke="${WH}" stroke-width="7"/><circle cx="640" cy="320" r="80" fill="${NI}" opacity=".35"/>${playTri(500, 355, 2.2)}<rect x="230" y="490" width="540" height="12" rx="6" fill="${WH}" opacity=".4"/><rect class="wdp" x="230" y="490" width="0" height="12" rx="6" fill="${FU}"/></g>` : "") +
      [0, 1, 2].map((k) => phoneS("p" + k, 0, 0, 230, 410, screenGrad(210, 390, o.v === "styles" ? k : k === 1 ? 0 : 1) + playTri(105, 170, 1.3) +
        (o.v === "sub" ? `<rect x="22" y="270" width="166" height="40" rx="10" fill="${NI}" opacity=".7"/><rect x="34" y="282" width="50" height="16" rx="6" fill="${WH}"/><rect class="hl${k}" x="92" y="282" width="40" height="16" rx="6" fill="${AP}"/><rect x="140" y="282" width="36" height="16" rx="6" fill="${WH}"/>` : "") +
        `<rect x="14" y="372" width="182" height="8" rx="4" fill="${WH}" opacity=".3"/><rect class="pg${k}" x="14" y="372" width="0" height="8" rx="4" fill="${WH}"/>` +
        (o.v === "styles" ? [`<circle cx="40" cy="40" r="18" fill="${WH}"/>`, `<rect x="20" y="24" width="70" height="30" rx="8" fill="${NI}"/>`, `<path d="M150,30 l20,0 l-10,20z" fill="${WH}"/>`][k] : ""))).join(""),
    anim(r, lt, t, o) {
      const d0 = o.v === "wide" ? 0.9 : 0;
      if (o.v === "wide") { const wd = r.querySelector(".wd"); const x = cl((lt - d0) / 0.3); if (wd) wd.setAttribute("opacity", (1 - x).toFixed(3)); const p = r.querySelector(".wdp"); if (p) p.setAttribute("width", f1(540 * cl(lt / d0))); }
      [0, 1, 2].forEach((k) => {
        const x = cl((lt - d0 - k * 0.18) / 0.45), tx = [250, 500, 750][k], ty = [390, 350, 390][k], rot = [-10, 0, 10][k];
        setT(r, "p" + k, lerp(500, tx, eo(x)), lerp(o.v === "wide" ? 355 : 560, ty, eb(x)) + Math.sin(t * 2 + k) * 8, 0.5 + 0.5 * eb(x), rot * eo(x));
        setO(r, "p" + k, x > 0 ? cl(x * 3) : 0);
        const pg = r.querySelector(".pg" + k); if (pg) pg.setAttribute("width", f1(((lt * 0.5 + k * 0.3) % 1) * 182));
        const hl = r.querySelector(".hl" + k); if (hl) hl.setAttribute("x", f1(34 + (Math.floor(lt * 3 + k) % 3) * 50));
      });
    },
  },

  // Un clip qui se partage : flèches vers des personnes qui s'allument, cœurs
  share: {
    svg: () => {
      const pos = [[120, 160], [880, 160], [90, 470], [910, 470], [250, 650], [750, 650]];
      return pos.map(([x, y], k) => `<path class="ar${k}" d="M500,360 Q${(500 + x) / 2},${Math.min(y, 360) - 120} ${x},${y}" stroke="url(#gFA)" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="900" stroke-dashoffset="900"/>`).join("") +
        phoneS("ph", 500, 360, 250, 440, screenGrad(230, 420, 0) + playTri(115, 190, 1.4) + heart("hh", 180, 360, 1.2)) +
        pos.map(([x, y], k) => `<g class="av${k}" transform="translate(${x} ${y})"><circle r="56" fill="${PA2}" stroke="#c9cdff" stroke-width="5"/><circle class="avc${k}" cy="-12" r="20" fill="#3a3f86"/><path class="avb${k}" d="M-30,34 Q0,-6 30,34Z" fill="#3a3f86"/></g>`).join("") +
        [0, 1, 2, 3].map((k) => heart("h" + k, 0, 0)).join("");
    },
    anim(r, lt) {
      setT(r, "ph", 500, 360 + Math.sin(lt * 2) * 6, 1, Math.sin(lt * 1.5) * 2);
      for (let k = 0; k < 6; k++) {
        const x = cl((lt - 0.2 - k * 0.22) / 0.4), e = r.querySelector(".ar" + k);
        if (e) e.setAttribute("stroke-dashoffset", f1(900 * (1 - x)));
        const on = x >= 1, cols = [FU, AP, "#6f6bff", FU, AP, "#6f6bff"];
        const c1 = r.querySelector(".avc" + k), c2 = r.querySelector(".avb" + k);
        if (c1) c1.setAttribute("fill", on ? SKINS[k % 4] : "#3a3f86"); if (c2) c2.setAttribute("fill", on ? cols[k] : "#3a3f86");
        const av = r.querySelector(".av" + k); if (av) { const b = av.getAttribute("transform").match(/translate\(([^)]+)\)/)[1]; av.setAttribute("transform", `translate(${b}) scale(${(1 + 0.18 * Math.sin(Math.PI * cl((lt - 0.6 - k * 0.22) / 0.3))).toFixed(3)})`); }
      }
      for (let k = 0; k < 4; k++) { const ph = (lt * 0.8 + k / 4) % 1; setT(r, "h" + k, 560 + Math.sin(ph * 7 + k) * 40, 300 - ph * 280, 0.8 + ph * 0.6); setO(r, "h" + k, Math.sin(Math.PI * ph)); }
      const hh = r.querySelector(".hh"); if (hh) hh.setAttribute("transform", `translate(180 360) scale(${(1.2 + 0.25 * Math.abs(Math.sin(lt * 5))).toFixed(3)})`);
    },
  },

  // Des gens arrivent sur le live
  crowd: {
    svg: () => `<rect x="440" y="150" width="480" height="330" rx="26" fill="${PA2}" stroke="#c9cdff" stroke-width="7"/>
      <svg x="456" y="166" width="448" height="298" viewBox="0 0 448 298"><rect width="448" height="298" fill="#0b0c2a"/>${desk(224, 230, 300)}${person("st", { x: 224, y: 330, s: 0.7, pose: "sit", shirt: BL, skin: SKINS[1], hat: "headset", glasses: true })}</svg>
      <g class="live"><rect x="470" y="182" width="104" height="44" rx="10" fill="#ff2f55"/>${txt(522, 214, 28, 800, WH, "LIVE")}</g>
      <rect x="650" y="480" width="60" height="60" fill="#2a2e6a"/><rect x="560" y="534" width="240" height="20" rx="8" fill="#2a2e6a"/>
      ${[0, 1, 2, 3, 4].map((k) => person("c" + k, { x: 0, y: 0, s: 0.5, shirt: [FU, AP, "#6f6bff", BL, FU][k], skin: SKINS[k % 4], hairStyle: k % 2 ? "long" : undefined, hat: k === 3 ? "cap" : undefined })).join("")}`,
    anim(r, lt) {
      setO(r, "live", Math.floor(lt * 2) % 2 ? 0.45 : 1);
      armRot(r, "st", "R", -80 + Math.sin(lt * 12) * 8); armRot(r, "st", "L", -70 + Math.sin(lt * 11) * 8);
      for (let k = 0; k < 5; k++) {
        const ph = (lt * 0.42 + k / 5) % 1, x = lerp(-60, 560, ph), y = 690 - Math.abs(Math.sin(ph * 30)) * 10;
        const e = r.querySelector(".c" + k); if (e) { e.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) scale(${(0.5 * (1 - 0.35 * cl((ph - 0.8) / 0.2))).toFixed(3)})`); e.setAttribute("opacity", (ph > 0.85 ? (1 - ph) / 0.15 : cl(ph / 0.08)).toFixed(3)); }
        armRot(r, "c" + k, "L", Math.sin(ph * 30) * 25); armRot(r, "c" + k, "R", -Math.sin(ph * 30) * 25);
      }
    },
  },

  // Lecteur vidéo : la barre avance de A à Z, les outils du montage s'allument
  player: {
    svg: () => `<rect x="140" y="80" width="720" height="405" rx="26" fill="url(#gBL)" stroke="${WH}" stroke-width="7"/>
      <path d="M140,420 L330,250 L460,370 L560,290 L860,470 L860,460 Q860,485 835,485 L165,485 Q140,485 140,460Z" fill="${NI}" opacity=".35"/>
      <circle cx="700" cy="190" r="50" fill="${AP}" opacity=".85"/>${playTri(500, 282, 2.4)}
      ${txt(140, 560, 44, 800, WH, "A", "start")}${txt(860, 560, 44, 800, WH, "Z", "end")}
      <rect x="190" y="530" width="620" height="16" rx="8" fill="${WH}" opacity=".25"/><rect class="pf" x="190" y="530" width="0" height="16" rx="8" fill="url(#gFA)"/>
      ${["✂", "◐", "CC", "♪"].map((s, k) => `<g class="tl${k}" transform="translate(${215 + k * 190} 650)"><circle r="54" fill="${PA2}" stroke="url(#gFA)" stroke-width="6"/>${txt(0, k === 2 ? 14 : 18, k === 2 ? 40 : 52, 800, WH, s)}</g>`).join("")}`,
    anim(r, lt) {
      const pf = r.querySelector(".pf"); if (pf) pf.setAttribute("width", f1(620 * eo(cl(lt / 2.4))));
      [0, 1, 2, 3].forEach((k) => popT(r, "tl" + k, cl((lt - 0.3 - k * 0.45) / 0.35), 215 + k * 190, 650 + Math.sin(lt * 3 + k) * 6));
    },
  },

  // Restaurant : l'assiette qui grésille, la commande qui part, le service qui tourne (o.at)
  resto: {
    svg: () => [0, 1, 2].map((k) => `<g class="v${k}" transform="translate(${170 + k * 330} 360)">${card(-150, -210, 300, 420)}${[
      `<ellipse cx="0" cy="90" rx="120" ry="34" fill="#e8ebff"/><ellipse cx="0" cy="82" rx="84" ry="22" fill="#c9cdff"/><path d="M-60,72 Q-40,30 0,40 Q50,30 60,72Z" fill="#b5573a"/><circle cx="-20" cy="52" r="12" fill="#6fbf5a"/><circle cx="24" cy="54" r="10" fill="${AP}"/>${[0, 1, 2].map((j) => `<path class="sm${j}" d="M${-40 + j * 40},20 q-18,-30 0,-60 q18,-30 0,-60" stroke="#dfe2ff" stroke-width="8" fill="none" stroke-linecap="round"/>`).join("")}`,
      `<g class="bag"><path d="M-70,-40 L70,-40 L60,120 L-60,120Z" fill="#c58a52"/><path d="M-36,-40 Q-36,-90 0,-90 Q36,-90 36,-40" stroke="#8a5a3a" stroke-width="10" fill="none"/><rect x="-40" y="10" width="80" height="50" rx="8" fill="${WH}"/><circle cx="0" cy="35" r="14" fill="url(#gFA)"/></g>${[0, 1, 2].map((j) => `<path class="ml${j}" d="M-140,${-10 + j * 40} l60,0" stroke="#c9cdff" stroke-width="8" stroke-linecap="round"/>`).join("")}`,
      `${person("chef", { x: -20, y: 190, s: 0.72, shirt: WH, skin: SKINS[2], hat: "chef", toolR: "pan" })}<g class="fd"><circle r="16" fill="${AP}"/><circle cx="20" cy="6" r="12" fill="#b5573a"/></g><g class="fl"><path d="M60,120 q10,-30 0,-50 q20,20 14,50Z" fill="${AP}"/><path d="M80,120 q10,-36 -4,-56 q30,24 18,56Z" fill="${FU}"/></g>`,
    ][k]}</g>`).join(""),
    anim(r, lt, t, o) {
      const at = o.at || [o.s, o.s + 1, o.s + 2];
      [0, 1, 2].forEach((k) => { const x = ap_(t, at[k], 0.35); const e = r.querySelector(".v" + k); if (e) { e.setAttribute("opacity", x.toFixed(3)); e.setAttribute("transform", `translate(${170 + k * 330} ${f1(360 + (1 - eb(x)) * 60)}) scale(${(0.85 + 0.15 * eb(x)).toFixed(3)})`); } });
      [0, 1, 2].forEach((j) => { const ph = (t * 0.9 + j / 3) % 1; setT(r, "sm" + j, Math.sin(t * 4 + j) * 8, -ph * 40); setO(r, "sm" + j, Math.sin(Math.PI * ph) * 0.9); });
      const b = Math.abs(Math.sin((t - at[1]) * 6)); setT(r, "bag", Math.sin((t - at[1]) * 3) * 12, -b * 18, 1, Math.sin((t - at[1]) * 6) * 4);
      [0, 1, 2].forEach((j) => setO(r, "ml" + j, 0.3 + 0.7 * Math.abs(Math.sin(t * 5 + j))));
      const c = (t - at[2]) * 1.6 % 1; armRot(r, "chef", "R", -80 - Math.sin(c * Math.PI * 2) * 25);
      setT(r, "fd", 40, 20 - Math.sin(Math.PI * c) * 120, 1, c * 360);
      setO(r, "fl", 0.6 + 0.4 * Math.abs(Math.sin(t * 9)));
    },
  },

  // Une main filme le plat au téléphone
  filmphone: {
    svg: () => `${floorSh(380, 600, 300)}<rect x="80" y="540" width="600" height="26" rx="10" fill="#3a3f86"/>
      <ellipse cx="380" cy="530" rx="150" ry="30" fill="#e8ebff"/><g class="bg"><path d="M290,510 Q290,430 380,425 Q470,430 470,510Z" fill="#d9944e"/><rect x="282" y="500" width="196" height="16" rx="8" fill="#6fbf5a"/><rect x="286" y="486" width="188" height="16" rx="8" fill="#7a3a22"/><rect x="290" y="472" width="180" height="12" rx="6" fill="#ffd34d"/><path d="M290,516 L470,516 Q470,540 380,540 Q290,540 290,516Z" fill="#d9944e"/></g>
      ${[0, 1, 2].map((j) => `<path class="sm${j}" d="M${330 + j * 50},400 q-14,-26 0,-52 q14,-26 0,-52" stroke="#dfe2ff" stroke-width="8" fill="none" stroke-linecap="round"/>`).join("")}
      <g class="hand"><path d="M940,760 L760,470" stroke="${BL}" stroke-width="70" stroke-linecap="round"/><circle cx="760" cy="460" r="44" fill="${SKINS[1]}"/>
      ${phoneS("ph", 720, 330, 210, 370, `<rect width="190" height="350" fill="#0b0c2a"/><ellipse cx="95" cy="230" rx="80" ry="18" fill="#e8ebff"/><path d="M40,220 Q40,150 95,146 Q150,150 150,220Z" fill="#d9944e"/><rect x="36" y="210" width="118" height="12" rx="6" fill="#6fbf5a"/>`)}
      ${recDot("rec", 646, 186)}${txt(720, 500, 26, 800, WH, "")}<text class="tm" x="720" y="496" font-family="Nunito" font-weight="800" font-size="26" fill="${WH}" text-anchor="middle">00:00</text></g>`,
    anim(r, lt) {
      setT(r, "hand", Math.sin(lt * 1.6) * 14, Math.sin(lt * 2.1) * 8, 1, Math.sin(lt * 1.3) * 1.5);
      setO(r, "rec", Math.floor(lt * 2) % 2 ? 0.3 : 1);
      const tm = r.querySelector(".tm"); if (tm) tm.textContent = `00:${String(Math.floor(lt * 3) % 60).padStart(2, "0")}`;
      [0, 1, 2].forEach((j) => { const ph = (lt * 0.9 + j / 3) % 1; setT(r, "sm" + j, Math.sin(lt * 4 + j) * 8, -ph * 40); setO(r, "sm" + j, Math.sin(Math.PI * ph) * 0.9); });
    },
  },

  // Institut : la cliente allongée, l'esthéticienne au geste, filmées par un téléphone
  beauty: {
    svg: () => `${floorSh(560, 650, 330)}${tripod(150, 650, 210)}
      ${phoneS("ph", 150, 380, 140, 240, `<rect width="120" height="220" fill="#0b0c2a"/><rect x="10" y="130" width="100" height="20" rx="6" fill="#e8ebff"/><circle cx="30" cy="122" r="14" fill="${SKINS[0]}"/>`)}${recDot("rec", 104, 238)}
      <rect x="320" y="470" width="420" height="40" rx="18" fill="#e8ebff"/><rect x="340" y="510" width="20" height="130" fill="#9aa0c8"/><rect x="700" y="510" width="20" height="130" fill="#9aa0c8"/>
      <rect x="440" y="430" width="250" height="50" rx="24" fill="${AP}"/><circle cx="390" cy="440" r="40" fill="${SKINS[0]}"/><path d="M352,430 Q360,396 400,400 Q380,420 352,430Z" fill="#2a1712"/><path class="mask" d="M370,436 Q392,420 414,436 Q392,456 370,436Z" fill="#c9f0e0" opacity=".9"/>
      ${person("es", { x: 470, y: 650, shirt: WH, skin: SKINS[1], hairStyle: "bun", toolR: "brush" })}
      ${spk("s1", 330, 360, AP)}${spk("s2", 430, 330, FU)}${spk("s3", 800, 300, WH)}`,
    anim(r, lt) {
      armRot(r, "es", "R", -118 + Math.sin(lt * 5) * 14); armRot(r, "es", "L", -30); headRot(r, "es", 10);
      setO(r, "rec", Math.floor(lt * 2) % 2 ? 0.3 : 1);
      ["s1", "s2", "s3"].forEach((c, j) => spkA(r, c, (lt * 0.8 + j * 0.33) % 1));
    },
  },

  // Monté, habillé, livré : le clip passe par trois étapes (o.at)
  pipeline: {
    svg: () => `<path d="M80,400 L920,400" stroke="#2a2e6a" stroke-width="18" stroke-linecap="round"/>
      ${[["✂", 220], ["✦", 500], ["➤", 780]].map(([s, x], k) => `<g class="st${k}"><circle cx="${x}" cy="560" r="74" fill="${PA2}" stroke="#3a3f86" stroke-width="6"/><circle class="sto${k}" cx="${x}" cy="560" r="74" fill="url(#gFA)" opacity="0"/>${txt(x, 584, 64, 800, WH, s)}</g>`).join("")}
      <g class="cd"><rect x="-80" y="-130" width="160" height="260" rx="18" fill="#3a3f86" stroke="${WH}" stroke-width="6"/><rect class="cdc" x="-80" y="-130" width="160" height="260" rx="18" fill="url(#gFA)" opacity="0"/>${playTri(0, -10, 1.6)}<rect class="cds" x="-56" y="70" width="112" height="16" rx="8" fill="${WH}" opacity="0"/></g>`,
    anim(r, lt, t, o) {
      const at = o.at || [o.s, o.s + 0.6, o.s + 1.2];
      let x = 220; if (t >= at[0]) x = 220; if (t > at[1] - 0.3) x = lerp(220, 500, eo(cl((t - at[1] + 0.3) / 0.3))); if (t > at[2] - 0.3) x = lerp(500, 780, eo(cl((t - at[2] + 0.3) / 0.3)));
      const fly = cl((t - at[2] - 0.35) / 0.5);
      setT(r, "cd", x + fly * 260, 270 - fly * 260 + Math.sin(t * 3) * 6, 1 - fly * 0.5, Math.sin(t * 2) * 3 + fly * 20);
      setO(r, "cd", 1 - cl((fly - 0.7) / 0.3));
      setO(r, "cdc", cl((t - at[1]) / 0.25)); setO(r, "cds", cl((t - at[1] - 0.1) / 0.25));
      [0, 1, 2].forEach((k) => setO(r, "sto" + k, cl((t - at[k]) / 0.2)));
    },
  },

  // Publication prête : le post apparaît dans le fil, cœurs
  postphone: {
    svg: () => phoneS("ph", 500, 330, 300, 520, `<rect width="280" height="500" fill="#0b0c2a"/><g class="fd">${[0, 1].map((k) => `<g transform="translate(0 ${k * 330})"><circle cx="34" cy="30" r="18" fill="url(#gFA)"/><rect x="60" y="22" width="110" height="14" rx="7" fill="${WH}" opacity=".7"/>${`<rect x="14" y="60" width="252" height="230" rx="14" fill="${k ? "url(#gBL)" : "url(#gFA)"}"/>`}${playTri(140, 175, 1.4)}</g>`).join("")}</g>`) +
      `<g class="up"><circle cx="760" cy="200" r="60" fill="${PA2}" stroke="url(#gFA)" stroke-width="8"/><path d="M760,230 L760,170 M735,192 L760,168 L785,192" stroke="${WH}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` +
      [0, 1, 2, 3].map((k) => heart("h" + k, 0, 0)).join(""),
    anim(r, lt) {
      const sl = eo(cl((lt - 0.5) / 0.5)); setT(r, "fd", 0, -330 + 330 * sl);
      popT(r, "up", cl(lt / 0.4), 0, -Math.abs(Math.sin(lt * 4)) * 14, 0.6);
      for (let k = 0; k < 4; k++) { const ph = (lt * 0.8 + k / 4) % 1; setT(r, "h" + k, 640 + Math.sin(ph * 7 + k) * 30, 520 - ph * 300, 0.8 + ph * 0.6); setO(r, "h" + k, lt > 0.9 ? Math.sin(Math.PI * ph) : 0); }
    },
  },

  // Coach face caméra : bulles de parole, téléphone sur trépied, chrono 3 minutes
  coach: {
    svg: () => `${floorSh(560, 660, 280)}${tripod(200, 660, 220)}
      ${phoneS("ph", 200, 380, 150, 250, `<rect width="130" height="230" fill="#0b0c2a"/><circle cx="65" cy="100" r="30" fill="${SKINS[2]}"/><rect x="30" y="130" width="70" height="80" rx="24" fill="${AP}"/>`)}${recDot("rec", 150, 234)}
      ${person("co", { x: 600, y: 660, shirt: AP, skin: SKINS[2], glasses: true })}
      ${[0, 1, 2].map((k) => `<g class="bu${k}"><rect x="-110" y="-46" width="220" height="92" rx="40" fill="${k === 1 ? "url(#gFA)" : PA2}" stroke="#c9cdff" stroke-width="4"/><rect x="-70" y="-18" width="140" height="12" rx="6" fill="${WH}"/><rect x="-70" y="6" width="90" height="12" rx="6" fill="${WH}" opacity=".7"/></g>`).join("")}
      <g class="ck" transform="translate(860 560)"><circle r="70" fill="${PA2}" stroke="url(#gFA)" stroke-width="8"/><rect x="-10" y="-92" width="20" height="18" rx="4" fill="#c9cdff"/>${txt(0, 14, 40, 800, WH, "3:00")}</g>`,
    anim(r, lt) {
      armRot(r, "co", "R", -60 + Math.sin(lt * 4) * 35); armRot(r, "co", "L", 50 + Math.sin(lt * 3.3 + 1) * 30); headRot(r, "co", Math.sin(lt * 3) * 7);
      setO(r, "rec", Math.floor(lt * 2) % 2 ? 0.3 : 1);
      [0, 1, 2].forEach((k) => { const ph = cl((lt - 0.2 - k * 0.6) / 0.4); popT(r, "bu" + k, ph, [760, 820, 740][k], [180, 300, 420][k] + Math.sin(lt * 2 + k) * 6); });
      const ck = r.querySelector(".ck"); if (ck) ck.setAttribute("transform", `translate(860 560) rotate(${f1(Math.sin(lt * 8) * 4)})`);
    },
  },

  // Les rushs partent du téléphone vers le monteur
  upload: {
    svg: () => `${person("cr", { x: 170, y: 660, shirt: "#6f6bff", skin: SKINS[1], hairStyle: "bun", toolR: "phone" })}
      ${editorS("ed", 720, 500, 1, { shirt: FU, skin: SKINS[3], hairStyle: "long" })}
      <path d="M260,330 Q480,90 640,330" stroke="rgba(201,205,255,.5)" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round" fill="none"/>
      ${[0, 1, 2, 3].map((k) => `<g class="f${k}"><rect x="-44" y="-56" width="88" height="112" rx="12" fill="${[BL, FU, AP, "#6f6bff"][k]}" stroke="${WH}" stroke-width="5"/>${playTri(0, 0, 0.9)}</g>`).join("")}
      <rect x="560" y="690" width="320" height="18" rx="9" fill="${WH}" opacity=".25"/><rect class="pb" x="560" y="690" width="0" height="18" rx="9" fill="url(#gFA)"/>`,
    anim(r, lt) {
      armRot(r, "cr", "R", -150 + Math.sin(lt * 3) * 6); armRot(r, "cr", "L", 20); headRot(r, "cr", -5);
      editorA(r, "ed", lt);
      for (let k = 0; k < 4; k++) { const ph = (lt * 0.7 + k / 4) % 1; setT(r, "f" + k, lerp(260, 640, ph), 330 - Math.sin(Math.PI * ph) * 200, 0.7 + 0.3 * Math.sin(Math.PI * ph), -20 + 40 * ph); setO(r, "f" + k, Math.sin(Math.PI * ph) * 1.4); }
      const pb = r.querySelector(".pb"); if (pb) pb.setAttribute("width", f1(320 * cl(lt / 2.6)));
    },
  },

  // Conversation en DM
  dm: {
    svg: () => phoneS("ph", 500, 360, 340, 600, `<rect width="320" height="580" fill="#0b0c2a"/><rect width="320" height="74" fill="${PA2}"/><circle cx="44" cy="37" r="22" fill="url(#gFA)"/><rect x="78" y="28" width="120" height="18" rx="9" fill="${WH}"/>
      <g class="b0"><rect x="16" y="100" width="200" height="64" rx="26" fill="#2a2e6a"/><rect x="36" y="120" width="140" height="12" rx="6" fill="${WH}" opacity=".8"/><rect x="36" y="140" width="90" height="10" rx="5" fill="${WH}" opacity=".5"/></g>
      <g class="b1"><rect x="120" y="186" width="184" height="64" rx="26" fill="url(#gFA)"/>${txt(212, 230, 30, 800, WH, "DEVIS")}</g>
      <g class="ty"><rect x="16" y="272" width="110" height="52" rx="24" fill="#2a2e6a"/>${[0, 1, 2].map((k) => `<circle class="d${k}" cx="${48 + k * 24}" cy="298" r="8" fill="${WH}"/>`).join("")}</g>
      <g class="b2"><rect x="16" y="272" width="240" height="96" rx="26" fill="#2a2e6a"/><rect x="36" y="294" width="190" height="12" rx="6" fill="${WH}" opacity=".85"/><rect x="36" y="316" width="160" height="12" rx="6" fill="${WH}" opacity=".6"/><rect x="36" y="338" width="110" height="12" rx="6" fill="${WH}" opacity=".6"/></g>`),
    anim(r, lt) {
      setT(r, "ph", 500, 360 + Math.sin(lt * 2) * 6, 1, Math.sin(lt * 1.4) * 1.5);
      [["b0", 0.2], ["b1", 0.75]].forEach(([c, a]) => setO(r, c, cl((lt - a) / 0.2)));
      const ty = lt > 1.2 && lt < 2.0; setO(r, "ty", ty ? 1 : 0); [0, 1, 2].forEach((k) => setT(r, "d" + k, 0, -Math.abs(Math.sin(lt * 8 + k)) * 8));
      setO(r, "b2", cl((lt - 2.0) / 0.2));
    },
  },

  // Devis clair : document validé + sablier 24 à 48 h
  quote: {
    svg: () => `<g class="doc"><rect x="-190" y="-250" width="380" height="500" rx="26" fill="#e8ebff"/>${txt(-150, -180, 44, 800, NI, "Devis", "start")}
      ${[0, 1, 2, 3].map((k) => `<rect x="-150" y="${-120 + k * 60}" width="${[300, 240, 280, 180][k]}" height="18" rx="9" fill="#9aa0c8"/>`).join("")}
      <circle cx="110" cy="-180" r="34" fill="url(#gFA)"/>${txt(110, -166, 40, 800, WH, "€")}
      <g class="stp"><circle cx="90" cy="150" r="70" fill="none" stroke="${FU}" stroke-width="10"/><path d="M58,150 L82,174 L124,126" stroke="${FU}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
      <g class="hg" transform="translate(770 330)"><path d="M-70,-120 L70,-120 L10,0 L70,120 L-70,120 L-10,0Z" fill="none" stroke="#c9cdff" stroke-width="10" stroke-linejoin="round"/><path class="sa" d="M-50,-100 L50,-100 L6,-6 L-6,-6Z" fill="${AP}"/><path class="sb" d="M-50,100 L50,100 L6,20 L-6,20Z" fill="${AP}"/></g>
      <g class="bd"><rect x="660" y="490" width="220" height="70" rx="35" fill="url(#gFA)"/>${txt(770, 538, 38, 800, WH, "24 à 48 h")}</g>`,
    anim(r, lt) {
      setT(r, "doc", 330, 350 + Math.sin(lt * 1.8) * 8, 1, -4 + Math.sin(lt * 1.2) * 1.5);
      const st = cl((lt - 1.0) / 0.25); const e = r.querySelector(".stp"); if (e) { e.setAttribute("opacity", st.toFixed(3)); e.setAttribute("transform", `translate(90 150) scale(${(1.8 - 0.8 * eo(st)).toFixed(3)}) translate(-90 -150)`); }
      const c = (lt * 0.6) % 1, flip = cl((c - 0.85) / 0.15);
      const hg = r.querySelector(".hg"); if (hg) hg.setAttribute("transform", `translate(770 330) rotate(${f1(flip * 180)})`);
      const sa = r.querySelector(".sa"), sb = r.querySelector(".sb"); const k = cl(c / 0.85);
      if (sa) sa.setAttribute("transform", `translate(0 ${f1(-100 * 0)}) scale(1 ${(1 - k).toFixed(3)}) `); if (sb) sb.setAttribute("transform", `translate(0 ${f1(100 * (1 - k))}) scale(1 ${k.toFixed(3)})`);
      popT(r, "bd", cl((lt - 0.4) / 0.3), 0, 0, 0.6);
    },
  },

  // On relit ensemble puis on livre
  review: {
    svg: () => `${floorSh(500, 660, 380)}<rect x="250" y="70" width="500" height="300" rx="22" fill="${PA2}" stroke="#c9cdff" stroke-width="7"/>
      <svg x="266" y="86" width="468" height="268" viewBox="0 0 468 268">${screenGrad(468, 268, 1)}${playTri(234, 120, 1.8)}<rect x="20" y="236" width="428" height="10" rx="5" fill="${WH}" opacity=".4"/>
      ${[0, 1, 2].map((k) => `<g class="pin${k}"><circle cx="${90 + k * 140}" cy="210" r="16" fill="${FU}" stroke="${WH}" stroke-width="4"/></g>`).join("")}</svg>
      <rect x="480" y="370" width="40" height="50" fill="#2a2e6a"/>
      ${person("cl", { x: 290, y: 660, shirt: AP, skin: SKINS[0], hairStyle: "long" })}${person("ed2", { x: 600, y: 660, shirt: FU, skin: SKINS[2], glasses: true })}
      <g class="ok"><circle r="50" fill="url(#gFA)"/><path d="M-24,0 L-6,18 L26,-16" stroke="${WH}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g class="bx"><rect x="-60" y="-50" width="120" height="100" rx="10" fill="#c58a52"/><rect x="-8" y="-50" width="16" height="100" fill="${FU}"/><rect x="-60" y="-8" width="120" height="16" fill="${FU}"/></g>`,
    anim(r, lt) {
      armRot(r, "cl", "R", -110 + Math.sin(lt * 4) * 20); armRot(r, "ed2", "L", 100 + Math.sin(lt * 3) * 15); headRot(r, "cl", -8); headRot(r, "ed2", 8);
      [0, 1, 2].forEach((k) => setO(r, "pin" + k, cl((lt - 0.2 - k * 0.3) / 0.15)));
      popT(r, "ok", cl((lt - 1.2) / 0.3), 830, 150);
      const b = cl((lt - 1.7) / 0.8); setT(r, "bx", lerp(830, 1080, eo(cl((b - 0.4) / 0.6))), 420 - Math.abs(Math.sin(lt * 6)) * 10 * (b > 0 ? 1 : 0), b > 0 ? 1 : 0.0001);
      setO(r, "bx", b > 0 ? 1 : 0);
    },
  },

  // Création graphique : la miniature se dessine, puis miniature, cover, logo (o.at)
  designer: {
    svg: () => `<rect x="160" y="40" width="680" height="383" rx="20" fill="#0b0c2a" stroke="#c9cdff" stroke-width="6"/>
      <clipPath id="cpD"><rect x="166" y="46" width="668" height="371" rx="16"/></clipPath>
      <g clip-path="url(#cpD)"><rect class="bgD" x="166" y="46" width="0" height="371" fill="url(#gFA)"/><circle class="fc" cx="700" cy="300" r="110" fill="${NI}" opacity="0"/>
      <rect class="t1" x="200" y="110" width="0" height="60" rx="10" fill="${WH}"/><rect class="t2" x="200" y="190" width="0" height="60" rx="10" fill="${WH}"/></g>
      <g class="pen">${`<rect x="-8" y="-90" width="16" height="80" rx="6" fill="${WH}"/><path d="M-8,-12 L8,-12 L0,8Z" fill="${FU}"/>`}</g>
      <g class="o0"><rect x="-120" y="-68" width="240" height="135" rx="14" fill="url(#gFA)" stroke="${WH}" stroke-width="5"/><rect x="-96" y="-44" width="110" height="24" rx="6" fill="${WH}"/><circle cx="64" cy="20" r="36" fill="${NI}" opacity=".5"/></g>
      <g class="o1"><rect x="-80" y="-80" width="160" height="160" rx="14" fill="url(#gBL)" stroke="${WH}" stroke-width="5"/><circle r="40" fill="${AP}"/></g>
      <g class="o2"><circle r="80" fill="${PA2}" stroke="url(#gFA)" stroke-width="10"/>${txt(0, 22, 64, 800, WH, "✦")}</g>`,
    anim(r, lt, t, o) {
      const at = o.at || [o.s, o.s + 0.8, o.s + 1.6];
      const w = (c, v) => { const e = r.querySelector("." + c); if (e) e.setAttribute("width", f1(v)); };
      w("bgD", 668 * eo(cl(lt / 0.6))); w("t1", 380 * eo(cl((lt - 0.4) / 0.4))); w("t2", 260 * eo(cl((lt - 0.7) / 0.4)));
      setO(r, "fc", 0.6 * cl((lt - 0.9) / 0.3));
      setT(r, "pen", 200 + ((lt * 0.6) % 1) * 560, 160 + Math.sin(lt * 6) * 60, 1, 20);
      [[0, 230], [1, 500], [2, 770]].forEach(([k, x]) => popT(r, "o" + k, cl((t - at[k]) / 0.35), x, 590 + Math.sin(t * 2 + k) * 6));
    },
  },

  // Miniatures cohérentes : une grille au même style
  grid: {
    svg: () => [0, 1, 2, 3, 4, 5].map((k) => `<g class="g${k}"><rect x="-140" y="-80" width="280" height="160" rx="14" fill="${k % 2 ? "url(#gBL)" : "url(#gFA)"}" stroke="${WH}" stroke-width="5"/><rect x="-118" y="-58" width="${110 + (k % 3) * 20}" height="26" rx="6" fill="${WH}"/><rect x="-118" y="-24" width="80" height="20" rx="6" fill="${WH}" opacity=".75"/><circle cx="74" cy="22" r="44" fill="${NI}" opacity=".45"/><rect x="72" y="54" width="54" height="20" rx="5" fill="${NI}" opacity=".8"/></g>`).join("") +
      `<rect class="hi" x="-152" y="-92" width="304" height="184" rx="20" fill="none" stroke="${AP}" stroke-width="8"/>`,
    anim(r, lt) {
      const P = (k) => [190 + (k % 3) * 310, 210 + Math.floor(k / 3) * 230];
      for (let k = 0; k < 6; k++) { const [x, y] = P(k); popT(r, "g" + k, cl((lt - k * 0.12) / 0.35), x, y + Math.sin(lt * 2 + k) * 4, 0.5); }
      const k = Math.floor(lt * 1.6) % 6, [x, y] = P(k); setT(r, "hi", x, y); setO(r, "hi", lt > 0.9 ? 1 : 0);
    },
  },

  // Page de chaîne avec une vraie identité ; clic sur « S'abonner »
  channel: {
    svg: () => `<rect x="80" y="40" width="840" height="200" rx="24" fill="url(#gFA)"/><path d="M80,200 Q300,120 500,190 T920,160 L920,216 Q920,240 896,240 L104,240 Q80,240 80,216Z" fill="${BL}" opacity=".5"/>
      <circle cx="210" cy="300" r="90" fill="${PA2}" stroke="${WH}" stroke-width="8"/>${txt(210, 326, 72, 800, WH, "✦")}
      <rect x="330" y="270" width="260" height="30" rx="12" fill="${WH}"/><rect x="330" y="316" width="170" height="20" rx="10" fill="${WH}" opacity=".6"/>
      <g class="sub"><rect class="sb" x="640" y="270" width="250" height="70" rx="35" fill="${WH}"/><text class="sbt" x="765" y="316" font-family="Nunito" font-weight="800" font-size="32" fill="${NI}" text-anchor="middle">S'abonner</text></g>
      ${[0, 1, 2, 3].map((k) => `<g class="v${k}"><rect x="-96" y="-56" width="192" height="112" rx="12" fill="${k % 2 ? "url(#gBL)" : "url(#gFA)"}" stroke="${WH}" stroke-width="4"/><rect x="-80" y="-40" width="80" height="18" rx="5" fill="${WH}"/><circle cx="50" cy="14" r="28" fill="${NI}" opacity=".45"/></g>`).join("")}
      <g class="cur"><path d="M0,0 L0,56 L14,42 L26,68 L38,62 L26,38 L46,38Z" fill="${WH}" stroke="${NI}" stroke-width="4"/></g>`,
    anim(r, lt) {
      [0, 1, 2, 3].forEach((k) => popT(r, "v" + k, cl((lt - 0.2 - k * 0.15) / 0.35), 170 + k * 220, 500 + Math.sin(lt * 2 + k) * 4, 0.5));
      const m = eo(cl((lt - 0.6) / 0.7)); setT(r, "cur", lerp(940, 770, m), lerp(640, 300, m), 1 - 0.1 * Math.sin(Math.PI * cl((lt - 1.35) / 0.2)));
      const on = lt > 1.4; const sb = r.querySelector(".sb"), st = r.querySelector(".sbt");
      if (sb) sb.setAttribute("fill", on ? "url(#gFA)" : WH); if (st) { st.textContent = on ? "Abonné ✓" : "S'abonner"; st.setAttribute("fill", on ? WH : NI); }
      popT(r, "sub", on ? cl((lt - 1.4) / 0.3) : 1, 0, 0, 0.85);
    },
  },
});

/* ---------- moteur ---------- */
const ILLU_DEFS = `<defs><linearGradient id="gFA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${FU}"/><stop offset="1" stop-color="${AP}"/></linearGradient>
  <radialGradient id="gDK"><stop offset="0" stop-color="${NI}" stop-opacity=".88"/><stop offset=".6" stop-color="${NI}" stop-opacity=".6"/><stop offset="1" stop-color="${NI}" stop-opacity="0"/></radialGradient>
  <linearGradient id="gBL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f6bff"/><stop offset="1" stop-color="${BL}"/></linearGradient></defs>`;
function illuBuild(o) {
  const el = document.getElementById(o.id);
  el.innerHTML = `<svg viewBox="0 0 1000 720" width="1000" height="720">${ILLU_DEFS}<ellipse cx="500" cy="380" rx="620" ry="440" fill="url(#gDK)"/><g class="ct">${ILLU[o.k].svg(o)}</g></svg>`;
  // Réduit l'échelle si le dessin sortirait de l'écran (marge de 36 px de chaque côté) — corrige les cases coupées du 15/12.
  if (!ILLU[o.k].bleed) {
    try {
      const b = el.querySelector(".ct").getBBox(), half = 540 - 36;
      const lim = Math.min(half / Math.max(1, 500 - b.x), half / Math.max(1, b.x + b.width - 500));
      o.sc = Math.min(o.sc || 1, lim);
    } catch (e) { /* getBBox indisponible : on garde l'échelle prévue */ }
  }
}
function illuRun(t, o) {
  const el = document.getElementById(o.id), x = ap_(t, o.s - 0.05, 0.4);
  el.style.opacity = x.toFixed(3);
  el.style.transform = `translateY(${f1((1 - eb(x)) * 80)}px) scale(${((o.sc || 1) * (0.88 + 0.12 * eb(x))).toFixed(3)})`;
  ILLU[o.k].anim(el, Math.max(0, t - o.s), t, o);
}
if (typeof PROPS !== "undefined") PROPS.filter((o) => o.type === "illu").forEach(illuBuild);
PROP.illu = illuRun;
