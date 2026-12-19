/* AI by Hand: a small "video" player for numeric walk-throughs.
   A reel is { id, sid, ch:[chapterIds], title, hook, make(r) → steps[], quiz(r) → {q, ans, tol?, how}, fixed? }.
   A step is { say, rows:[[block…]…], calc?, ms? }. Blocks come from the BH.* builders below.
   Every number on screen is computed in make(), never typed in, so "New numbers" stays correct. */
(function () {
  "use strict";
  const REELS = window.REELS = [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- numbers
  const n2 = (x, d = 2) => { if (typeof x !== "number") return String(x); const v = Math.round(x * 10 ** d) / 10 ** d; return String(Object.is(v, -0) ? 0 : v).replace("-", "−"); };
  const par = x => x < 0 ? `(${n2(x)})` : n2(x);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const T = M => M[0].map((_, j) => M.map(r => r[j]));
  const mul = (A, B) => A.map(r => T(B).map(c => dot(r, c)));
  const softmax = v => { const m = Math.max(...v), e = v.map(x => Math.exp(x - m)), s = e.reduce((a, b) => a + b, 0); return e.map(x => x / s); };
  const sum = v => v.reduce((a, b) => a + b, 0);
  const dotStr = (a, b) => a.map((x, i) => `${par(x)}·${par(b[i])}`).join(" + ");
  function rng(seed) { let s = (seed >>> 0) || 1; const f = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; for (let i = 0; i < 5; i++) f();
    return { f, int: (a, b) => a + Math.floor(f() * (b - a + 1)), pick: a => a[Math.floor(f() * a.length)], mat: (m, n, a, b) => Array.from({ length: m }, () => Array.from({ length: n }, () => a + Math.floor(f() * (b - a + 1)))) }; }

  // ---------- blocks
  /* M: matrix. o = { c: ink class, hl: ["r,c"], row, col, show: cells filled so far, heat: "img"|"p", rl, cl, d } */
  const M = (k, name, data, o = {}) => {
    const R = data.length, C = data[0].length, hl = new Set(o.hl || []); let h = "", i = 0;
    const flat = data.flat().filter(x => typeof x === "number"), mx = Math.max(...flat.map(Math.abs), 1e-9);
    if (o.cl) { if (o.rl) h += "<i></i>"; h += o.cl.map(x => `<i class="lb">${esc(x)}</i>`).join(""); }
    data.forEach((r, a) => { if (o.rl) h += `<i class="lb r">${esc(o.rl[a])}</i>`; r.forEach((v, b) => {
      const on = o.show === undefined || i < o.show, lit = hl.has(a + "," + b) || o.row === a || o.col === b; let st = "";
      if (on && o.heat === "img") st = `background:rgba(28,42,82,${(.06 + .74 * Math.abs(v) / mx).toFixed(2)});color:${Math.abs(v) / mx > .5 ? "#fff" : "inherit"}`;
      if (on && o.heat === "p") st = `background:rgba(47,91,211,${(.04 + .5 * v).toFixed(2)})`;
      h += `<b class="${lit ? "lit" : ""}${on ? "" : " nil"}" data-id="${k}.${a}.${b}" style="${st}">${on ? esc(n2(v, o.d)) : ""}</b>`; i++; }); });
    let n = 0; const tx = data.map((r, a) => (o.rl ? o.rl[a] + ": " : "") + "[" + r.map(v => o.show === undefined || n++ < o.show ? n2(v, o.d) : "_").join(", ") + "]").join("; ");
    return { k, t: `${name || k}${o.cl ? ` (columns ${o.cl.join(", ")})` : ""} = ${tx}`, html: `<div class="mx ${o.c || "x"}" data-k="${k}">${name ? `<span class="mn">${name}</span>` : ""}<div class="mg ${o.cl || o.rl ? "lab" : ""}" style="grid-template-columns:repeat(${C + (o.rl ? 1 : 0)},auto)">${h}</div></div>` }; };
  const V = (k, name, arr, o) => M(k, name, [arr], o);
  const op = s => ({ t: s, html: `<span class="bop">${s}</span>` });
  const note = (s, c = "") => ({ t: s, html: `<span class="bnote ${c}">${s}</span>` });
  const bars = (k, labels, vals, o = {}) => { const mx = o.max || Math.max(...vals.map(Math.abs), 1e-9); return { k, t: `${o.name || "values"}: ${labels.map((l, i) => l + " " + n2(vals[i])).join(", ")}`, html: `<div class="bbars" data-k="${k}">${o.name ? `<span class="mn">${o.name}</span>` : ""}${vals.map((v, i) => `<div class="${o.hl === i ? "lit" : ""}"><i>${esc(labels[i])}</i><span><u style="width:${Math.max(1, 100 * Math.abs(v) / mx)}%"></u></span><b data-id="${k}.${i}">${n2(v)}</b></div>`).join("")}</div>` }; };
  const svg = (k, w, h, inner) => ({ k, html: `<svg data-k="${k}" class="bsvg" viewBox="0 0 ${w} ${h}" style="width:${w}px;height:${h}px">${inner}</svg>` });
  /* plot: y=f(x) curve with marked points [{x,y?,t,c}] and line segments [[x1,y1,x2,y2,colour]] */
  const plot = (k, o) => { const w = o.w || 290, h = o.h || 150, p = 16, X = x => p + (x - o.x[0]) / (o.x[1] - o.x[0]) * (w - 2 * p), Y = y => h - p - (y - o.y[0]) / (o.y[1] - o.y[0]) * (h - 2 * p); let s = "";
    const y0 = Math.min(h - p, Math.max(p, Y(0))), x0 = Math.min(w - p, Math.max(p, X(0)));
    s += `<path d="M${p} ${y0}H${w - p}M${x0} ${p}V${h - p}" stroke="#9aa3b5" fill="none"/>`;
    if (o.f) { let d = ""; for (let i = 0; i <= 80; i++) { const x = o.x[0] + (o.x[1] - o.x[0]) * i / 80; d += (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(o.f(x)).toFixed(1); } s += `<path d="${d}" fill="none" stroke="#2f5bd3" stroke-width="2.5"/>`; }
    (o.seg || []).forEach(g => { s += `<line x1="${X(g[0])}" y1="${Y(g[1])}" x2="${X(g[2])}" y2="${Y(g[3])}" stroke="${g[4] || "#b3261e"}" stroke-width="${g[5] || 2.5}" stroke-linecap="round" ${g[6] ? 'stroke-dasharray="4 5"' : ""}/>`; });
    (o.pts || []).forEach(q => { const y = q.y === undefined ? o.f(q.x) : q.y; s += `<circle cx="${X(q.x)}" cy="${Y(y)}" r="${q.r || 6}" fill="${q.c || "#b3261e"}" stroke="#fff" stroke-width="1.5"/>${q.t ? `<text x="${X(q.x) + (q.dx || 9)}" y="${Y(y) + (q.dy || -8)}">${esc(q.t)}</text>` : ""}`; });
    return svg(k, w, h, s); };

  /* mm: push steps that multiply A·B cell by cell. `detail` cells one at a time, then the rest together. */
  function mm(S, a, b, c, say, o = {}) {
    const C = mul(a.m, b.m), cols = C[0].length, N = C.length * cols, det = Math.min(N, o.detail === undefined ? 3 : o.detail);
    const lay = (n, r, j, calc, text, ms) => S.push({ say: text, calc, ms, rows: [...(o.pre || []), [M(a.k, a.n, a.m, { c: a.c, row: r, rl: a.rl, heat: a.heat }), op("×"), M(b.k, b.n, b.m, { c: b.c, col: j })], [op("="), M(c.k, c.n, C, { c: c.c, show: n, rl: a.rl, hl: r === undefined ? [] : [r + "," + j] })]] });
    lay(0, undefined, undefined, null, say);
    for (let i = 0; i < det; i++) { const r = Math.floor(i / cols), j = i % cols, bc = b.m.map(x => x[j]); lay(i + 1, r, j, `${dotStr(a.m[r], bc)} = <em>${n2(C[r][j])}</em>`, `Row ${r + 1} of ${a.s || a.n} meets column ${j + 1} of ${b.s || b.n}.`, i ? 2300 : 3400); }
    if (det < N) lay(N, undefined, undefined, null, o.rest || "Same move for every other cell: row times column, then add.", 2600);
    return C;
  }

  // ---------- player
  const SPEEDS = [1, 1.5, .6];
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICON = { prev: ic('<path d="M15 5l-7 7 7 7"/>'), next: ic('<path d="M9 5l7 7-7 7"/>'), play: ic('<path class="f" d="M8 5.5v13l10.5-6.5z"/>'), pause: ic('<path d="M9 6v12M15 6v12"/>'),
    shuffle: ic('<path d="M4 7h3c4 0 6 10 10 10h3M4 17h3c1.6 0 2.8-1.6 4-3.600M13.500 9.200C14.500 7.900 15.600 7 17 7h3M17.500 4.500L20 7l-2.500 2.500M17.500 14.500L20 17l-2.500 2.500"/>'), pen: ic('<path d="M5 19l1-4L16 5l3 3L9 18z"/>') };
  function player(host, reel, o = {}) {
    let seed = 0, steps, i = 0, playing = false, t0 = 0, left = 0, raf = 0, sp = 0, quiz = null, dead = false;
    host.className = "bh"; host.style.setProperty("--c", o.color || "#1c2a52");
    host.innerHTML = `<div class="bh-top"><div class="bh-seg"><i></i></div><div class="bh-ttl"><div><b>${esc(reel.title)}</b><span class="bh-n"></span></div></div></div>
      <div class="bh-board" aria-live="off"><div class="bh-fit"></div><button class="bh-tap l" aria-label="Previous step"></button><button class="bh-tap r" aria-label="Next step"></button></div>
      <div class="bh-calc"></div><p class="bh-say" aria-live="polite"></p>
      <div class="bh-ctl"><div class="bh-nav"><button data-a="prev" aria-label="Previous step">${ICON.prev}</button><button data-a="play" class="pri" aria-label="Play">${ICON.play}</button><button data-a="next" aria-label="Next step">${ICON.next}</button><button data-a="sp" class="spd" aria-label="Speed">1×</button></div>
      <div class="bh-act">${reel.fixed ? "" : `<button data-a="new">${ICON.shuffle}<span>Shuffle</span></button>`}<button data-a="quiz">${ICON.pen}<span>Your turn</span></button></div></div>`;
    const $ = s => host.querySelector(s), fit = $(".bh-fit"), board = $(".bh-board"), calc = $(".bh-calc"), say = $(".bh-say"), bar = $(".bh-seg i"), pb = $('[data-a="play"]');
    const build = () => { steps = reel.make(seed ? rng(seed) : null); };
    const dur = s => (s.ms || 1500 + 260 * s.say.split(/\s+/).length) / SPEEDS[sp];
    function scale() { fit.style.transform = "none"; const w = board.clientWidth - 12, h = board.clientHeight - 12, k = Math.min(1.15, w / Math.max(1, fit.scrollWidth), h / Math.max(1, fit.scrollHeight)); fit.style.transform = `scale(${k})`; host.dataset.k = k.toFixed(2); return k; }
    function render(dir = 1) {
      quiz = null; host.classList.remove("quiz"); const s = steps[i], old = {}, rect = {}; fit.style.transform = "none";
      fit.querySelectorAll("[data-id]").forEach(e => old[e.dataset.id] = e.textContent); fit.querySelectorAll("[data-k]").forEach(e => rect[e.dataset.k] = e.getBoundingClientRect());
      fit.innerHTML = s.rows.map(r => `<div class="brow">${r.map(b => b.html).join("")}</div>`).join("");
      const had = Object.keys(rect).length; const fresh = [];
      fit.querySelectorAll("[data-id]").forEach(e => { if (had && e.textContent && old[e.dataset.id] !== e.textContent) { e.classList.add("pop"); fresh.push(e); } });
      if (!reduce) fit.querySelectorAll("[data-k]").forEach(e => { const a = rect[e.dataset.k], b = e.getBoundingClientRect(); if (!a) { e.classList.add("enter"); return; } const dx = a.left - b.left, dy = a.top - b.top; if (Math.abs(dx) + Math.abs(dy) > 2) e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" }); });
      scale();
      calc.innerHTML = s.calc || ""; calc.classList.toggle("on", !!s.calc); say.innerHTML = s.say;
      if (!reduce && s.calc) { calc.classList.remove("wr"); void calc.offsetWidth; calc.classList.add("wr"); const em = calc.querySelector("em"); if (em && fresh.length === 1) fly(em, fresh[0]); }
      $(".bh-n").textContent = `${i + 1} / ${steps.length}`; left = dur(s); t0 = performance.now(); prog(0);
    }
    function fly(from, to) { const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), g = document.createElement("span"); g.className = "bh-fly"; g.textContent = from.textContent; const h = host.getBoundingClientRect(); g.style.left = a.left - h.left + "px"; g.style.top = a.top - h.top + "px"; host.append(g); to.classList.remove("pop"); to.style.color = "transparent";
      const an = g.animate([{ transform: "none", opacity: 0 }, { transform: "translateY(-4px) scale(1.25)", opacity: 1, offset: .35 }, { transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(1)`, opacity: 1 }], { duration: 900 / SPEEDS[sp], easing: "ease-in-out" });
      const end = () => { g.remove(); to.style.color = ""; to.classList.add("pop"); }; an.onfinish = end; an.oncancel = end; }
    const prog = f => { bar.style.width = 100 * (i + f) / steps.length + "%"; };
    function loop(t) { if (!playing || dead) return; if (!host.isConnected) { dead = true; return; } const e = t - t0; if (e >= left) { if (i < steps.length - 1) { i++; render(); } else { pause(); prog(1); done(); return; } } else prog(Math.max(0, e / left)); raf = requestAnimationFrame(loop); }
    function done() { host.classList.add("ended"); if (o.onEnd) o.onEnd(reel); }
    function play() { if (playing) return; if (quiz) { i = 0; render(); } if (host.classList.contains("ended")) { host.classList.remove("ended"); i = 0; render(); } playing = true; pb.innerHTML = ICON.pause; pb.setAttribute("aria-label", "Pause"); left = dur(steps[i]); t0 = performance.now(); raf = requestAnimationFrame(loop); }
    function pause() { playing = false; pb.innerHTML = ICON.play; pb.setAttribute("aria-label", "Play"); cancelAnimationFrame(raf); }
    function go(d) { host.classList.remove("ended"); const was = playing; if (quiz) { i = steps.length - 1; render(); return; } const n = i + d; if (n >= steps.length) { pause(); done(); ask(); return; } i = Math.max(0, n); render(d); if (was) t0 = performance.now(); }
    function ask() { pause(); const q = quiz = reel.quiz(rng(Date.now() % 1e9 + Math.floor(Math.random() * 1e6))); host.classList.add("quiz"); host.classList.remove("ended"); calc.classList.remove("on"); calc.innerHTML = ""; say.innerHTML = "Work it out on paper, then check."; $(".bh-n").textContent = "Your turn";
      fit.style.transform = "none"; fit.innerHTML = `<div class="bh-q"><p>${q.q}</p><div><input inputmode="text" autocomplete="off" aria-label="Your answer" placeholder="?"><button>Check</button></div><p class="bh-a"></p></div>`;
      scale(); const inp = fit.querySelector("input"), out = fit.querySelector(".bh-a"); const chk = () => { const v = parseFloat(inp.value.replace("−", "-")); if (isNaN(v)) { inp.focus(); return; } const ok = Math.abs(v - q.ans) <= (q.tol === undefined ? .011 : q.tol) + 1e-9;
        out.className = "bh-a " + (ok ? "ok" : "no"); out.innerHTML = `<b>${ok ? "✓ Correct" : `✗ It is ${n2(q.ans)}`}</b>${q.how}<button class="again">Another one</button>`; out.querySelector(".again").onclick = ask; inp.disabled = true; fit.querySelector("button").disabled = true; scale(); if (o.onQuiz) o.onQuiz(ok, reel); };
      fit.querySelector("button").onclick = chk; inp.onkeydown = e => { e.stopPropagation(); if (e.key === "Enter") chk(); }; }
    host.querySelector(".bh-tap.l").onclick = () => go(-1); host.querySelector(".bh-tap.r").onclick = () => go(1);
    host.querySelectorAll(".bh-ctl button").forEach(b => b.onclick = () => { const a = b.dataset.a; if (a === "prev") go(-1); if (a === "next") go(1); if (a === "play") playing ? pause() : play(); if (a === "quiz") ask(); if (a === "sp") { sp = (sp + 1) % SPEEDS.length; b.textContent = SPEEDS[sp] + "×"; left = dur(steps[i]); t0 = performance.now(); } if (a === "new") { seed = Math.floor(Math.random() * 1e9) + 1; build(); i = 0; host.classList.remove("ended"); render(); play(); } });
    build(); render(); const ro = new ResizeObserver(() => { scale(); }); ro.observe(board); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!quiz && !dead) scale(); });
    return { play, pause, go, ask, get index() { return i; }, get steps() { return steps; }, set(n) { pause(); i = n; render(); }, destroy() { dead = true; pause(); ro.disconnect(); host.innerHTML = ""; } };
  }
  /* autoplay once when an inline player scrolls into view */
  function inline(host, reel, o) { const p = player(host, reel, o); let seen = false; new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !seen && !reduce) { seen = true; p.play(); } else if (!e.isIntersecting) p.pause(); }), { threshold: .6 }).observe(host); return p; }
  window.BH = { M, V, op, note, bars, svg, plot, mm, n2, par, dot, T, mul, softmax, sum, dotStr, rng, player, inline, reduce, add: r => REELS.push(r), find: id => REELS.find(r => r.id === id), forChapter: c => REELS.filter(r => r.ch.includes(c)) };
})();
