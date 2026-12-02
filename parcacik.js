// ÜRETİLDİ: python3 -I site/motor_uret.py (kaynak: uretken.html). Elle değiştirme.
const TUR = [[[36.91,41.34],[38.35,40.95],[39.51,41.1],[40.37,41.01],[41.55,41.54],[42.62,41.58],[43.58,41.09],[43.75,40.74],[43.66,40.25],[44.4,40.01],[44.79,39.71],[44.11,39.43],[44.42,38.28],[44.23,37.97],[44.77,37.17],[44.29,37.0],[43.94,37.26],[42.78,37.39],[42.35,37.23],[41.21,37.07],[40.67,37.09],[39.52,36.72],[38.7,36.71],[38.17,36.9],[37.07,36.62],[36.74,36.82],[36.69,36.26],[36.42,36.04],[36.15,35.82],[35.78,36.27],[36.16,36.65],[35.55,36.57],[34.71,36.8],[34.03,36.22],[32.51,36.11],[31.7,36.64],[30.62,36.68],[30.39,36.26],[29.7,36.14],[28.73,36.68],[27.64,36.66],[27.05,37.65],[26.32,38.21],[26.8,38.99],[26.17,39.46],[27.28,40.42],[28.82,40.46],[29.24,41.22],[31.15,41.09],[32.35,41.74],[33.51,42.02],[35.17,42.04],[36.91,41.34]],[[27.19,40.69],[26.36,40.15],[26.04,40.62],[26.06,40.82],[26.29,40.94],[26.6,41.56],[26.12,41.83],[27.14,42.14],[28.0,42.01],[28.12,41.62],[28.99,41.3],[28.81,41.05],[27.62,41.0],[27.19,40.69]]];
const CITIES = [[27.14,38.42],[28.98,41.01],[32.86,39.93]]; // İzmir, İstanbul, Ankara

let lang = SITE.dil;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- content (site) ---------- */
let sections = [];
function render(){
  SITE.render(lang);
  sections = [...document.querySelectorAll("section[data-scene]")];
  document.getElementById("rail").innerHTML = sections.map(s => {
    const h = s.querySelector("h1,h2"); return `<a href="#${s.id}" aria-label="${h ? h.textContent : s.id}"></a>`;
  }).join("");
}

/* ---------- the field ---------- */
const cv = document.getElementById("field"), ctx = cv.getContext("2d");
const COLORS = ["rgba(236,230,218,.45)","rgba(236,230,218,.95)","rgba(255,107,44,.5)","#ff6b2c","rgba(150,155,147,.28)","rgba(150,155,147,.62)"];
const LABEL_INK = ["#ece6da", "#ff6b2c", "#8d918a"];
let W = 0, H = 0, DPR = 1, N = 0, P = [], BUILT = {}, ORDER = [];
const mouse = { x:-1e4, y:-1e4, down:false, inside:false };
const phone = () => W < 860;

function rng(seed){ return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const gauss = r => { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const clamp = x => Math.min(1, Math.max(0, x));
const ease = x => 1 - Math.pow(1 - clamp(x), 3);

function region(full){
  if (phone()) return { x:16, y:H * .1, w:W - 32, h:H * .34 };
  if (full) return { x:W * .04, y:H * .12, w:W * .92, h:H * .5 };
  return { x:W * .5, y:H * .14, w:W * .44, h:H * .58 };
}

function textPts(lines, R){
  const c = document.createElement("canvas"), g = c.getContext("2d");
  c.width = Math.ceil(R.w); c.height = Math.ceil(R.h);
  let size = R.h / lines.length * 1.05;
  const font = s => `900 ${s}px "Big Shoulders Display", Impact, sans-serif`;
  g.font = font(size);
  const widest = Math.max(...lines.map(l => g.measureText(l).width));
  if (widest > R.w) size *= R.w / widest;
  g.font = font(size); g.textBaseline = "top"; g.fillStyle = "#fff";
  const lh = size * .86, y0 = (R.h - lh * lines.length) / 2;
  lines.forEach((l, i) => g.fillText(l, 0, y0 + i * lh));
  const img = g.getImageData(0, 0, c.width, c.height).data, out = [];
  const step = Math.max(2, Math.round(Math.sqrt(R.w * R.h * .3 / N)));
  for (let y = 0; y < c.height; y += step) for (let x = 0; x < c.width; x += step)
    if (img[(y * c.width + x) * 4 + 3] > 128) out.push({ x:R.x + x, y:R.y + y, c:0 });
  return out;
}
const inPoly = (x, y, poly) => { let o = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++){ const [xi, yi] = poly[i], [xj, yj] = poly[j];
  if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) o = !o; } return o; };

