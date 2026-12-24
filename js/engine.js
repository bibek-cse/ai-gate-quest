/* AI GATE Quest: app engine. Plain JS, no build step; works on GitHub Pages or from a local file.
   Flow per chapter: Learn (theory + animations) → Practice (Basic → Intermediate → GATE, endless drill). */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  const app = document.getElementById("app");
  const LEVELS = { 1: "Basic", 2: "Intermediate", 3: "GATE" }, isEse = sid => !!(subj(sid) || {}).ese, lname = (sid, l) => l === 3 && isEse(sid) ? "ESE" : LEVELS[l];
  const LDESC = { 1: "Definitions and core ideas", 2: "Formulas, properties and reasoning", 3: "Exam-style numericals and traps" };
  const ROUND = 8, KEY = "aigq.v1";

  // ---------- storage (this browser only; the app works without it)
  const DEF = { xp: 0, stars: {}, read: {}, reels: {}, vids: {}, streak: 0, last: "", sound: true, answered: 0, right: 0, track: "" };
  function load() { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { return Object.assign({}, DEF); } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  const S = load(); S.read = S.read || {}; S.reels = S.reels || {}; S.vids = S.vids || {}; if (!S.track) S.track = Object.keys(S.stars).length ? "cse" : "ece";
  function touchDay() { const d = new Date().toISOString().slice(0, 10); if (S.last === d) return; const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10); S.streak = S.last === y ? S.streak + 1 : 1; S.last = d; save(); }
  const playerLevel = xp => Math.floor(Math.sqrt(xp / 60)) + 1, levelFloor = L => 60 * (L - 1) * (L - 1);

  // ---------- random
  function RNG(seed) { let s = (seed >>> 0) || 1; return { next() { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }, int(a, b) { return a + Math.floor(this.next() * (b - a + 1)); }, pick(a) { return a[Math.floor(this.next() * a.length)]; } }; }
  let seedCounter = Date.now() % 1e9; const rng = () => RNG(++seedCounter * 2654435761);
  function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // ---------- sound cues (toggle on the home page)
  let ac = null;
  function tone(fs, dur = .12, type = "triangle", gap = .09, vol = .07) { if (!S.sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    fs.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; const t = ac.currentTime + i * gap; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + .02); }); } catch (e) { } }
  const sfx = { ok: () => tone([660, 880]), no: () => tone([220, 165], .18, "sine", .1, .06), star: () => tone([523, 659, 784, 1047], .18, "triangle", .12) };

  // ---------- helpers
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = s => esc(s).split("```").map((p, i) => i % 2 ? `<pre class="qcode">${p.replace(/^\n/, "").replace(/\n$/, "")}</pre>` : p.replace(/`([^`\n]+)`/g, '<code class="k">$1</code>').replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^A-Za-z_])([A-Za-z]{1,2}|[ηαβλφωθσεμτρ])_([A-Za-z0-9]{1,6})(?![A-Za-z0-9_])/g, "$1$2<sub>$3</sub>").replace(/\n/g, "<br>")).join("");
  const subj = id => SUBJECTS.find(s => s.id === id);
  const chapters = sid => (window.QBANK && QBANK[subj(sid).bank]) || [];
  const starKey = (sid, ch, l) => `${sid}/${ch}/${l}`, starsOf = (sid, ch, l) => S.stars[starKey(sid, ch, l)] || 0;
  const starStr = n => "★".repeat(n) + "☆".repeat(3 - n);
  function view(html) { app.innerHTML = html; window.scrollTo(0, 0); }
  function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 1800); }
  const appbar = (left, right = "") => `<header class="appbar"><div class="in">${left}<span class="spacer"></span>${right}</div><div class="readbar"><i id="rb"></i></div></header>`;
  const brand = `<span class="brand"><i>Q</i>GATE &amp; ESE Quest</span>`;
  function katexIn(el) { if (window.renderMathInElement) { try { renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false }); } catch (e) { } } }

  // ---------- questions
  function fromBank(e) { const [lvl, q, opts, ans, what, why, how, trap] = e; const order = shuffle(opts.map((_, i) => i), rng());
    return { lvl, q, opts: order.map(i => opts[i]), ans: order.indexOf(ans), what, why, how, trap }; }
  function fromGen(name, o0) { const g = GEN[name], o = o0 || g.make(rng()); const q = { lvl: g.lvl, q: o.q, what: o.what, why: o.why, how: o.how, trap: o.trap, gen: true };
    if (o.type) q.type = o.type; else q.type = o.opts ? "fact" : "num";
    if (o.opts) { const order = shuffle(o.opts.map((_, i) => i), rng()); q.opts = order.map(i => o.opts[i]); q.ans = order.indexOf(o.ans); } else { q.opts = null; q.ans = o.ans; q.tol = o.tol || 0; } return q; }
  /* ESE subjects: every question is a four-option MCQ, as in the real paper */
  function asEse(q, r) { if (!q.opts) { const m = ESEFORM.num({ ans: q.ans, u: q.u, d: q.d }, r); q.opts = m.opts; q.ans = m.ans; q.type = "num"; } return q; }
  const tag = (q, sid, ch, lvl) => { q.sid = sid; q.cid = ch.id; q.lvl = lvl || q.lvl; q.type = q.type || (/\d/.test(String(q.opts && q.opts[q.ans])) && /\d/.test(q.q) ? "num" : "fact"); return q; };
  const fromForm = (f, lvl) => { if (!f) return null; const q = { lvl, what: "", why: "", ...f }; if (!f.fixed) { const o = shuffle(f.opts.map((_, i) => i), rng()); q.opts = o.map(i => f.opts[i]); q.ans = o.indexOf(f.ans); } return q; };
  function make(kind, sid, ch, lvl, r) { const F = window.FACTS && FACTS[ch.id];
    if (kind === "q") { const L = ch.qs.filter(e => e[0] === lvl); return L.length ? tag(fromBank(r.pick(L)), sid, ch, lvl) : null; }
    if (kind === "gen") { const g = (ch.gens || []).filter(n => GEN[n]); if (!g.length) return null; const n = r.pick(g), o = GEN[n].make(r), q = fromGen(n, o); q.u = o.u; q.d = o.d; return tag(isEse(sid) ? asEse(q, r) : q, sid, ch, lvl); }
    if (!F) return null; const f = kind === "stmt" ? ESEFORM.stmt(F, r, lvl === 3 ? r.pick([3, 4]) : 3) || ESEFORM.stmt(F, r, 3) : kind === "many" ? ESEFORM.stmt(F, r, 3, 1) : ESEFORM[kind](F, r); return f && tag(fromForm(f, lvl), sid, ch, lvl); }
  const MIX = { 1: ["q", "q", "q", "q", "pick", "match", "gen", "pick"], 2: ["q", "q", "q", "gen", "gen", "gen", "stmt", "pick"], 3: ["q", "q", "stmt", "ar", "stmt", "gen", "many", "q"] };
  const oneQ = (sid, ch, lvl, r) => isEse(sid) ? make(r.pick(MIX[lvl]), sid, ch, lvl, r) || make("q", sid, ch, lvl, r) : make(r.next() < .7 ? "q" : "gen", sid, ch, lvl, r);
  function eseRound(sid, ch, lvl) { const r = rng(), out = [], seen = new Set(), add = q => { if (!q || seen.has(q.q)) return false; seen.add(q.q); out.push(q); return true; };
    const pool = shuffle(ch.qs.filter(e => e[0] === lvl), r); MIX[lvl].forEach(k => add(k === "q" ? pool.length ? tag(fromBank(pool.pop()), sid, ch, lvl) : null : make(k, sid, ch, lvl, r)));
    for (let g = 0; out.length < ROUND && g < 60; g++) add(make(r.pick(["gen", "stmt", "pick", "gen", "match"]), sid, ch, lvl, r)); return shuffle(out, r).slice(0, ROUND); }
  function buildRound(ch, lvl, sid) { if (isEse(sid)) return eseRound(sid, ch, lvl); const r = rng(), hand = shuffle(ch.qs.filter(e => e[0] === lvl), r).map(fromBank);
    const gens = (ch.gens || []).filter(n => GEN[n]), atL = gens.filter(n => GEN[n].lvl === lvl), pool = atL.length ? atL : gens; const extra = [];
    for (let i = 0; i < ROUND - hand.length && pool.length; i++) { const q = fromGen(pool[i % pool.length]); q.lvl = lvl; extra.push(q); }
    return shuffle(hand.concat(extra), r).slice(0, ROUND).map(q => tag(q, sid, ch, lvl)); }

  // ================= VIDEOS + BY HAND (shared pieces)
  const colorOf = sid => (subj(sid) || {}).color || "#1c2a52";
  const clock = s => { if (!s) return ""; const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? `${h} h ${m} min` : s < 600 ? `${m}:${String(s % 60).padStart(2, "0")}` : `${m} min`; };
  const videoCard = ([id, ch, title, sec]) => `<div class="vid ${S.vids[id] ? "seen" : ""}" data-v="${id}"><button class="vthumb" aria-label="Play ${esc(title)}"><img loading="lazy" alt="" onerror="this.remove()" src="https://i.ytimg.com/vi/${id}/hqdefault.jpg"><span class="vplay"></span>${sec ? `<span class="vlen">${clock(sec)}</span>` : ""}</button>
    <div class="vmeta"><b>${esc(title)}</b><span>${esc(ch)}${S.vids[id] ? " · ✓ opened" : ""}</span><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Open on YouTube</a></div></div>`;
  function bindVideos(root) { root.querySelectorAll(".vid").forEach(v => { const b = v.querySelector(".vthumb"); if (!b) return; b.onclick = () => { const id = v.dataset.v, pl = v.dataset.pl; root.querySelectorAll(".vframe").forEach(f => f.remove()); root.querySelectorAll(".vthumb").forEach(x => x.hidden = false);
      const f = document.createElement("div"); f.className = "vframe"; f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${pl ? "videoseries?list=" + pl + "&" : id + "?"}autoplay=1&rel=0&playsinline=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; b.hidden = true; b.after(f); if (id) S.vids[id] = 1; save(); }; }); }
  const listCard = ([id, ch, title, n, v]) => `<div class="vid" data-pl="${id}"><button class="vthumb" aria-label="Play playlist ${esc(title)}">${v ? `<img loading="lazy" alt="" onerror="this.remove()" src="https://i.ytimg.com/vi/${v}/hqdefault.jpg">` : ""}<span class="vplay"></span><span class="vlen">${n} videos</span></button>
    <div class="vmeta"><b>${esc(title)}</b><span>${esc(ch)}</span><a href="https://www.youtube.com/playlist?list=${id}" target="_blank" rel="noopener">Open playlist on YouTube</a></div></div>`;
  const reelOpts = r => ({ color: colorOf(r.sid), onEnd: x => { if (!S.reels[x.id]) { S.reels[x.id] = 1; S.xp += 5; save(); toast("+5 XP · reel finished"); } }, onQuiz: (ok, x) => { if (ok) { sfx.ok(); S.xp += 5; S.reels[x.id] = 2; } else sfx.no(); save(); } });
  const reelTile = r => `<button class="rtile" data-r="${r.id}" style="--c:${colorOf(r.sid)}"><span class="rk">${S.reels[r.id] === 2 ? "✓ solved" : S.reels[r.id] ? "✓ watched" : "by hand"}</span><b>${esc(r.title)}</b><span>${esc(r.hook)}</span></button>`;
  const bindTiles = (root, back, list) => root.querySelectorAll("[data-r]").forEach(b => b.onclick = () => feed(b.dataset.r, back, list));

  /* library of all reels */
  function hands() {
    const groups = SUBJECTS.map(s => [s, REELS.filter(r => r.sid === s.id)]).filter(g => g[1].length), done = REELS.filter(r => S.reels[r.id]).length;
    view(`${appbar(`<button class="iconbtn" id="bk" aria-label="Back">←</button>${brand}`, `<span class="pill"><b>${done}</b>/${REELS.length}</span>`)}
      <main class="wrap"><p class="eyebrow">AI by Hand</p><h1>Hard ideas, small numbers</h1>
      <p class="muted" style="margin-top:8px">Each reel works one idea out with tiny matrices you can follow on paper. Shuffle the numbers, watch it again, then solve one yourself.</p>
      ${groups.map(([s, rs]) => `<h2 class="rgh">${esc(s.name)}</h2><div class="rgrid">${rs.map(reelTile).join("")}</div>`).join("")}</main>`);
    document.getElementById("bk").onclick = home; bindTiles(app, hands);
  }

  /* Shorts: full-screen vertical feed of reels, with a short video after every third one */
  function feed(start, back = home, list) {
    window.onscroll = null;
    const seenV = new Set(), vids = list ? [] : Object.entries(window.VIDEOS || {}).flatMap(([c, vs]) => vs.filter(v => v[3] && v[3] <= 330 && !seenV.has(v[0]) && seenV.add(v[0])).map(v => ({ v, c })));
    let rs = list ? list.slice() : start ? REELS.slice() : shuffle(REELS, rng()).sort((a, b) => (S.reels[a.id] || 0) - (S.reels[b.id] || 0)); const vs = shuffle(vids, rng());
    if (start) { const i = rs.findIndex(r => r.id === start); rs = rs.slice(i).concat(rs.slice(0, i)); }
    const items = []; rs.forEach((r, i) => { items.push({ r }); if (i % 3 === 2 && vs.length) items.push(vs.shift()); });
    const where = c => { for (const s of SUBJECTS) { const i = chapters(s.id).findIndex(x => x.id === c); if (i >= 0) return { sid: s.id, name: `${s.name} · Ch ${i + 1}`, title: chapters(s.id)[i].title }; } };
    app.innerHTML = `<div class="feed" id="feed" tabindex="0">${items.map((it, i) => { const w = where(it.r ? it.r.ch[0] : it.c); return `<section class="short" data-i="${i}" style="--c:${colorOf(w.sid)}"><div class="shead"><span>${esc(w.name)}</span></div>${it.r ? `<p class="shook">${esc(it.r.hook)}</p><div class="rhost"></div>` : `<p class="shook">${esc(it.v[2])}</p><div class="svid">${videoCard(it.v)}</div>`}<button class="sgo" data-s="${w.sid}" data-c="${it.r ? it.r.ch[0] : it.c}">Full lesson: ${esc(w.title)} →</button></section>`; }).join("")}</div><button class="fclose" id="fx" aria-label="Close">✕</button>`;
    document.body.classList.add("infeed"); const root = document.getElementById("feed"), ps = {};
    const leave = fn => { io.disconnect(); Object.values(ps).forEach(p => p.destroy()); document.body.classList.remove("infeed"); fn(); };
    const mount = i => { const it = items[i]; if (!it || !it.r || ps[i]) return; ps[i] = BH.player(root.children[i].querySelector(".rhost"), it.r, reelOpts(it.r)); };
    const io = new IntersectionObserver(es => es.forEach(e => { const i = +e.target.dataset.i; if (e.isIntersecting) { mount(i); mount(i + 1); Object.keys(ps).forEach(k => { if (Math.abs(k - i) > 2) { ps[k].destroy(); delete ps[k]; } else if (+k !== i) ps[k].pause(); }); if (ps[i] && !BH.reduce) ps[i].play(); } else { if (ps[i]) ps[i].pause(); const f = e.target.querySelector(".vframe"); if (f) { f.remove(); e.target.querySelector(".vthumb").hidden = false; } } }), { root, threshold: .6 });
    [...root.children].forEach(c => io.observe(c)); bindVideos(root); root.focus({ preventScroll: true });
    document.getElementById("fx").onclick = () => leave(back);
    root.querySelectorAll(".sgo").forEach(b => b.onclick = () => leave(() => chapter(b.dataset.s, b.dataset.c, "learn")));
  }

  // ================= HOME
  let K = null;
  function home() {
    if (!K) K = COACH({ S, save, view, appbar, brand, esc, fmt, subj, chapters, toast, katexIn, rng, shuffle, oneQ, colorOf, home, subject, chapter: (...a) => chapter(...a), startSet: (...a) => startSet(...a), conceptHTML: q => conceptHTML(q) });
    window.onscroll = null;
    touchDay(); const L = playerLevel(S.xp), lo = levelFloor(L), hi = levelFloor(L + 1);
    const T = TRACKS[S.track], card = s => { const chs = QBANK[s.bank] || [], got = chs.reduce((a, c) => a + [1, 2, 3].reduce((b, l) => b + starsOf(s.id, c.id, l), 0), 0), tot = chs.length * 9;
      return `<button class="subj" style="--c:${s.color}" data-s="${s.id}"><span class="g">${esc(s.glyph)}</span><span class="n">${esc(s.name)}</span><span class="m">${chs.length} ch · ${got}/${tot} ★</span><span class="bar6"><i style="width:${tot ? 100 * got / tot : 0}%"></i></span></button>`; };
    const days = Math.ceil((new Date(EXAM.date + "T00:00:00") - new Date()) / 864e5), ece = S.track === "ece", M = S.wrong.length;
    view(`${appbar(brand, `<button class="iconbtn" id="find" aria-label="Search topics">Search</button><button class="iconbtn" id="snd" aria-label="Toggle sound">${S.sound ? "🔊" : "🔇"}</button>`)}
      <main class="wrap"><div class="seg" role="tablist">${Object.entries(TRACKS).map(([k, x]) => `<button role="tab" aria-selected="${k === S.track}" class="${k === S.track ? "on" : ""}" data-tr="${k}">${x.name}</button>`).join("")}</div>
      <section class="hero"><p class="eyebrow">${esc(T.exam)}${days > 0 ? ` · ${days} days to ${esc(EXAM.name)}` : ""}</p><h1>${ece ? "Understand first. Then score." : "Core CS, asked the ESE way"}</h1>
      <p class="muted" style="margin-top:8px">${ece ? "Every chapter: why it exists, easy notes with animation, lectures, then ESE-pattern MCQs." : "UPSC ESE has no separate CSE paper. Core CS is part of Electronics & Telecom Paper II, so these subjects follow that pattern. GATE topics stay below."}</p></section>
      <div class="acts"><button class="fcard dark" id="gosmart"><span class="fm">${S.answered ? "picked for you" : "start here"}</span><b>My assessment</b><span>${S.answered ? "Weak areas, plan and practice" : "24 questions to find your level"}</span></button>
        <button class="fcard" id="gomock"><span class="fm">+2 / −⅔</span><b>Mock test</b><span>25, 75 or 150 questions, timed</span></button>
        <button class="fcard" id="gowhy"><span class="fm">why? why? why?</span><b>Start from zero</b><span>Why a diode, a register, a cache</span></button>
        <button class="fcard" id="goerr"><span class="fm">${M ? M + " waiting" : "none yet"}</span><b>My mistakes</b><span>Get each right twice to clear it</span></button></div>
      ${T.groups.map(([g, ids]) => `<h2 class="rgh">${esc(g)}</h2><div class="subjects">${ids.map(i => card(subj(i))).join("")}</div>`).join("")}
      ${ece ? "" : `<h2 class="rgh">Learn AI visually</h2><div class="feat"><button class="fcard dark" id="goshorts"><span class="fm">[2 1]·[1 3]ᵀ = 5</span><b>Shorts</b><span>Swipe through one-idea animations</span></button><button class="fcard" id="gohands"><span class="fm">softmax(QKᵀ/√d)V</span><b>AI by Hand</b><span>${REELS.length} worked examples with tiny matrices</span></button></div>`}
      <h2 class="rgh">Progress</h2><div class="statgrid"><div class="stat"><small>Level</small><b>${L}</b></div><div class="stat"><small>XP</small><b>${S.xp}</b></div><div class="stat"><small>Day streak</small><b>${S.streak}</b></div><div class="stat"><small>Accuracy</small><b>${S.answered ? Math.round(100 * S.right / S.answered) : 0}%</b></div></div>
      <div class="xpline" title="XP to the next level"><i style="width:${Math.min(100, 100 * (S.xp - lo) / (hi - lo))}%"></i></div>
      <div class="row" style="margin-top:22px"><span class="muted" style="font-size:13.5px">Progress is saved in this browser only.</span><span class="spacer"></span><button class="linkbtn" id="reset">Reset progress</button></div></main>`);
    const on = (id, f) => { const b = document.getElementById(id); if (b) b.onclick = f; };
    app.querySelectorAll("[data-tr]").forEach(b => b.onclick = () => { S.track = b.dataset.tr; save(); home(); }); on("gosmart", K.profile); on("gomock", K.mocks); on("gowhy", () => K.foundations(null, home)); on("goerr", () => M ? K.mistakes(home) : toast("No mistakes saved yet. Start a quiz")); on("find", K.search);
    app.querySelectorAll(".subj").forEach(b => b.onclick = () => { const s = subj(b.dataset.s); s.bank && window.QBANK && QBANK[s.bank] ? subject(s.id) : plan(s); });
    on("goshorts", () => feed()); on("gohands", hands);
    document.getElementById("snd").onclick = () => { S.sound = !S.sound; save(); home(); };
    document.getElementById("reset").onclick = function () { if (this.dataset.armed) { Object.assign(S, { xp: 0, stars: {}, read: {}, reels: {}, vids: {}, answered: 0, right: 0, stat: {}, type: {}, wrong: [], weakb: {}, days: {}, mocks: [] }); save(); K = null; home(); toast("Progress cleared"); } else { this.dataset.armed = 1; this.textContent = "Tap again to erase everything"; } };
  }
  function plan(s) {
    view(`${appbar(`<button class="iconbtn" id="bk" aria-label="Back">←</button>${brand}`)}<main class="wrap">
      <p class="eyebrow">Coming soon</p><h1>${esc(s.name)}</h1>${s.note ? `<p class="muted" style="margin-top:8px">${esc(s.note)}</p>` : ""}
      <div class="sheet"><h3>Planned chapters</h3><ol>${(s.plan || []).map(c => `<li>${esc(c)}</li>`).join("")}</ol></div>
      <p class="muted" style="margin-top:14px">Each chapter will follow the same pattern as Machine Learning: an animated theory lesson, then Basic, Intermediate and GATE quizzes plus an endless drill.</p></main>`);
    document.getElementById("bk").onclick = home;
  }

  // ================= SUBJECT MAP
  function subject(sid) {
    window.onscroll = null; const s = subj(sid), chs = chapters(sid), PL = (window.PLAYLISTS || {})[sid] || [], FV = (window.FULL_VIDEOS || {})[sid] || [];
    const got = chs.reduce((a, c) => a + [1, 2, 3].reduce((b, l) => b + starsOf(sid, c.id, l), 0), 0);
    const list = chs.map((c, i) => { const th = window.THEORY && THEORY[c.id], read = S.read[`${sid}/${c.id}`], st = [1, 2, 3].map(l => starsOf(sid, c.id, l));
      return `<button class="chcard ${st[2] ? "done" : ""}" data-c="${c.id}"><span class="chnum">${i + 1}</span><span><span class="t">${esc(c.title)}</span><span class="b" style="display:block">${esc(c.blurb)}</span>
        <span class="chips">${th ? `<span class="chip ${read ? "ok" : ""}">${read ? "✓ theory read" : `Theory · ${th.mins} min`}</span>` : ""}${BH.forChapter(c.id).length ? `<span class="chip hand">By hand</span>` : ""}${[1, 2, 3].map(l => `<span class="chip">${lname(sid, l)} <span class="s">${starStr(st[l - 1])}</span></span>`).join("")}</span></span></button>`; }).join("");
    view(`${appbar(`<button class="iconbtn" id="bk" aria-label="Back">←</button>${brand}`, `<span class="pill">★ <b>${got}</b>/${chs.length * 9}</span>`)}
      <main class="wrap"><p class="eyebrow">${chs.length} chapters · ${chs.reduce((a, c) => a + c.qs.length, 0)} ${s.ese ? "direct questions + endless ESE-pattern practice" : "questions + endless generated practice"}</p>
      <h1>${esc(s.name)}</h1>${s.note ? `<p class="muted" style="margin-top:8px">${esc(s.note)}</p>` : ""}
      ${s.ese ? `<button class="handcta" id="zero" style="--c:${s.color}"><span class="fm">?</span><span><b>New to this? Start from zero</b><span>Why we need each part, in plain words</span></span><span>→</span></button>` : ""}
      <div class="chlist">${list}</div>
      ${PL.length ? `<h2 class="rgh">Full lecture courses</h2><div class="vids">${PL.map(listCard).join("")}</div>` : ""}
      ${FV.length ? `<h2 class="rgh">${sid === "ml" ? "Start from zero" : FV.every(v => /Pankaj/.test(v[1])) ? "Full lectures by Pankaj Sharma sir" : "One-shot lectures"}</h2><div class="vids">${FULL_VIDEOS[sid].map(videoCard).join("")}</div>` : ""}</main>`);
    bindVideos(app); const z = document.getElementById("zero"); if (z) z.onclick = () => K.foundations(sid, () => subject(sid));
    document.getElementById("bk").onclick = home;
    app.querySelectorAll(".chcard").forEach(b => b.onclick = () => chapter(sid, b.dataset.c, S.read[`${sid}/${b.dataset.c}`] ? "practice" : "learn"));
  }

  // ================= CHAPTER (Learn | Practice)
  function chapter(sid, cid, tab = "learn", anchor) {
    const chs = chapters(sid), idx = chs.findIndex(c => c.id === cid), ch = chs[idx], th = window.THEORY && THEORY[cid], rl = BH.forChapter(cid), vd = (window.VIDEOS || {})[cid] || [], ese = isEse(sid), wk = K.keyList(sid, ch); window.onscroll = null;
    const head = `${appbar(`<button class="iconbtn" id="bk" aria-label="Back to chapters">←</button><span class="brand" style="font-size:14.5px">Ch ${idx + 1} · ${esc(ch.title)}</span>`)}
      <main class="wrap"><p class="eyebrow">Chapter ${idx + 1} of ${chs.length}</p><h1>${esc(ch.title)}</h1><p class="muted" style="margin-top:6px">${esc(ch.blurb)}</p>
      <div class="tabs" role="tablist"><button class="tab ${tab === "learn" ? "on" : ""}" data-t="learn" role="tab">Learn</button>${wk.length ? `<button class="tab ${tab === "why" ? "on" : ""}" data-t="why" role="tab">Why?</button>` : ""}<button class="tab ${tab === "watch" ? "on" : ""}" data-t="watch" role="tab">Watch</button><button class="tab ${tab === "practice" ? "on" : ""}" data-t="practice" role="tab">Practice</button></div>`;
    let body = "";
    if (tab === "why") {
      body = `<p class="muted" style="margin-top:12px">Never seen this topic? Begin here. Guess first, then open.</p><div class="whys">${wk.map(k => K.whyCard(BASICS[k])).join("")}</div><div class="cta"><h2>Now the notes will make sense</h2><p>Read them once, then try the Basic round.</p><button class="btn" id="tolearn">Read the notes →</button></div>`;
    } else if (tab === "learn" && th) {
      body = `${wk.length ? K.chipsHTML(wk, "Foundations for this chapter. Tap any word you are not sure of:") : ""}${rl.length ? `<button class="handcta" id="tohand" style="--c:${colorOf(sid)}"><span class="fm">✎</span><span><b>See it with real numbers</b><span>${esc(rl.map(r => r.title).join(" · "))}</span></span><span>→</span></button>` : ""}<nav class="toc" aria-label="Sections">${th.sections.map((s, i) => `<a href="#sec${i}" data-sec="${i}">${i + 1}. ${esc(s.h)}</a>`).join("")}</nav>
        ${th.sections.map((s, i) => `<section class="tsec reveal" id="sec${i}"><p class="tn">${String(i + 1).padStart(2, "0")}</p><h2>${esc(ese ? s.h.replace("GATE checklist", "Exam checklist") : s.h)}</h2>${s.html}
          ${s.anim ? `<figure class="demo"><div class="anim-host" data-anim="${s.anim}"></div>${s.cap ? `<figcaption>${esc(s.cap)}</figcaption>` : ""}</figure>` : ""}</section>`).join("")}
        <div class="cta reveal" id="endtheory"><h2>Theory done. Time to test it.</h2><p>Start with Basic. Each correct answer is followed by a short What / Why / How card.</p><button class="btn" id="go">Start the Basic quiz →</button></div>`;
    } else if (tab === "watch") {
      body = `${rl.length ? `<h2 class="rgh">By hand</h2>${rl.map(r => `<div class="inreel" data-id="${r.id}"></div>`).join("")}` : ""}
        ${vd.length ? `<h2 class="rgh">Videos</h2><div class="vids">${vd.map(videoCard).join("")}</div>` : ""}
        ${((window.PLAYLISTS || {})[sid] || []).length ? `<h2 class="rgh">Full course</h2><div class="vids">${PLAYLISTS[sid].slice(0, 1).map(listCard).join("")}</div>` : ""}${K.watchHTML(sid, ch)}
        <div class="cta"><h2>Seen enough?</h2><p>Check it with a quick Basic round.</p><button class="btn" id="go">Start the Basic quiz →</button></div>`;
    } else {
      const lv = [1, 2, 3].map(l => { const open = true;
        return `<button class="lvl l${l} ${open ? "" : "locked"}" data-l="${l}"><span class="badge">${lname(sid, l)[0]}</span><span><span class="t">${lname(sid, l)}${l === 3 ? " level" : ""}</span><span class="d" style="display:block">${open ? (ese ? { 1: "Direct concept questions and matching lists", 2: "Numericals with four options, first statement questions", 3: "Statements 1-2-3, Statement (I)/(II), mixed numericals" }[l] : LDESC[l]) : `Locked: earn 1★ in ${LEVELS[l - 1]}`}</span></span><span class="s">${starStr(starsOf(sid, cid, l))}</span></button>`; }).join("");
      body = `${th && !S.read[`${sid}/${cid}`] ? `<div class="callout">Tip: read the theory first. Every quiz question is covered there.</div>` : ""}
        <div class="levels">${lv}<button class="lvl drill" data-d="1"><span class="badge">∞</span><span><span class="t">Endless drill</span><span class="d" style="display:block">${ese ? "Fresh numericals and statement questions, as many as you like" : "Fresh numerical questions with worked solutions, as many as you like"}</span></span><span></span></button></div>
        <p class="muted" style="font-size:13.5px;margin-top:12px">${ROUND} questions per round · 1★ at 50 %, 2★ at 70 %, 3★ at 90 % · ${ese ? "wrong answers cost one third, as in ESE" : "all levels are open: start anywhere"}</p>
        ${ch.lesson ? `<p style="margin-top:10px"><a href="${ch.lesson}">Bonus: the gradient-descent notebook lesson →</a></p>` : ""}`;
    }
    view(head + body + `</main>`);
    document.getElementById("bk").onclick = () => subject(sid);
    app.querySelectorAll(".tab").forEach(b => b.onclick = () => chapter(sid, cid, b.dataset.t));
    if (tab === "why") { K.bindWhy(app); document.getElementById("tolearn").onclick = () => chapter(sid, cid, "learn"); }
    else if (tab === "learn" && th) {
      K.bindChips(app); const art = app.querySelector("main"); katexIn(art);
      const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .08 }) : null;
      app.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));
      app.querySelectorAll(".anim-host").forEach(h => { const f = window.ANIM && ANIM[h.dataset.anim]; if (f) try { f(h); } catch (e) { h.textContent = "Animation could not start in this browser."; } });
      app.querySelectorAll(".toc a").forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById("sec" + a.dataset.sec).scrollIntoView({ behavior: "smooth", block: "start" }); });
      const rb = document.getElementById("rb"); const onScroll = () => { const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); rb.style.width = (100 * p) + "%"; if (p > .97 && !S.read[`${sid}/${cid}`]) { S.read[`${sid}/${cid}`] = true; save(); } };
      window.onscroll = onScroll; onScroll();
      document.getElementById("go").onclick = () => { S.read[`${sid}/${cid}`] = true; save(); startRound(sid, cid, 1); };
      const th2 = document.getElementById("tohand"); if (th2) th2.onclick = () => chapter(sid, cid, "watch");
    } else if (tab === "watch") {
      window.onscroll = null; bindVideos(app); document.getElementById("go").onclick = () => startRound(sid, cid, 1);
      app.querySelectorAll(".inreel").forEach(h => { const r = BH.find(h.dataset.id), d = document.createElement("div"); h.append(d); BH.inline(d, r, reelOpts(r)); });
    } else {
      window.onscroll = null;
      app.querySelectorAll(".lvl[data-l]").forEach(b => b.onclick = () => { if (b.classList.contains("locked")) { toast(`Earn 1★ in ${LEVELS[+b.dataset.l - 1]} first`); return; } startRound(sid, cid, +b.dataset.l); });
      app.querySelector(".lvl[data-d]").onclick = () => startDrill(sid, cid);
    }
  }

  // ================= PLAY
  let R = null;
  function startRound(sid, cid, lvl) { window.onscroll = null; const ch = chapters(sid).find(c => c.id === cid); R = { mode: "round", sid, ch, lvl, list: buildRound(ch, lvl, sid), i: 0, right: 0, combo: 0, xp: 0, wrong: [] }; question(); }
  const drillQ = (sid, ch) => { const r = rng(); if (!isEse(sid)) return (ch.gens || []).length ? tag(fromGen(r.pick(ch.gens)), sid, ch) : null; for (let g = 0; g < 9; g++) { const q = make(r.pick(["gen", "gen", "gen", "stmt", "pick", "many"]), sid, ch, r.pick([2, 3]), r); if (q) return q; } return null; };
  /* a set of ready questions from any chapters (weak areas, mistakes, quick check) */
  function startSet(title, list, back) { if (!list.length) { toast("Nothing to practise here yet"); return; } window.onscroll = null; R = { mode: "set", sid: list[0].sid, ch: { title }, lvl: 0, list, i: 0, right: 0, combo: 0, xp: 0, wrong: [], back }; question(); }
  function startDrill(sid, cid) { window.onscroll = null; const ch = chapters(sid).find(c => c.id === cid); const q0 = drillQ(sid, ch); if (!q0) { toast("No generators for this chapter yet"); return; }
    R = { mode: "drill", sid, ch, lvl: 0, list: [q0], i: 0, right: 0, combo: 0, xp: 0, wrong: [] }; question(); }
  function qbar() { const drill = R.mode === "drill", pct = drill ? 100 : 100 * R.i / R.list.length;
    return `<header class="qbar"><div class="in"><button class="iconbtn" id="quit" aria-label="Leave">✕</button><div class="qprog"><i style="width:${pct}%"></i></div><span>${R.i + 1}/${drill ? "∞" : R.list.length}</span>${R.combo >= 2 ? `<span class="combo">×${R.combo}</span>` : ""}<span>+${R.xp} XP</span></div></header>`; }
  function bindQuit() { document.getElementById("quit").onclick = () => R.mode === "drill" && R.i > 0 ? results() : R.mode === "set" ? R.back() : chapter(R.sid, R.ch.id, "practice"); }
  const tagOf = q => `<span class="qtag l${q.lvl}">${lname(q.sid, q.lvl)}</span>${q.type && K && K.TYPES[q.type] && isEse(q.sid) ? `<span class="qtag ty">${K.TYPES[q.type]}</span>` : ""}${q.gen ? '<span class="qtag gen">new numbers</span>' : ""}`;

  function question() {
    const q = R.list[R.i], ese = isEse(q.sid), cq = R.mode === "set" && q.sid && chapters(q.sid).find(c => c.id === q.cid); R.answered = false; R.t0 = Date.now();
    const body = q.opts ? `<div class="opts">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="L">${"ABCD"[i]}</span><span>${fmt(o)}</span><span class="mk"></span></button>`).join("")}</div>`
      : `<div class="nat"><input id="nat" inputmode="decimal" autocomplete="off" placeholder="your answer" aria-label="Numerical answer"><button class="btn" id="chk">Check</button></div><p class="answerline">Numerical answer type: enter a number.</p>`;
    view(`${qbar()}<main class="wrap"><div class="card slide"><p class="eyebrow">${esc(R.ch.title)}${R.mode === "drill" ? " · endless drill" : cq ? ` · ${esc(cq.title)}` : R.mode === "round" ? ` · ${lname(R.sid, R.lvl)} round` : ""}</p>
      <div style="margin-top:8px">${tagOf(q)}</div><div class="qtext ${q.q.includes("\n") ? "long" : ""}">${fmt(q.q)}</div>${body}<div id="after">${ese ? `<button class="linkbtn" id="skip">Leave blank (0 marks) and see the idea</button>` : ""}</div>${K.extras(q, false)}</div></main>`);
    bindQuit(); K.bindExtras(app, q, false); const sk = document.getElementById("skip"); if (sk) sk.onclick = () => answer(null);
    if (q.opts) app.querySelectorAll(".opt").forEach(b => b.onclick = () => answer(+b.dataset.i));
    else { const inp = document.getElementById("nat"), go = () => { if (inp.value.trim() === "" || isNaN(parseFloat(inp.value))) { toast("Type a number first"); return; } answer(parseFloat(inp.value)); };
      document.getElementById("chk").onclick = go; inp.onkeydown = e => { if (e.key === "Enter") go(); }; inp.focus({ preventScroll: true }); }
  }
  function answer(v) {
    if (R.answered) return; R.answered = true; const q = R.list[R.i]; let ok;
    if (q.opts) { ok = v === q.ans; app.querySelectorAll(".opt").forEach((b, i) => { b.disabled = true; if (i === q.ans) b.classList.add("right"); else if (i === v) b.classList.add("wrong"); }); }
    else { ok = Math.abs(v - q.ans) <= (q.tol || 0) + 1e-9; document.getElementById("nat").disabled = true; document.getElementById("chk").disabled = true; }
    let gain = 0; const skip = v === null; if (skip) { ok = false; R.skip = (R.skip || 0) + 1; app.querySelectorAll(".opt.wrong").forEach(b => b.classList.remove("wrong")); } else { S.answered++; K.record(q, ok, Date.now() - R.t0); }
    if (ok) { R.right++; R.combo++; S.right++; gain = Math.round((10 + (R.combo >= 3 ? 5 : 0)) * (q.lvl === 3 ? 1.5 : 1)); R.xp += gain; S.xp += gain; sfx.ok(); } else { R.combo = 0; R.wrong.push(q); if (!skip) sfx.no(); }
    save();
    const correct = q.opts ? `${"ABCD"[q.ans]}. ${q.opts[q.ans]}` : String(Math.round(q.ans * 1000) / 1000);
    const old = app.querySelector(".help"), oc = app.querySelector(".bchips"); if (old) old.remove(); if (oc) oc.remove();
    document.getElementById("after").innerHTML = `<div class="verdict ${ok ? "ok" : "no"}">${ok ? "✓ Correct" : skip ? "Left blank" : "✗ Not quite"}${gain ? `<span class="xp">+${gain} XP</span>` : ""}</div>
      ${ok ? "" : `<p class="answerline">Correct answer: <b>${fmt(correct)}</b></p>`}<button class="btn accent wide" id="why" style="margin-top:14px">See the concept →</button>`;
    const w = document.getElementById("why"); w.onclick = concept; w.focus({ preventScroll: true }); w.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  function conceptHTML(q) { const old = q.what || q.why, how = q.how || "A direct fact from the notes. Say it aloud once and it stays."; return `${q.what ? `<div class="sec"><p class="k what">WHAT</p><p class="v">${fmt(q.what)}</p></div>` : ""}${q.why ? `<div class="sec"><p class="k why">WHY</p><p class="v">${fmt(q.why)}</p></div>` : ""}
    <div class="sec"><p class="k how">${old ? "HOW" : "WHY"}</p><p class="v ${old || q.type === "num" ? "how" : ""}">${fmt(how)}</p></div>${q.trap ? `<div class="sec"><p class="k trap">TRAP</p><p class="v">${fmt(q.trap)}</p></div>` : ""}`; }
  function concept() {
    const q = R.list[R.i], last = R.mode !== "drill" && R.i === R.list.length - 1;
    view(`${qbar()}<main class="wrap"><div class="card slide concept"><p class="eyebrow">Concept</p><h2 style="margin-top:4px">Why this is the answer</h2><div class="qrecap">${fmt(q.q)}</div>${q.opts ? `<p class="answerline">Answer: <b>${fmt(q.opts[q.ans])}</b></p>` : ""}${conceptHTML(q)}${K.extras(q, true)}
      <div class="row" style="margin-top:14px">${R.mode === "drill" ? '<button class="btn ghost" id="fin">Finish drill</button>' : ""}<button class="btn" id="nx" style="flex:1">${last ? R.mode === "set" ? "See my result →" : "See my stars →" : "Next question →"}</button></div></div></main>`);
    bindQuit(); K.bindExtras(app, q, true); document.getElementById("nx").onclick = next; document.getElementById("nx").focus({ preventScroll: true });
    const f = document.getElementById("fin"); if (f) f.onclick = results;
  }
  function next() { if (R.mode === "drill") { R.i++; R.list.push(drillQ(R.sid, R.ch)); question(); return; } R.i++; R.i < R.list.length ? question() : results(); }
  function results() {
    const n = R.mode === "drill" ? R.i + (R.answered ? 1 : 0) : R.list.length, frac = n ? R.right / n : 0; let stars = 0, msg = "";
    if (R.mode === "round") { stars = frac >= .9 ? 3 : frac >= .7 ? 2 : frac >= .5 ? 1 : 0; const k = starKey(R.sid, R.ch.id, R.lvl), before = S.stars[k] || 0;
      if (stars > before) { S.stars[k] = stars; save(); } if (stars) sfx.star(); }
    const nW = n - R.right - (R.skip || 0), es = isEse(R.sid), marks = Math.round((2 * R.right - 2 * nW / 3) * 100) / 100, nextBtn = R.mode === "round" && R.lvl < 3 ? `<button class="btn accent" id="nl">Play ${lname(R.sid, R.lvl + 1)} →</button>` : "";
    view(`${appbar(brand)}<main class="wrap"><div class="card slide" style="text-align:center"><p class="eyebrow">${esc(R.ch.title)} · ${R.mode === "drill" ? "Endless drill" : R.mode === "set" ? "Practice set" : lname(R.sid, R.lvl) + " level"}</p>
      <h2 style="margin-top:6px">${R.mode === "drill" ? "Drill finished" : R.mode === "set" ? "Set finished" : stars === 3 ? "Perfect round!" : stars ? "Level cleared" : "Not cleared yet"}</h2>
      ${R.mode === "round" ? `<div class="stars">${[1, 2, 3].map(i => `<span data-on="${i <= stars ? 1 : 0}">★</span>`).join("")}</div>` : ""}
      <p class="big">${R.right} / ${n}</p>${es ? `<p class="muted">ESE marking: <b>${String(marks).replace("-", "−")} / ${2 * n}</b> (+2 right, −⅔ wrong, 0 blank)</p>` : ""}<p class="muted">+${R.xp} XP${msg ? ` · <b style="color:var(--ok)">${msg}</b>` : ""}</p>
      ${!stars && R.mode === "round" ? `<p class="muted" style="margin-top:8px">You need 50 % for a star. Revise the theory, then retry: the questions are reshuffled and the numbers change.</p>` : ""}
      <div class="row" style="justify-content:center;margin-top:16px">${nextBtn}${R.mode === "set" ? "" : `<button class="btn" id="again">${R.mode === "drill" ? "Drill again" : "Retry"}</button>`}<button class="btn ghost" id="map">${R.mode === "set" ? "Continue" : "Chapter"}</button></div></div>
      ${R.wrong.length ? `<div class="sheet"><h3>Revise these</h3><div class="review">${R.wrong.map((q, i) => `<button data-w="${i}">${(t => fmt(t.length > 120 ? t.slice(0, 117) + "…" : t))((p => p.length > 1 ? p[0].trim() + " " + p[1].trim().split("\n").slice(0, 2).join(" · ") : p[0])(q.q.split("```")))}</button>`).join("")}</div></div>` : ""}</main>`);
    setTimeout(() => app.querySelectorAll(".stars span").forEach((s, i) => setTimeout(() => { if (s.dataset.on === "1") s.classList.add("on"); }, i * 220)), 120);
    document.getElementById("map").onclick = () => R.mode === "set" ? R.back() : chapter(R.sid, R.ch.id, "practice");
    if (R.mode !== "set") document.getElementById("again").onclick = () => R.mode === "drill" ? startDrill(R.sid, R.ch.id) : startRound(R.sid, R.ch.id, R.lvl);
    const nl = document.getElementById("nl"); if (nl) nl.onclick = () => startRound(R.sid, R.ch.id, R.lvl + 1);
    app.querySelectorAll("[data-w]").forEach(b => b.onclick = () => reviewOne(R.wrong[+b.dataset.w]));
  }
  function reviewOne(q) { const correct = q.opts ? q.opts[q.ans] : String(Math.round(q.ans * 1000) / 1000);
    view(`${appbar(`<button class="iconbtn" id="bk" aria-label="Back to results">←</button>${brand}`)}<main class="wrap"><div class="card slide concept"><div>${tagOf(q)}</div><div class="qtext">${fmt(q.q)}</div><p class="answerline">Answer: <b>${fmt(correct)}</b></p>${conceptHTML(q)}${K.extras(q, true)}</div></main>`);
    K.bindExtras(app, q, true); document.getElementById("bk").onclick = results; }

  // keyboard: 1–4 choose an option; Enter / → continue
  document.addEventListener("keydown", e => { if (!R || document.body.classList.contains("infeed") || document.getElementById("ov") || document.querySelector(".mclk") || e.target.matches("input,textarea")) return;
    if (/^[1-4]$/.test(e.key)) { const b = app.querySelector(`.opt[data-i="${+e.key - 1}"]`); if (b && !b.disabled) b.click(); }
    if (e.key === "Enter" || e.key === "ArrowRight") { const b = document.getElementById("why") || document.getElementById("nx"); if (b && document.activeElement !== b) { e.preventDefault(); b.click(); } } });

  // KaTeX loads deferred from the CDN; typeset whatever page is open once it arrives
  window.addEventListener("load", () => katexIn(app));
  home();
})();
