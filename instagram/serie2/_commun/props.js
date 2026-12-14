/* Éléments animés communs aux reels de la série 2 (s'appuie sur base.js : $, p, pop, eOut, eBack, eInOut, lerp, clamp). */
const PROP = {
  pill(t, o) { const el = $("#" + o.id); pop(el, t, o.s, o.dx || 0, o.dy || 0, 0.6); el.style.transform += ` translateY(${(Math.sin(t * 2 + o.s) * 7).toFixed(1)}px)`; },
  phone(t, o) {
    const el = $("#" + o.id), x = p(t, o.s, o.s + 0.35);
    el.style.opacity = eOut(x).toFixed(3);
    el.style.transform = `scale(${lerp(0.5, 1, eBack(x)).toFixed(3)}) rotate(${lerp(-6, 0, eBack(x)).toFixed(2)}deg)`;
    const k = clamp(Math.floor((t - o.start) * 30), 0, o.n - 1);
    el.querySelectorAll("img").forEach((im, i) => { im.style.opacity = i === k ? 1 : 0; });
  },
  clock(t, o) {
    const el = $("#" + o.id), x = p(t, o.s, o.s + 0.3);
    el.style.opacity = (o.s <= 0 ? 1 : eOut(x)).toFixed(3);
    el.style.transform = `scale(${lerp(1.25, 1, eOut(o.s <= 0 ? 1 : x)).toFixed(3)})`;
    const d = el.querySelector(".d");
    if (o.mode === "count") { const v = Math.max(0, 15 - Math.floor(Math.max(0, t - o.s) * 5)); d.textContent = `0:${String(v).padStart(2, "0")}`; }
    else d.innerHTML = `03<span style="opacity:${Math.floor(t * 2) % 2 ? 0.25 : 1}">:</span>00`;
  },
  timeline(t, o) {
    const el = $("#" + o.id), x = p(t, o.s, o.s + 0.3);
    el.style.opacity = (o.s <= 0 ? 1 : eOut(x)).toFixed(3);
    el.querySelector(".fill").style.transform = `scaleX(${(o.s <= 0 ? 1 : eInOut(p(t, o.s, o.s + 0.9))).toFixed(3)})`;
    el.querySelectorAll(".hl").forEach((h, i) => {
      const hs = (o.hl || 99) + i * 0.3, y = p(t, hs, hs + 0.35);
      h.style.opacity = eOut(y).toFixed(3);
      h.style.transform = `scaleY(${lerp(0.2, 1, eBack(y)).toFixed(3)}) translateY(${(-p(t, hs + 0.6, hs + 1.1) * 40).toFixed(1)}px)`;
    });
  },
  vf(t, o) {
    const el = $("#" + o.id), x = p(t, o.s, o.s + 0.4);
    el.style.opacity = eOut(x).toFixed(3);
    el.style.transform = `scale(${lerp(1.3, 1, eOut(x)).toFixed(3)})`;
    el.querySelector(".rec i").style.opacity = Math.floor(t * 2) % 2 ? 0.3 : 1;
    const sec = Math.max(0, Math.floor((t - o.s) * 4));
    el.querySelector(".time").textContent = `00:${String(sec % 60).padStart(2, "0")}`;
  },
  week(t, o) {
    const el = $("#" + o.id);
    el.style.opacity = (o.s <= 0 ? 1 : eOut(p(t, o.s - 0.1, o.s + 0.2))).toFixed(3);
    el.querySelectorAll("i").forEach((c, i) => {
      const a = o.s + 0.1 + i * 0.1, on = o.s <= 0 || t > a;
      c.style.background = on ? "linear-gradient(135deg,#ff2f8e,#ff9c55)" : "transparent";
      c.style.borderColor = on ? "transparent" : "rgba(255,255,255,.3)";
      c.style.transform = `scale(${on && o.s > 0 ? lerp(1.3, 1, eOut(p(t, a, a + 0.2))).toFixed(3) : 1})`;
    });
  },
  post(t, o) {
    const el = $("#" + o.id);
    el.style.opacity = "1";
    el.querySelector(".strike").style.transform = `scaleX(${eInOut(p(t, o.strike, o.strike + 0.3)).toFixed(3)})`;
    el.style.filter = `grayscale(${p(t, o.strike, o.strike + 0.3).toFixed(2)})`;
  },
  thumb(t, o) {
    const el = $("#" + o.id), x = p(t, o.s, o.s + 0.35);
    el.style.opacity = ((o.s <= 0 ? 1 : eOut(x)) * (o.out ? 1 - 0.75 * p(t, o.out, o.out + 0.4) : 1)).toFixed(3);
    const sc = lerp(0.7, 1, eBack(o.s <= 0 ? 1 : x)) * (o.out ? lerp(1, 0.85, p(t, o.out, o.out + 0.4)) : 1);
    el.style.transform = `scale(${sc.toFixed(3)}) rotate(${(o.rot || 0)}deg)`;
  },
  dots(t, o) {
    const el = $("#" + o.id); el.style.opacity = "1";
    el.querySelectorAll("em").forEach((e, i) => { e.style.transform = `scaleX(${eInOut(p(t, o.at[i], o.at[i] + 0.4)).toFixed(3)})`; });
  },
  sticker(t, o) {
    const el = $("#" + o.id), h = o.hit, tau = Math.max(0, t - h);
    const ang = t < h ? -4 * Math.sin(t * 6) : -11 * Math.exp(-2.4 * tau) * Math.cos(8.5 * tau);
    const bounce = t < h ? 0 : -Math.abs(Math.sin(9 * tau)) * 22 * Math.exp(-3.2 * tau);
    el.style.transform = `translateY(${bounce.toFixed(1)}px) rotate(${ang.toFixed(2)}deg)`;
  },
};