// Each scene returns points {x,y,c} or {fn(t,sp)->[x,y], c | cf(t,sp)}; sp is how far the reader is into that section (0..1).
// Colour codes: 0 ink, 1 accent, 2 muted, 3 hidden.
const SCENES = {
  giris(){ // ilk ekran: ne yaptığını söyleyen üç kelime; son kelime turuncu
    // telefonda kelimeler çubuk ile ismin arasındaki boşluğa sığar (kısa ekranda isimle çakışmasın)
    const h1 = document.querySelector("#giris h1"), ust = 72, alt = h1 ? h1.getBoundingClientRect().top + scrollY - 28 : H * .45;
    const R = phone() ? { x:W * .06, y:ust, w:W * .88, h:Math.max(80, Math.min(alt - ust, H * .4)) } : { x:W * .5, y:H * .15, w:W * .44, h:H * .52 };
    const satir = METIN[lang].heroKelime, pts = textPts(satir, R);
    const ys = pts.map(p => p.y), y0 = Math.min(...ys), y1 = Math.max(...ys), sinir = y0 + (y1 - y0) * (satir.length - 1) / satir.length;
    pts.forEach(p => { if (p.y >= sinir) p.c = 1; });
    return pts;
  },
  sakin(){ // yoğun içeriğin arkası: seyrek, soluk noktalar
    const r = rng(11), out = [], n = Math.round(N * .22);
    for (let i = 0; i < n; i++) out.push({ x:r() * W, y:r() * H, c:2 });
    return out;
  },
  name(){ return textPts(["ÖMER FIRAT", "GÖZÜTOK"], region(true)); },
  hello(){ return textPts(UI[lang].hello, region(true)); },

  map(){ // Turkey in dots; İzmir → İstanbul → Ankara drawn as the route
    const R = region(), k = Math.cos(39 * Math.PI / 180), lon0 = 25.6, lon1 = 44.9, lat0 = 35.7, lat1 = 42.2;
    const bw = (lon1 - lon0) * k, bh = lat1 - lat0, s = Math.min(R.w / bw, R.h / bh), ox = R.x + (R.w - bw * s) / 2, oy = R.y + (R.h - bh * s) / 2;
    const pr = ([lo, la]) => [ox + (lo - lon0) * k * s, oy + (lat1 - la) * s];
    const out = [], step = Math.max(3, Math.sqrt(bw * s * bh * s * .55 / (N * .7)));
    for (let y = oy; y < oy + bh * s; y += step) for (let x = ox; x < ox + bw * s; x += step){
      const lo = lon0 + (x - ox) / (k * s), la = lat1 - (y - oy) / s;
      if (TUR.some(p => inPoly(lo, la, p))) out.push({ x, y, c:2 });
    }
    const C = CITIES.map(pr), r = rng(3);
    C.forEach(([cx, cy], i) => { for (let j = 0; j < 70; j++){ const a = r() * 6.283, d = Math.sqrt(r()) * (i === 2 ? 11 : 7);
      out.push({ x:cx + Math.cos(a) * d, y:cy + Math.sin(a) * d, c:i === 2 ? 1 : 0 }); }
      out.push({ label:UI[lang].cities[i], x:cx, y:cy - 18 }); });
    const legs = [[C[0], C[1]], [C[1], C[2]]], per = 90;
    legs.forEach(([a, b], li) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - Math.hypot(b[0] - a[0], b[1] - a[1]) * .25;
      for (let j = 0; j < per; j++){ const u = j / per, x = (1 - u) ** 2 * a[0] + 2 * (1 - u) * u * mx + u * u * b[0], y = (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * my + u * u * b[1];
        out.push({ x, y, c:1, cf:(t, sp) => (sp * 2.2 > li + u ? 1 : 3) }); } });
    return out;
  },

  recon(){ // a ledger: usage | match | invoice for 20 products; the mismatched row closes as you scroll
    const R = region(), V = UI[lang].viz, rows = 20, top = R.y + 30, rh = (R.h - 76) / rows, half = R.w * .38, mid = R.x + R.w / 2;
    const r = rng(20), out = [], flag = 6, sp = 3.2, fixedAt = .75;
    for (let i = 0; i < rows; i++){
      const len = half * (.35 + r() * .65), y = top + i * rh + rh / 2, isF = i === flag;
      for (let x = 0; x < len; x += sp) out.push({ x:R.x + half - x, y, c:isF ? 1 : 0 });
      const extra = isF ? half * .3 : 0;
      for (let x = 0; x < len + extra; x += sp)
        out.push(isF && x >= len
          ? { c:1, fn:(t, s) => [R.x + R.w - half + len + (x - len) * (1 - ease((s - .3) / .45)), y] }
          : { x:R.x + R.w - half + x, y, c:isF ? 1 : 0 });
      for (let k = -2; k <= 2; k++){ // "=" between the two sides
        out.push({ x:mid + k * 3, y:y - 2.5, c:isF ? 1 : 2 }, { x:mid + k * 3, y:y + 2.5, c:isF ? 1 : 2 });
      }
      if (isF) for (let k = -3; k <= 3; k++) out.push({ x:mid + k * 1.6, y:y - k * 2.4, c:1, cf:(t, s) => (s < fixedAt ? 1 : 3) }); // the slash of "≠"
    }
    out.push({ label:V.usage, x:R.x + half, y:R.y + 12, align:"right", c:2 },
             { label:V.match, x:mid, y:R.y + 12, c:2 },
             { label:V.invoice, x:R.x + R.w - half, y:R.y + 12, align:"left", c:2 },
             { label:s => V.matched(s < fixedAt ? 19 : 20), x:R.x + half, y:R.y + R.h - 14, align:"right", c:0 },
             { label:s => (s < fixedAt ? V.diff : V.fixed), x:R.x + R.w - half, y:R.y + R.h - 14, align:"left", c:1 });
    return out;
  },

  hours(){ // query logs brought down to a day × hour grid
    const R = region(), V = UI[lang].viz, cols = 24, rows = 7, gx = R.x + 44, gw = R.w - 44, cw = gw / cols, ch = Math.min((R.h - 70) / rows, cw * 1.6), out = [];
    const oy = R.y + 30 + ((R.h - 70) - ch * rows) / 2, k = phone() ? 2 : 3;
    for (let d = 0; d < rows; d++){
      for (let h = 0; h < cols; h++) for (let a = 0; a < k; a++) for (let b = 0; b < k; b++)
        out.push({ x:gx + h * cw + cw * (.25 + a * .22), y:oy + d * ch + ch * (.25 + b * .22),
                   cf:t => { const s = Math.floor(t * 4) % cols; return s === h ? 1 : (s > h ? 0 : 2); } });
      out.push({ label:V.days[d], x:gx - 12, y:oy + d * ch + ch * .55, align:"right", c:2 });
    }
    [0, 6, 12, 18, 23].forEach(h => out.push({ label:String(h).padStart(2, "0"), x:gx + (h + .5) * cw, y:oy + rows * ch + 20, c:2 }));
    out.push({ label:V.grain, x:gx, y:R.y + 12, align:"left", c:0 }, { label:V.grid, x:gx, y:R.y + R.h - 6, align:"left", c:2 });
    return out;
  },

  tickets(){ // tickets flow from the inbox through topic lanes; two lanes go to automation, the rest to SLA
    const R = region(), V = UI[lang].viz, r = rng(77), out = [], lanes = 6;
    const src = [R.x + R.w * .06, R.y + R.h * .5], auto = [R.x + R.w * .9, R.y + R.h * .22], sla = [R.x + R.w * .9, R.y + R.h * .74];
    const laneY = l => R.y + R.h * (.14 + l * .144), lx0 = R.x + R.w * .34, lx1 = R.x + R.w * .62;
    const bez = (p0, p1, p2, p3, u) => { const v = 1 - u; return v*v*v*p0 + 3*v*v*u*p1 + 3*v*u*u*p2 + u*u*u*p3; };
    const blob = ([cx, cy], n, rad, c) => { for (let j = 0; j < n; j++){ const a = r() * 6.283, d = Math.sqrt(r()) * rad; out.push({ x:cx + Math.cos(a) * d, y:cy + Math.sin(a) * d, c }); } };
    blob(src, 160, 22, 0); blob(auto, 120, 18, 1); blob(sla, 160, 22, 0);
    for (let l = 0; l < lanes; l++) for (let x = lx0; x < lx1; x += 7) out.push({ x, y:laneY(l), c:l < 2 ? 1 : 2 });
    const flow = Math.max(0, N - 440 - lanes * 40);
    for (let j = 0; j < flow; j++){
      const l = Math.floor(r() * lanes), u0 = r(), v = .06 + r() * .05, jit = (r() - .5) * 6, dst = l < 2 ? auto : sla, ly = laneY(l);
      out.push({ c:l < 2 ? 1 : 0, fn:t => { const f = (u0 + t * v) % 1;
        if (f < .35){ const u = f / .35; return [bez(src[0], lx0 - 60, lx0 - 60, lx0, u), bez(src[1], src[1], ly, ly, u) + jit]; }
        if (f < .65){ const u = (f - .35) / .3; return [lx0 + (lx1 - lx0) * u, ly + jit]; }
        const u = (f - .65) / .35; return [bez(lx1, lx1 + 60, dst[0] - 60, dst[0], u), bez(ly, ly, dst[1], dst[1], u) + jit]; } });
    }
    out.push({ label:V.inbox, x:src[0], y:src[1] - 34, c:0 }, { label:V.topics, x:(lx0 + lx1) / 2, y:R.y + R.h * .06, c:2 },
             { label:V.auto, x:auto[0], y:auto[1] - 30, align:"right", c:1 }, { label:V.sla, x:sla[0], y:sla[1] + 40, align:"right", c:0 });
    return out;
  },

  campaign(){ // before | 40 weeks | after, new and existing members, conversion to paid
    const R = region(), V = UI[lang].viz, r = rng(40), out = [], ax = R.y + R.h * .86, z0 = R.x + R.w * .16, z1 = R.x + R.w * .78, weeks = 40;
    for (let x = R.x; x < R.x + R.w; x += 4) out.push({ x, y:ax, c:2 });
    for (let w = 0; w < weeks; w++){
      const x = z0 + (w + .5) * (z1 - z0) / weeks, show = (t, sp) => sp * 1.5 * weeks > w;
      for (let k = 1; k <= 3; k++) out.push({ x, y:ax - k * 4, c:0, cf:(t, sp) => (show(t, sp) ? 0 : 3) });
      out.push({ x, y:ax - 18, c:1, cf:(t, sp) => (show(t, sp) ? 1 : 3) });
    }
    for (const x of [z0, z1]) for (let y = R.y + R.h * .08; y < ax; y += 6) out.push({ x, y, c:2 });
    const lanes = [R.y + R.h * .34, R.y + R.h * .6], paid = [R.x + R.w * .93, R.y + R.h * .12];
    const n = Math.max(0, N - out.length - 160);
    for (let j = 0; j < n; j++){
      const lane = j % 2, y0 = lanes[lane] + gauss(r) * 7, u0 = r(), v = .03 + r() * .025, converts = r() < .28;
      out.push({ c:converts ? 1 : (lane ? 2 : 0), fn:t => { const f = (u0 + t * v) % 1, x = R.x + f * R.w;
        if (!converts || x < z1) return [x, y0];
        const u = clamp((x - z1) / (paid[0] - z1)); return [z1 + (paid[0] - z1) * u, y0 + (paid[1] - y0) * ease(u)]; } });
    }
    for (let j = 0; j < 160; j++){ const a = r() * 6.283, d = Math.sqrt(r()) * 16; out.push({ x:paid[0] + Math.cos(a) * d, y:paid[1] + Math.sin(a) * d, c:1 }); }
    out.push({ label:V.before, x:(R.x + z0) / 2, y:ax + 22, c:2 }, { label:V.during, x:(z0 + z1) / 2, y:ax + 22, c:0 }, { label:V.after, x:(z1 + R.x + R.w) / 2, y:ax + 22, c:2 },
             { label:V.fresh, x:R.x, y:lanes[0] - 16, align:"left", c:0 }, { label:V.existing, x:R.x, y:lanes[1] - 16, align:"left", c:2 },
             { label:V.paid, x:paid[0], y:paid[1] - 26, align:"right", c:1 }, { label:V.free, x:(z0 + z1) / 2, y:ax - 30, c:1 });
    return out;
  },

  agents(){ // 10 × 10 rings send their reports to two destinations
    const R = region(), V = UI[lang].viz, n = 10, gw = R.w * .56, cell = Math.min(gw, R.h - 40) / n, ox = R.x, oy = R.y + 30 + (R.h - 40 - cell * n) / 2, r = rng(100), out = [];
    const per = Math.max(5, Math.floor(N * .55 / 100)), centers = [];
    for (let i = 0; i < 100; i++){
      const cx = ox + (i % n + .5) * cell, cy = oy + (Math.floor(i / n) + .5) * cell, rad = cell * .34, spd = .3 + r() * 1.4, dir = r() < .5 ? -1 : 1;
      centers.push([cx, cy]);
      for (let j = 0; j < per; j++){ const a0 = j / per * 6.283;
        out.push({ c:j / per < .78 ? 0 : 1, fn:t => [cx + Math.cos(a0 + t * spd * dir) * rad, cy + Math.sin(a0 + t * spd * dir) * rad] }); }
    }
    const dests = [[R.x + R.w * .93, R.y + R.h * .3], [R.x + R.w * .93, R.y + R.h * .72]];
    dests.forEach(([dx, dy], k) => { for (let j = 0; j < 120; j++){ const a = r() * 6.283, d = Math.sqrt(r()) * 16; out.push({ x:dx + Math.cos(a) * d, y:dy + Math.sin(a) * d, c:k ? 1 : 0 }); } });
    const flow = Math.max(0, N - out.length);
    for (let j = 0; j < flow; j++){
      const [sx, sy] = centers[Math.floor(r() * 100)], k = r() < .7 ? 0 : 1, [dx, dy] = dests[k], u0 = r(), v = .08 + r() * .08;
      out.push({ c:2, fn:t => { const f = (u0 + t * v) % 1, e = f * f; return [sx + (dx - sx) * f, sy + (dy - sy) * e]; } });
    }
    out.push({ label:V.agents, x:ox, y:R.y + 12, align:"left", c:0 },
             { label:V.internal, x:dests[0][0], y:dests[0][1] - 28, align:"right", c:0 },
             { label:V.external, x:dests[1][0], y:dests[1][1] - 28, align:"right", c:1 });
    return out;
  },

  tidy(){ // scattered records settle into rows as you scroll
    const R = region(), V = UI[lang].viz, r = rng(21), cols = 40, rows = Math.max(1, Math.floor(N / cols)), out = [];
    const top = R.y + 30, h = R.h - 30;
    for (let i = 0; i < cols * rows; i++){
      const gx = R.x + (i % cols + .5) * R.w / cols, gy = top + (Math.floor(i / cols) + .5) * h / rows, sx = R.x + r() * R.w, sy = top + r() * h;
      out.push({ c:i % cols === 0 ? 1 : 0, fn:(t, sp) => { const e = ease((sp - .05) / .5); return [sx + (gx - sx) * e, sy + (gy - sy) * e]; } });
    }
    out.push({ label:s => (s < .4 ? V.messy : V.clean), x:R.x, y:R.y + 12, align:"left", c:0 });
    return out;
  },

  graph(){ // ticket → LLM → MCP → Oracle, with vault and log
    const R = region(), g = UI[lang].graph, out = [], r = rng(5);
    const nodes = { ticket:[.08,.16], llm:[.4,.38], mcp:[.64,.62], db:[.92,.86], vault:[.9,.24], log:[.22,.84] };
    const xy = k => [R.x + nodes[k][0] * R.w, R.y + nodes[k][1] * R.h];
    const edges = [["ticket","llm"],["llm","mcp"],["mcp","db"],["vault","mcp"],["llm","log"],["mcp","llm"]];
    const rad = Math.min(R.w, R.h) * (phone() ? .07 : .06);
    Object.keys(nodes).forEach(k => { const [cx, cy] = xy(k), big = k === "llm" || k === "mcp" ? 1.35 : 1;
      for (let j = 0; j < 90; j++){ const a = j / 90 * 6.283, rr = rad * big * Math.sqrt(r());
        out.push({ x:cx + Math.cos(a) * rr, y:cy + Math.sin(a) * rr, c:k === "mcp" ? 1 : 0 }); }
      out.push({ label:g[k], x:cx, y:cy - rad * big - 12 }); });
    const per = Math.floor(Math.max(0, N - 560) / edges.length);
    edges.forEach(([a, b], ei) => { const [x1, y1] = xy(a), [x2, y2] = xy(b), off = ei === 5 ? 10 : (ei === 1 ? -10 : 0);
      for (let j = 0; j < per; j++){ const u = r(), v = .05 + r() * .12;
        out.push({ c:2, fn:t => { const f = (u + t * v) % 1; return [x1 + (x2 - x1) * f + off, y1 + (y2 - y1) * f + off]; } }); } });
    return out;
  },

  bell(){ // a normal histogram that fills as you scroll
    const R = region(), cols = phone() ? 41 : 61, gap = R.w / cols, out = [], r = rng(7);
    const per = Math.floor(R.h / gap * 1.6), dy = R.h / per;
    for (let i = 0; i < cols; i++){
      const h = Math.exp(-Math.pow((i - (cols - 1) / 2) / (cols / 7.5), 2) / 2), n = Math.round(h * per), x = R.x + i * gap + gap / 2 + (r() - .5) * gap * .25;
      for (let j = 0; j < n; j++) out.push({ c:i === (cols - 1) / 2 ? 1 : 0, fn:(t, sp) => [x, R.y + R.h - j * dy * .62 * ease(.15 + sp * 1.4)] });
    }
    return out;
  }
};

