/* ESE content engine: turns the plain-text notes in data/ese_*.js into lessons and exam-format questions.

   @@ subject          start of a subject (its bank name)
   ## id | title | blurb | basics keys | animation | caption | generators
   # heading           note section;  - bullet;  |a|b| table row;  $$ formula $$;  anything else is a paragraph
   ? lvl || question || correct || wrong || wrong || wrong || working || trap
   + true statement
   x false statement => correction
   a Statement (I) || Statement (II) || A|B|C|D || comment      A both true, II explains I · B both true, no link · C only I · D only II
   m List-I / List-II : a => b ; c => d ; ...
   %% id               adds + x a m lines to a chapter that already exists                                                    */
(function () {
  "use strict";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const inl = s => esc(s).split(/(\$[^$]+\$|`[^`]+`)/).map((x, i) => i % 2 ? x : x.replace(/(^|[^A-Za-z_])([A-Za-z]{1,2}|[ηαβλφωθσεμτρ])_([A-Za-z0-9]{1,6})(?![A-Za-z0-9_])/g, "$1$2<sub>$3</sub>")).join("").replace(/`([^`]+)`/g, '<code class="k">$1</code>').replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\\\|/g, "|");
  const FACTS = window.FACTS = {};
  window.QBANK = window.QBANK || {}; window.THEORY = window.THEORY || {};

  /* long formula rows become one formula per line, so nothing is cut on a phone */
  const rows = f => { const s = f.replace(/^\$\$|\$\$$/g, ""), o = []; let d = 0, a = 0; for (let i = 0; i < s.length; i++) { if (s[i] === "{") d++; else if (s[i] === "}") d--; else if (!d && /^\\q?quad(?![a-z])/.test(s.slice(i, i + 7))) { const n = s.startsWith("\\qquad", i) ? 6 : 5; o.push(s.slice(a, i)); a = i + n; i += n - 1; } } o.push(s.slice(a)); return o.map(x => x.trim().replace(/[,;:]$/, "")).filter(Boolean).map(x => `$$${esc(x)}$$`).join(""); };
  function notes(lines) { const out = []; let sec = null, buf = null;
    const flush = () => { if (!buf) return; if (buf.t === "ul") sec.html += `<ul class="kp">${buf.a.map(x => `<li>${x}</li>`).join("")}</ul>`; else { const r = buf.a.map(l => l.slice(1, -1).split(/(?<!\\)\|/).map(inl)); sec.html += `<table class="tbl e">${r.map((c, i) => `<tr>${c.map(x => i ? `<td>${x}</td>` : `<th>${x}</th>`).join("")}</tr>`).join("")}</table>`; } buf = null; };
    const add = (t, v) => { if (!buf || buf.t !== t) { flush(); buf = { t, a: [] }; } buf.a.push(v); };
    for (const l of lines) { if (l.startsWith("# ")) { if (sec) flush(); sec = { h: l.slice(2), html: "" }; out.push(sec); continue; } if (!sec) { sec = { h: "Notes", html: "" }; out.push(sec); }
      if (l.startsWith("- ")) add("ul", inl(l.slice(2))); else if (/^\|.*\|$/.test(l)) add("tb", l); else { flush(); sec.html += l.startsWith("$$") ? `<div class="formula">${rows(l)}</div>` : `<p>${inl(l)}</p>`; } }
    if (sec) flush(); return out; }
  /* second and third animations, attached to the later note sections */
  const EXTRA = { be2: [["diodeiv", "One curve explains every diode circuit: off, 0.7 V on, or breakdown."]], ee5: [["imtorque", "Raise the rotor resistance: starting torque grows, maximum torque stays the same."]], nt2: [["rlcres", "The same L and C that ring in a transient also resonate at one frequency."]], nt3: [["phasor", "Positive φ: current lags. Negative φ: current leads."]], ad4: [["dff", "Follow Q: it changes only at the dotted lines."]], ad5: [["cmos", "The inverter behind every CMOS chip."]], ad2: [["feedbk", "Why feedback is worth the lost gain."]], cm1: [["qam", "Turn up the noise and watch symbols walk into their neighbours."]], cm4: [["alias", "Drop the sample rate below twice the signal: a false slow wave appears."]], cm5: [["qam", "More points per symbol means more bits, and less room for noise."], ["mux", "Three ways to share the same spectrum."]], ct2: [["fourier", "A step contains many frequencies. That is why it is a good test signal."]], ct4: [["nyq", "Raise K until the curve passes through −1 at K = 8."]], ae2: [["fsm", "Bits arrive one by one. The output becomes 1 at each 101."]], ae3: [["fourier", "Any periodic signal is a sum of sine waves."]], ms4: [["lattice", "The atoms that all these properties come from."]], co1: [["fulladd", "The adder that works on these numbers, one bit at a time."]] };
  const split = s => s.split(/\s\|\|(?:\s|$)/).map(x => x.trim());

  (window.ESE_TXT || []).join("\n").replace(/\\`/g, "`").split(/^@@ /m).slice(1).forEach(part => {
    const nl = part.indexOf("\n"), bank = part.slice(0, nl).trim(), list = QBANK[bank] = QBANK[bank] || [];
    part.slice(nl + 1).split(/^(?=## |%% )/m).forEach(block => { const L = block.split("\n").map(x => x.trim()).filter(Boolean); if (!L.length) return; const head = L.shift(), F = { T: [], F: [], AR: [], M: null }, qs = [], nt = [];
      L.forEach(l => { const k = l[0], v = l.slice(2);
        if (l.startsWith("? ")) { const a = split(v); qs.push([+a[0], a[1], a.slice(2, 6), 0, "", "", a[6] || "", a[7] || ""]); }
        else if (l.startsWith("+ ")) F.T.push(v); else if (l.startsWith("x ") && v.includes(" => ")) { const [a, b] = v.split(" => "); F.F.push([a, b]); }
        else if (l.startsWith("a ") && v.includes(" || ")) { const a = split(v); F.AR.push([a[0], a[1], "ABCD".indexOf(a[2]), a[3] || ""]); }
        else if (l.startsWith("m ") && v.includes("=>")) { const i = v.indexOf(" : "), [t1, t2] = v.slice(0, i).split(" / "); F.M = { t1, t2, p: v.slice(i + 3).split(" ; ").map(x => x.split("=>").map(y => y.trim())) }; }
        else nt.push(l); });
      if (head.startsWith("%% ")) { FACTS[head.slice(3).trim()] = F; return; }
      const [id, title, blurb, f, anim, cap, gens] = head.slice(3).split("|").map(x => x.trim());
      FACTS[id] = F; F.f = f.split(","); const secs = notes(nt); if (secs[0] && anim) { secs[0].anim = anim; secs[0].cap = cap; } (EXTRA[id] || []).forEach(([a, c], i) => { const s = secs[i + 1]; if (s) { s.anim = a; s.cap = c; } });
      secs.push({ h: "Exam points to remember", html: `<ul class="check">${F.T.map(x => `<li>${inl(x)}</li>`).join("")}</ul>` });
      secs.push({ h: "Traps: these statements are false", html: `<div class="traps">${F.F.map(([a, b]) => `<div><p class="fx">✗ ${inl(a)}</p><p class="fc">✓ ${inl(b)}</p></div>`).join("")}</div>` });
      if (F.M) secs.push({ h: "Match and memorise", html: `<table class="tbl e"><tr><th>${inl(F.M.t1)}</th><th>${inl(F.M.t2)}</th></tr>${F.M.p.map(p => `<tr><td>${inl(p[0])}</td><td>${inl(p[1])}</td></tr>`).join("")}</table>` });
      THEORY[id] = { mins: 6 + Math.round(secs.reduce((a, s) => a + s.html.length, 0) / 1400), sections: secs };
      list.push({ id, title, blurb, gens: (gens || "").split(",").map(x => x.trim()).filter(Boolean), qs });
    });
  });

  // ---------- foundation cards
  const B = window.BASICS = {};
  (window.BASICS_TXT || "").split(/^## /m).slice(1).forEach(b => { const L = b.split("\n").map(x => x.trim()).filter(Boolean), h = L.shift().split(/ \| /).map(x => x.trim()), g = k => (L.find(l => l.startsWith(k + " ")) || "").slice(2), t = g("t").split(" => ");
    B[h[0]] = { k: h[0], t: h[1], re: new RegExp(h[2], "i"), tr: h[3].split(" "), anim: h[4] || "", q: g("?"), a: inl(g(":")), e: g("e"), tq: t[0].replace(/\*(\S[^*]*?)\*/g, "$1"), ta: (t[1] || "").replace(/\*(\S[^*]*?)\*/g, "$1") }; B[h[0]].a = B[h[0]].a.replace(/\*(\S[^*<]*?)\*/g, "<i>$1</i>"); });

  // ---------- exam-format builders. r = RNG; each returns a ready question or null
  const pickN = (a, n, r) => { a = a.slice(); const o = []; while (o.length < n && a.length) o.push(a.splice(Math.floor(r.next() * a.length), 1)[0]); return o; };
  const shuf = (a, r) => pickN(a, a.length, r);
  const setName = (s, n) => { const x = s.map(i => i + 1); return x.length === 1 ? `${x[0]} only` : x.length === n ? `${x.slice(0, -1).join(", ")} and ${x[n - 1]}` : `${x.slice(0, -1).join(", ")} and ${x[x.length - 1]} only`; };
  const NUM = ["Only one", "Only two", "Only three", "All four"];
  const FMT = window.ESEFORM = {
    stmt(F, r, n = 3, many) { const t = Math.max(1, Math.min(F.T.length, n, 1 + Math.floor(r.next() * n))), fa = n - t; if (fa > F.F.length || F.T.length < 1) { if (F.T.length + F.F.length < n) return null; }
      const nf = Math.min(fa, F.F.length), nt = n - nf; if (nt > F.T.length) return null;
      const S = shuf(pickN(F.T, nt, r).map(x => [x, 1, ""]).concat(pickN(F.F, nf, r).map(x => [x[0], 0, x[1]])), r), good = S.map((x, i) => x[1] ? i : -1).filter(i => i >= 0);
      const q = `Consider the following statements:\n${S.map((x, i) => `${i + 1}. ${x[0]}`).join("\n")}\n`, how = S.map((x, i) => `${i + 1}. ${x[1] ? "✓ Correct." : "✗ " + x[2]}`).join("\n");
      if (many) { const w = n === 3 ? ["Only one", "Only two", "All three", "None"] : NUM; return { q: q + "How many of the above statements are correct?", opts: w, ans: n === 3 ? good.length - 1 : good.length - 1, how, type: "stmt", fixed: 1 }; }
      const all = []; for (let m = 1; m < 1 << n; m++) all.push(S.map((_, i) => i).filter(i => m >> i & 1)); const key = good.join(), near = shuf(all.filter(s => s.join() !== key && s.length > (n > 3 ? 1 : 0)), r).sort((a, b) => Math.abs(a.length - good.length) - Math.abs(b.length - good.length)).slice(0, 5);
      const o = [good, ...pickN(near, 3, r)].sort((a, b) => a.length - b.length || a[0] - b[0] || a.join().localeCompare(b.join()));
      return { q: q + "Which of the above statements are correct?", opts: o.map(s => setName(s, n)), ans: o.findIndex(s => s.join() === key), how, type: "stmt", fixed: 1 }; },
    pick(F, r) { const neg = F.F.length < 3 || r.next() < .5; if (neg) { if (F.T.length < 3 || !F.F.length) return null; const f = pickN(F.F, 1, r)[0]; return { q: "Which one of the following statements is NOT correct?", opts: [f[0], ...pickN(F.T, 3, r)], ans: 0, how: f[1], trap: "Read NOT carefully: you are looking for the false statement.", type: "stmt" }; }
      const t = pickN(F.T, 1, r)[0], w = pickN(F.F, 3, r); return { q: "Which one of the following statements is correct?", opts: [t, ...w.map(x => x[0])], ans: 0, how: w.map(x => "✗ " + x[0] + "\n   " + x[1]).join("\n"), type: "stmt" }; },
    ar(F, r) { if (!F.AR.length) return null; const [a, b, k, c] = r.pick(F.AR); return { q: `Statement (I): ${a}\nStatement (II): ${b}`, opts: ["Both statements are true and Statement (II) is the correct explanation of Statement (I)", "Both statements are true but Statement (II) is NOT the correct explanation of Statement (I)", "Statement (I) is true but Statement (II) is false", "Statement (I) is false but Statement (II) is true"], ans: k, how: c || ["(II) is the reason for (I). Test it: read (I), say \"because\", read (II).", "", "", ""][k], trap: k < 2 ? "First check both alone. Only then ask whether \"because\" fits between them." : "Check each statement alone first.", type: "ar", fixed: 1 }; },
    match(F, r) { if (!F.M || F.M.p.length < 4) return null; const p = pickN(F.M.p, 4, r), o = shuf([0, 1, 2, 3], r), code = m => "ABCD".split("").map((c, i) => `${c}-${m[i] + 1}`).join(", "), ok = [0, 1, 2, 3].map(i => o.indexOf(i)); if (new Set(p.map(x => x[1])).size < 4) return null;
      const seen = new Set([ok.join()]), w = []; for (let g = 0; w.length < 3 && g < 200; g++) { const m = ok.slice(), a = Math.floor(r.next() * 4), b = Math.floor(r.next() * 4); [m[a], m[b]] = [m[b], m[a]]; if (w.length === 2) m.push(m.shift()); if (!seen.has(m.join())) { seen.add(m.join()); w.push(m); } }
      return { q: `Match List-I with List-II.\nList-I: ${F.M.t1}\n${p.map((x, i) => `${"ABCD"[i]}. ${x[0]}`).join("\n")}\nList-II: ${F.M.t2}\n${o.map((j, i) => `${i + 1}. ${p[j][1]}`).join("\n")}`, opts: [code(ok), ...w.map(code)], ans: 0, how: p.map((x, i) => `${"ABCD"[i]}. ${x[0]} → ${x[1]}`).join("\n"), trap: "Fix the pair you are surest of, then strike out options that disagree.", type: "match" }; },
    /* number → four options with believable mistakes */
    num(o, r) { const a = o.ans, f = window.ESEFMT, u = o.u === "hex" ? "" : o.u ? (o.u === "%" || o.u === "°" ? o.u : " " + o.u) : "", show = x => (o.u === "hex" ? x.toString(16).toUpperCase().padStart(5, "0") + "H" : f(x).replace("-", "−")) + u;
      const int = Number.isInteger(a), base = (o.d || []).filter(x => typeof x === "number" && isFinite(x) && (!int || !o.u || Number.isInteger(x) || o.d.length > 0)), extra = int && Math.abs(a) < 12 ? [a + 1, a - 1, a + 2, a + 3, a - 2, 2 * a] : int ? [2 * a, a / 2, a + Math.max(2, Math.round(a * .1)), a - Math.max(2, Math.round(a * .1)), a + 1].map(Math.round) : [2 * a, a / 2, a * 1.5, a * .75, a * 1.25];
      const seen = new Set([show(a)]), w = []; for (const x of [...shuf(base, r), ...shuf(extra, r), a + 7, a * 3 + 1, a + 13]) { if (w.length === 3) break; if (a > 0 && x < 0 || a >= 0 && x === 0 && a !== 0 && !base.includes(0)) continue; const s = show(x); if (!seen.has(s)) { seen.add(s); w.push(x); } }
      const all = [a, ...w].sort((x, y) => x - y); return { opts: all.map(show), ans: all.indexOf(a), fixed: 1 }; }
  };
})();
