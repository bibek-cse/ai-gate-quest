/* AI by Hand reels: Data Structures, Algorithms, Python */
(function () {
  const { M, V, op, note, bars, n2, par, svg, add } = BH;
  const fill = (a, n) => a.concat(Array(Math.max(0, n - a.length)).fill("·"));

  add({ id: "bsearch", sid: "algo", ch: ["al3"], title: "Binary search", hook: "Find one in a million in 20 looks",
    make(r) { const a = []; let x = r ? r.int(1, 4) : 2; for (let i = 0; i < 8; i++) { a.push(x); x += r ? r.int(1, 6) : [3, 4, 2, 5, 7, 4, 6, 1][i]; } const t = a[r ? r.int(0, 7) : 5], S = [], ix = a.map((_, i) => i); let lo = 0, hi = 7;
      S.push({ say: `Sorted list. Find ${t}.`, rows: [[V("a", "", a, { cl: ix, c: "q" })]] });
      while (lo <= hi) { const m = (lo + hi) >> 1, L = lo, H = hi, v = a[m]; const hl = ix.filter(i => i >= L && i <= H).map(i => "0," + i); const pre = `mid = ⌊(${L}+${H})/2⌋ = <em>${m}</em>, &nbsp; a[${m}] = ${v}`;
        if (v === t) { S.push({ say: `Found at index ${m}.`, calc: pre, rows: [[V("a", "", a, { cl: ix, c: "v", hl: ["0," + m] })]] }); break; }
        S.push({ say: `${v} is too ${v < t ? "small, so drop everything to the left" : "big, so drop everything to the right"}.`, calc: pre, rows: [[V("a", "", a, { cl: ix, c: "q", hl })], [note(`lo = ${L}`), note(`mid = ${m}`, "h"), note(`hi = ${H}`)]] }); if (v < t) lo = m + 1; else hi = m - 1; }
      S.push({ say: "Each look halves the list, so n items need about log₂ n looks.", calc: "log₂ 8 = 3, &nbsp; log₂ 1 000 000 ≈ <em>20</em>", rows: [[bars("b", ["linear", "binary"], [1000000, 20], { name: "looks for a million items" })]] }); return S; },
    quiz(r) { const k = r.int(3, 10), n = 2 ** k - 1; return { q: `Sorted array of ${n} items.<br>Most comparisons binary search can need = ?`, ans: k, how: `⌊log₂ ${n}⌋ + 1 = ${k}` }; } });

  add({ id: "msort", sid: "algo", ch: ["al4", "al2"], title: "Merge sort", hook: "Two sorted piles make one",
    make(r) { const a = r ? r.mat(1, 8, 1, 20)[0] : [7, 2, 9, 4, 3, 8, 6, 1], S = [], ch = (v, k) => Array.from({ length: v.length / k }, (_, i) => v.slice(i * k, i * k + k)), srt = (v, k) => ch(v, k).flatMap(x => x.slice().sort((p, q) => p - q));
      const row = (v, k, o = {}) => ch(v, k).map((x, i) => V("g" + k + i, "", x, { c: ["q", "k", "v", "z"][i % 4], ...o }));
      S.push({ say: "Eight numbers. Split until every piece has one item, which is already sorted.", rows: [row(a, 8), row(a, 4), row(a, 2), row(a, 1)] });
      const b = srt(a, 2), c = srt(b, 4), d = srt(c, 8);
      S.push({ say: "Merge pairs: compare, smaller first.", calc: `${a[0]} vs ${a[1]} → <em>${b[0]}, ${b[1]}</em>`, rows: [row(a, 1), row(b, 2)] });
      S.push({ say: "Merge into fours.", rows: [row(b, 2), row(c, 4)] });
      const L = c.slice(0, 4), R = c.slice(4); let i = 0, j = 0; const out = [];
      while (out.length < 8) { const tl = L[i], tr = R[j], left = j >= 4 || (i < 4 && tl <= tr); const hl = [i < 4 ? "0," + i : "", ""], hr = j < 4 ? ["0," + j] : []; out.push(left ? L[i++] : R[j++]); if (out.length <= 4 || out.length === 8) S.push({ ms: out.length === 1 ? 4500 : 2300, say: out.length === 1 ? "The last merge, slowly. Only ever look at the two front cards." : out.length === 8 ? "And so on until both piles are empty." : "Take the smaller front card.", calc: out.length === 8 ? "" : `min(${tl}, ${tr}) = <em>${out[out.length - 1]}</em>`, rows: [[V("L", "left", L, { c: "q", hl: out.length === 8 ? [] : hl }), V("R", "right", R, { c: "k", hl: out.length === 8 ? [] : hr })], [V("o", "merged", fill(out, 8), { c: "v", hl: ["0," + (out.length - 1)] })]] }); }
      S.push({ say: "Every level touches all n numbers, and there are log₂ n levels.", calc: "8 × 3 levels → <em>O(n log n)</em>", rows: [row(b, 2), row(c, 4), row(d, 8)] }); return S; },
    quiz(r) { const k = r.int(2, 8), n = 2 ** k; return { q: `Merge sort on ${n} items.<br>How many merge levels?`, ans: k, how: `log₂ ${n} = ${k}` }; } });

  add({ id: "knap", sid: "algo", ch: ["al6"], title: "0/1 knapsack table", hook: "Dynamic programming, cell by cell",
    make(r) { const it = r ? [[1, r.int(1, 3)], [2, r.int(3, 5)], [3, r.int(4, 7)]] : [[1, 1], [2, 4], [3, 5]], W = 4, S = [], D = [Array(W + 1).fill(0)], rl = ["none", ...it.map(([w, v], i) => `+item ${i + 1}`)], cl = [0, 1, 2, 3, 4];
      it.forEach(([w, v], i) => D.push(cl.map(c => c < w ? D[i][c] : Math.max(D[i][c], D[i][c - w] + v))));
      const tb = M("it", "items", it, { rl: ["1", "2", "3"], cl: ["weight", "value"], c: "k" }), gr = (n, hl) => M("D", "best value for each capacity", D, { rl, cl, c: "v", show: n, hl });
      S.push({ say: "Bag holds 4 kg. Three items, take each at most once. With no items, the best value is 0.", rows: [[tb], [gr(5, [])]] });
      S.push({ say: "Allow item 1. Wherever it fits, taking it wins.", calc: `cap 1: max(0, 0 + ${it[0][1]}) = <em>${D[1][1]}</em>`, rows: [[tb], [gr(10, ["1,1"])]] });
      S.push({ say: "Allow item 2. Skip it (cell above), or take it (look left by its weight, one row up).", calc: `cap 3: max(${D[1][3]}, ${D[1][1]} + ${it[1][1]}) = <em>${D[2][3]}</em>`, rows: [[tb], [gr(14, ["1,3", "1,1", "2,3"])]] });
      S.push({ say: "Allow item 3 and reach the corner.", calc: `cap 4: max(${D[2][4]}, ${D[2][1]} + ${it[2][1]}) = <em>${D[3][4]}</em>`, rows: [[tb], [gr(20, ["2,4", "2,1", "3,4"])]] });
      S.push({ say: "Each cell took one comparison. Work = items × capacity, not 2ⁿ subsets.", calc: `best value = <em>${D[3][4]}</em>`, rows: [[gr(20, ["3,4"])]] }); return S; },
    quiz(r) { const a = r.int(4, 12), b = r.int(1, 8), v = r.int(2, 9); return { q: `Knapsack cell: value above = ${a}. Value one row up, shifted left by the item’s weight = ${b}. Item value = ${v}.<br>Cell = ?`, ans: Math.max(a, b + v), how: `max(${a}, ${b} + ${v}) = ${Math.max(a, b + v)}` }; } });

  add({ id: "dijk", sid: "algo", ch: ["al8", "ds7"], title: "Dijkstra’s shortest path", hook: "Always settle the nearest city next",
    make(r) { const w = r ? [r.int(2, 6), r.int(1, 3), r.int(1, 2), r.int(1, 5), r.int(5, 9), r.int(1, 4)] : [4, 1, 2, 5, 8, 3], N = ["A", "B", "C", "D", "E"], P = [[25, 80], [105, 25], [105, 135], [205, 25], [265, 100]], E = [[0, 1, w[0]], [0, 2, w[1]], [1, 2, w[2]], [1, 3, w[3]], [2, 4, w[4]], [3, 4, w[5]]], S = []; const d = [0, Infinity, Infinity, Infinity, Infinity], done = new Set(), pv = {};
      const g = (cur, hot = []) => svg("g", 290, 162, E.map(([a, b, c]) => { const k = hot.includes(a + "-" + b) || hot.includes(b + "-" + a), x = (P[a][0] + P[b][0]) / 2, y = (P[a][1] + P[b][1]) / 2; return `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="${k ? "#b3261e" : "#9aa3b5"}" stroke-width="${k ? 4 : 2}"/><circle cx="${x}" cy="${y}" r="10" fill="#fffdf6"/><text x="${x}" y="${y + 5}" text-anchor="middle">${c}</text>`; }).join("") + P.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="17" fill="${i === cur ? "#b3261e" : done.has(i) ? "#15803d" : "#1c2a52"}"/><text x="${p[0]}" y="${p[1] + 6}" text-anchor="middle" style="fill:#fff">${N[i]}</text>`).join(""));
      const t = hl => V("d", "distance from A", d.map(x => x === Infinity ? "∞" : x), { cl: N, c: "q", hl });
      S.push({ say: "Shortest route from A to every city. Only A is known: 0.", rows: [[g(-1)], [t(["0,0"])]] });
      for (let k = 0; k < 5; k++) { let u = -1; d.forEach((x, i) => { if (!done.has(i) && (u < 0 || x < d[u])) u = i; }); const ch = [], cs = []; E.forEach(([a, b, c]) => { const v = a === u ? b : b === u ? a : -1; if (v >= 0 && !done.has(v)) { const o = d[v], nw = d[u] + c; cs.push(`${N[v]}: min(${o === Infinity ? "∞" : o}, ${d[u]}+${c}) = <em>${Math.min(o, nw)}</em>`); if (nw < o) { d[v] = nw; pv[v] = u; ch.push(v); } } }); done.add(u);
        S.push({ say: k === 0 ? "Stand on A and look at its neighbours." : k === 4 ? `${N[u]} is last. Everything is settled.` : `Nearest unsettled city is ${N[u]} at ${d[u]}. Settle it, then improve its neighbours.`, calc: cs.join(" &nbsp; "), rows: [[g(u, ch.map(v => u + "-" + v))], [t(ch.map(v => "0," + v))]] }); }
      const path = [4]; while (path[0] !== 0) path.unshift(pv[path[0]]);
      S.push({ say: "Follow who improved whom backwards to read the route. It only works if no road has a negative length.", calc: `${path.map(i => N[i]).join(" → ")} = <em>${d[4]}</em>`, rows: [[g(-1, path.slice(1).map((v, i) => path[i] + "-" + v))], [t(["0,4"])]] }); return S; },
    quiz(r) { const u = r.int(1, 9), w = r.int(1, 9), o = r.int(3, 18); return { q: `dist[u] = ${u}, edge u–v has weight ${w}, dist[v] = ${o}.<br>dist[v] after relaxing = ?`, ans: Math.min(o, u + w), how: `min(${o}, ${u} + ${w}) = ${Math.min(o, u + w)}` }; } });

  add({ id: "heaph", sid: "dsa", ch: ["ds6"], title: "Heap insert", hook: "A tree hiding inside an array",
    make(r) { const base = r ? r.mat(1, 6, 1, 60)[0] : [50, 30, 40, 10, 20, 35], a = []; const up = (h, i) => { while (i && h[(i - 1) >> 1] < h[i]) { const p = (i - 1) >> 1;[h[i], h[p]] = [h[p], h[i]]; i = p; } }; base.forEach(v => { a.push(v); up(a, a.length - 1); }); const x = r ? r.int(45, 99) : 60, S = [], P = [[145, 22], [75, 70], [215, 70], [38, 122], [112, 122], [178, 122], [252, 122]];
      const tr = hot => svg("g", 290, 146, a.map((_, i) => i ? `<line x1="${P[i][0]}" y1="${P[i][1]}" x2="${P[(i - 1) >> 1][0]}" y2="${P[(i - 1) >> 1][1]}" stroke="#9aa3b5" stroke-width="2"/>` : "").join("") + a.map((v, i) => `<circle cx="${P[i][0]}" cy="${P[i][1]}" r="18" fill="${hot.includes(i) ? "#b3261e" : "#1c2a52"}"/><text x="${P[i][0]}" y="${P[i][1] + 6}" text-anchor="middle" style="fill:#fff">${v}</text>`).join(""));
      const st = (say, hot, calc) => S.push({ say, calc, rows: [[tr(hot)], [V("a", "", fill(a, 7), { cl: [0, 1, 2, 3, 4, 5, 6], c: "q", hl: hot.map(i => "0," + i) })]] });
      st("Max-heap: every parent is at least as big as its children. Stored as a plain array.", []);
      a.push(x); let i = 6; st(`Insert ${x} at the first free spot, the end of the array.`, [6]);
      while (i && a[(i - 1) >> 1] < a[i]) { const p = (i - 1) >> 1, pv = a[p];[a[i], a[p]] = [a[p], a[i]]; st(`${x} is bigger than its parent ${pv}, so swap them.`, [p], `parent of ${i} = ⌊(${i}−1)/2⌋ = <em>${p}</em>`); i = p; }
      st(i ? `Parent ${a[(i - 1) >> 1]} is at least as big. Stop.` : "It reached the root. Stop.", [i]);
      st("At most one swap per level: O(log n) to insert, O(1) to read the maximum.", [0]); return S; },
    quiz(r) { const i = r.int(3, 40); return { q: `Binary heap in a 0-indexed array.<br>Parent of index ${i} = ?`, ans: (i - 1) >> 1, how: `⌊(${i} − 1) / 2⌋ = ${(i - 1) >> 1}` }; } });

  add({ id: "hashh", sid: "dsa", ch: ["ds4"], title: "Hashing with linear probing", hook: "Where does each key live?",
    make(r) { let ks = r ? [] : [15, 22, 8, 29, 11]; while (ks.length < 5) { const v = r.int(5, 60); if (!ks.includes(v)) ks.push(v); } const t = Array(7).fill("·"), S = [], cl = [0, 1, 2, 3, 4, 5, 6]; let pr = 0;
      S.push({ say: "Seven slots and a simple rule: slot = key mod 7.", rows: [[V("k", "keys", ks, { c: "k" })], [V("t", "table", t, { cl, c: "q" })]] });
      ks.forEach((k, n) => { let s = k % 7; const tried = [s]; while (t[s] !== "·") { s = (s + 1) % 7; tried.push(s); } t[s] = k; pr += tried.length; S.push({ say: tried.length > 1 ? `Slot ${tried[0]} is taken. Walk right until a free one.` : "Free. Drop it in.", calc: `${k} mod 7 = <em>${tried[0]}</em>${tried.length > 1 ? " → " + tried.slice(1).join(" → ") : ""}`, rows: [[V("k", "keys", ks, { c: "k", col: n })], [V("t", "table", t.slice(), { cl, c: "q", hl: ["0," + s] })]] }); });
      S.push({ say: "Load factor = how full the table is. Past about 0.7 the walks get long.", calc: `5 / 7 = <em>0.71</em>, &nbsp; ${pr} probes for 5 inserts`, rows: [[V("t", "table", t, { cl, c: "v" })]] }); return S; },
    quiz(r) { const m = r.pick([7, 10, 11, 13]), k = r.int(15, 99); return { q: `h(k) = k mod ${m}.<br>Slot for key ${k} = ?`, ans: k % m, how: `${k} = ${Math.floor(k / m)}·${m} + ${k % m}` }; } });

  add({ id: "postfix", sid: "dsa", ch: ["ds3"], title: "Stack evaluates postfix", hook: "Arithmetic without brackets",
    make(r) { const [a, b, c, d] = r ? [r.int(1, 6), r.int(1, 6), r.int(2, 4), r.int(1, 9)] : [2, 3, 4, 5], tk = [a, b, "+", c, "×", d, "−"], st = [], S = [];
      S.push({ say: `(${a} + ${b}) × ${c} − ${d}, written in postfix. No brackets needed.`, rows: [[V("t", "tokens", tk, { c: "k" })]] });
      tk.forEach((t, i) => { let calc, say; if (typeof t === "number") { st.push(t); say = i ? "Number: push it." : "Read left to right. A number? Push it on the stack."; calc = `push <em>${t}</em>`; } else { const y = st.pop(), x = st.pop(), v = t === "+" ? x + y : t === "×" ? x * y : x - y; st.push(v); say = "Operator: pop two, compute, push the result."; calc = `${x} ${t} ${y} = <em>${n2(v)}</em>`; } S.push({ say, calc, ms: i > 3 ? 2600 : undefined, rows: [[V("t", "tokens", tk, { c: "k", col: i })], [V("s", "stack (top on the right)", fill(st, 3), { c: "q", hl: ["0," + (st.length - 1)] })]] }); });
      S.push({ say: "One number left: the answer. This is how calculators and compilers do it.", rows: [[V("s", "answer", [st[0]], { c: "v" })]] }); return S; },
    quiz(r) { const a = r.int(1, 9), b = r.int(1, 9), c = r.int(1, 5); return { q: `Evaluate the postfix expression  ${a} ${b} ${c} × −`, ans: a - b * c, how: `${b}×${c} = ${b * c} first, then ${a} − ${b * c} = ${n2(a - b * c)}` }; } });

  add({ id: "broadcast", sid: "py", ch: ["py9"], title: "NumPy broadcasting", hook: "Adding shapes that do not match",
    make(r) { const A = r ? r.mat(3, 1, 0, 9) : [[0], [10], [20]], B = r ? r.mat(1, 4, 0, 5) : [[1, 2, 3, 4]], S = [], A2 = A.map(a => Array(4).fill(a[0])), B2 = [0, 1, 2].map(() => B[0]);
      S.push({ say: "a has shape (3, 1) and b has shape (4,). Can you add them?", calc: "a + b", rows: [[M("a", "a (3,1)", A, { c: "q" }), M("b", "b (4,)", B, { c: "k" })]] });
      S.push({ say: "Line the shapes up from the right. A size of 1 (or missing) can stretch.", calc: "(3, <em>1</em>) with (<em>1</em>, 4) → (3, 4)", rows: [[M("a", "a", A, { c: "q" }), M("b", "b", B, { c: "k" })]] });
      S.push({ say: "a is repeated across, b is repeated down. No real copy is made in memory.", rows: [[M("a2", "a stretched", A2, { c: "q" })], [M("b2", "b stretched", B2, { c: "k" })]] });
      S.push({ say: "Now it is a plain cell-by-cell sum.", calc: `${A[2][0]} + ${B[0][3]} = <em>${A[2][0] + B[0][3]}</em>`, rows: [[M("c", "a + b", A.map(a => B[0].map(b => a[0] + b)), { c: "v", hl: ["2,3"] })]] });
      S.push({ say: "Sizes that differ and are not 1 raise an error.", calc: "(3, 4) + (3,) → 4 against 3 → <em>ValueError</em>", rows: [[note("fix: use shape (3, 1)")]] }); return S; },
    quiz(r) { const a = r.int(2, 6), b = r.int(2, 6), c = r.int(2, 5); return { q: `Shapes (${a}, 1, ${c}) and (${b}, 1) are added.<br>How many elements has the result?`, ans: a * b * c, how: `Result shape (${a}, ${b}, ${c}) → ${a * b * c}` }; } });

  add({ id: "factstack", sid: "py", ch: ["py8", "ds3"], title: "Recursion on the call stack", hook: "What fact(n) really does",
    make(r) { const n = r ? r.int(3, 4) : 4, S = [], st = [], cells = () => st.length ? st.map((f, i) => [f[0], f[1]]).reverse() : [["", ""]], show = (say, calc, hl = true) => S.push({ say, calc, ms: st.length > 1 && st.length < n ? 2600 : undefined, rows: [[note("def fact(n): return 1 if n == 1 else n * fact(n-1)", "code")], [M("s", "call stack (top first)", cells(), { c: "q", row: hl ? 0 : undefined })]] });
      for (let k = n; k >= 1; k--) { st.push([`fact(${k})`, k > 1 ? `${k} × ?` : "1"]); show(k === n ? "Call it. Python puts a frame on the stack." : k === 1 ? "Base case! No more calls: return 1." : "It cannot finish yet, so it calls again and waits.", k > 1 ? `fact(${k}) = ${k} × fact(${k - 1})` : "fact(1) = <em>1</em>"); }
      let v = 1; for (let k = 2; k <= n; k++) { st.pop(); const o = v; v *= k; st[st.length - 1][1] = `${k} × ${o} = ${v}`; show(k === 2 ? "Now unwind. Each frame gets its missing value and returns." : "Pop, multiply, return.", `${k} × ${o} = <em>${v}</em>`); }
      S.push({ say: "The deepest point held n frames. That is why recursion uses O(n) memory here, and why no base case crashes.", calc: `fact(${n}) = <em>${v}</em>`, rows: [[note(`max depth = ${n} frames`, "h")]] }); return S; },
    quiz(r) { const n = r.int(3, 6), f = k => k <= 1 ? 1 : 2 * f(k - 1) + 1; return { q: `f(1) = 1 and f(n) = 2·f(n−1) + 1.<br>f(${n}) = ?`, ans: f(n), how: `${Array.from({ length: n }, (_, i) => f(i + 1)).join(" → ")}` }; } });
})();