let LABELS = {};
function buildAll(){
  BUILT = {}; LABELS = {};
  ORDER = sections.map(s => s.dataset.scene);
  for (const name of new Set(ORDER)){
    const r = rng(name.length * 977 + name.charCodeAt(0)), list = SCENES[name]();
    LABELS[name] = list.filter(p => p.label);
    const shape = list.filter(p => !p.label);
    for (let i = shape.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [shape[i], shape[j]] = [shape[j], shape[i]]; }
    BUILT[name] = shape;
  }
}
function resize(){
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR;
  N = phone() ? 1300 : 2400;
  const r = rng(42);
  while (P.length < N) P.push({ x:r() * W, y:r() * H, vx:0, vy:0, z:r(), lag:r(), ph:r() * 6.283 });
  P.length = N;
  buildAll();
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = "#0c0d0c"; ctx.fillRect(0, 0, W, H);
}

// Where the reader is: a float position along the sections, plus how far into each section they are.
function readScroll(){
  let f = 0; const sp = [];
  sections.forEach((s, i) => {
    const b = s.getBoundingClientRect();
    if (i > 0) f += clamp((H * .9 - b.top) / (H * .55));
    sp[i] = clamp((H * .75 - b.top) / Math.max(H * .6, b.height * .6));
  });
  return { f, sp };
}
let lastRail = -1;
function frame(now){
  const t = reduce ? 0 : now / 1000, { f, sp } = readScroll();
  const i = Math.min(Math.floor(f), ORDER.length - 1), j = Math.min(i + 1, ORDER.length - 1);
  let m = f - i; if (reduce) m = m < .5 ? 0 : 1;
  const A = BUILT[ORDER[i]], B = BUILT[ORDER[j]], sa = reduce ? 1 : sp[i], sb = reduce ? 1 : sp[j];
  if (!A || !B){ requestAnimationFrame(frame); return; }

  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.fillStyle = reduce ? "#0c0d0c" : "rgba(12,13,12,.34)"; // the low alpha leaves short trails
  ctx.fillRect(0, 0, W, H);
  const groups = [[], [], [], [], [], []], nx = mouse.inside ? mouse.x / W - .5 : 0, ny = mouse.inside ? mouse.y / H - .5 : 0;
  for (let n = 0; n < N; n++){
    const p = P[n], qa = A[n % A.length], qb = B[n % B.length];
    const [ax, ay] = qa.fn ? qa.fn(t, sa) : [qa.x, qa.y];
    const [bx, by] = qb.fn ? qb.fn(t, sb) : [qb.x, qb.y];
    const mm = reduce ? m : clamp((m - p.lag * .3) / .7);           // particles leave one after another
    let tx = ax + (bx - ax) * mm, ty = ay + (by - ay) * mm;
    const c = mm < .5 ? (qa.cf ? qa.cf(t, sa) : qa.c) : (qb.cf ? qb.cf(t, sb) : qb.c);
    if (reduce){ p.x = tx; p.y = ty; }
    else {
      tx += Math.sin(t * .9 + p.ph) * 1.1 + nx * (p.z - .5) * 26;  // breathing, and depth when the pointer moves
      ty += Math.cos(t * .7 + p.ph) * 1.1 + ny * (p.z - .5) * 26;
      p.vx = (p.vx + (tx - p.x) * .065) * .8; p.vy = (p.vy + (ty - p.y) * .065) * .8;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (mouse.down){ if (d2 < 260 * 260){ const f2 = .9 / Math.sqrt(d2 + 40); p.vx -= dx * f2; p.vy -= dy * f2; } }
      else if (d2 < 110 * 110){ const f2 = (1 - d2 / 12100) * 7 / Math.sqrt(d2 + 1); p.vx += dx * f2; p.vy += dy * f2; }
      p.x += p.vx; p.y += p.vy;
    }
    if (c !== 3) groups[c * 2 + (p.z > .55 ? 1 : 0)].push(p);
  }
  const big = phone() ? 1.9 : 2.3, small = phone() ? 1.2 : 1.4;
  groups.forEach((g, k) => { ctx.fillStyle = COLORS[k]; const s = k % 2 ? big : small; for (const p of g) ctx.fillRect(p.x, p.y, s, s); });

  const la = 1 - Math.min(1, Math.abs(m - Math.round(m)) * 3), near = m < .5 ? i : j, labs = LABELS[ORDER[near]], ls = reduce ? 1 : sp[near];
  if (labs.length && la > 0){
    ctx.globalAlpha = la; ctx.font = `700 ${phone() ? 12 : 14}px "Familjen Grotesk", system-ui, sans-serif`;
    labs.forEach(l => { ctx.fillStyle = LABEL_INK[l.c || 0]; ctx.textAlign = l.align || "center";
      ctx.fillText(typeof l.label === "function" ? l.label(ls) : l.label, l.x, l.y); });
    ctx.globalAlpha = 1;
  }
  const cur = Math.round(f);
  if (cur !== lastRail){ lastRail = cur; document.querySelectorAll("#rail a").forEach((a, k) => a.setAttribute("aria-current", k === cur)); if (SITE.altyazi) SITE.altyazi(cur); }
  if (!reduce) requestAnimationFrame(frame);
}
const redraw = () => { if (reduce) requestAnimationFrame(frame); };

addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.inside = true; }, { passive:true });
document.addEventListener("pointerleave", () => { mouse.inside = false; mouse.down = false; mouse.x = mouse.y = -1e4; });
addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button === 0 && !e.target.closest("a,button")) mouse.down = true; });
addEventListener("pointerup", e => {
  if (mouse.down){ // let go: a burst outward from the pointer
    for (const p of P){ const dx = p.x - e.clientX, dy = p.y - e.clientY, d = Math.hypot(dx, dy) + 1; if (d < 300){ const k = (300 - d) / 300 * 14 / d; p.vx += dx * k; p.vy += dy * k; } }
  }
  mouse.down = false;
  if (e.pointerType !== "mouse"){ mouse.x = mouse.y = -1e4; mouse.inside = false; }
});
addEventListener("scroll", redraw, { passive:true });
addEventListener("resize", () => { resize(); redraw(); });
SITE.dilDegis = l => { lang = l; SITE.dil = l; render(); buildAll(); redraw(); };

document.documentElement.classList.add("live");
render();
(document.fonts ? document.fonts.load('900 100px "Big Shoulders Display"').catch(() => {}) : Promise.resolve()).then(() => {
  resize(); requestAnimationFrame(frame);
});
