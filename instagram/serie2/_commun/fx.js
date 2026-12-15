// Effets visuels de la série 2 (15/12) : petit « punch » de l'image sur les mots en couleur
// et étincelles aux couleurs CRTV à chaque changement de scène. Tout est déterministe (fonction de t).
(() => {
  const stage = document.getElementById("stage");
  const cv = document.createElement("canvas");
  cv.width = 1080; cv.height = 1920;
  cv.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;pointer-events:none;z-index:30";
  stage.appendChild(cv);
  const ctx = cv.getContext("2d");
  const COLS = ["#ff2f8e", "#ff9c55", "#8f8cff", "#2f2bff", "#ffffff"];
  const punches = [...document.querySelectorAll(".w.g")].map((el) => parseFloat(el.dataset.s)).filter((s) => s > 0.3);
  const R = window.REEL;
  const bursts = Object.entries(R.scenes).map(([, [a]]) => a).filter((a) => a > 0.3 && Math.abs(a - (R.logo ? R.logo.in : -9)) > 0.3);
  // graine fixe par rafale
  const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  const base = window.render;
  window.render = (t) => {
    base(t);
    // punch : 1,6 % d'agrandissement qui retombe en 0,28 s
    let k = 0;
    for (const s of punches) { const d = t - s; if (d >= 0 && d < 0.28) k = Math.max(k, Math.sin(Math.PI * Math.min(1, d / 0.28)) * (1 - d / 0.28 * 0.3)); }
    stage.style.transform = k > 0 ? `scale(${(1 + 0.016 * k).toFixed(4)})` : "";
    // étincelles
    ctx.clearRect(0, 0, 1080, 1920);
    bursts.forEach((b, bi) => {
      const d = t - b;
      if (d < 0 || d > 0.75) return;
      const x = d / 0.75;
      for (let i = 0; i < 22; i++) {
        const r1 = rnd(bi * 50 + i), r2 = rnd(bi * 50 + i + 0.5), r3 = rnd(bi * 70 + i);
        const ang = r1 * Math.PI * 2, sp = 260 + r2 * 520;
        const dist = sp * (1 - Math.pow(1 - x, 3));
        const px = 540 + Math.cos(ang) * dist, py = 900 + Math.sin(ang) * dist * 0.8 + 120 * x * x;
        ctx.globalAlpha = (1 - x) * 0.9;
        ctx.fillStyle = COLS[Math.floor(r3 * COLS.length)];
        const s = (3 + r2 * 6) * (1 - x * 0.6);
        ctx.beginPath();
        if (i % 3 === 0) { ctx.moveTo(px, py - s * 1.8); ctx.lineTo(px + s * 0.6, py); ctx.lineTo(px, py + s * 1.8); ctx.lineTo(px - s * 0.6, py); }
        else ctx.arc(px, py, s, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.globalAlpha = 1;
  };
})();
