/* AI by Hand reels: Deep Learning, LLMs, VLMs, Meta Learning */
(function () {
  const { M, V, op, note, bars, plot, mm, n2, par, dot, T, mul, softmax, sum, dotStr, add } = BH;
  const col = v => v.map(x => [x]);
  const sliceStr = (p, k) => p.map((r, i) => r.map((x, j) => k[i][j] ? `${par(x)}·${par(k[i][j])}` : null).filter(Boolean)).flat().join(" + ");
  const conv = (I, K) => { const n = I.length - K.length + 1, m = I[0].length - K[0].length + 1; return Array.from({ length: n }, (_, a) => Array.from({ length: m }, (_, b) => sum(K.map((r, i) => sum(r.map((k, j) => k * I[a + i][b + j])))))); };
  const win = (a, b, h, w = h) => { const o = []; for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) o.push((a + i) + "," + (b + j)); return o; };

  add({ id: "softmax", sid: "dl", ch: ["dl6", "ll7", "ml3"], title: "Softmax", hook: "Scores in, probabilities out",
    make(r) { const z = r ? [r.int(-1, 3), r.int(-1, 3), r.int(-1, 3)] : [2, 1, 0], lb = ["cat", "dog", "car"], e = z.map(Math.exp), s = sum(e), p = softmax(z), S = [];
      S.push({ say: "A network gives raw scores. They can be negative and do not add up to anything.", rows: [[V("z", "scores z", z, { c: "q", cl: lb })]] });
      S.push({ say: "Exponentiate each. Everything becomes positive and big scores pull ahead.", calc: z.map((v, i) => `e<sup>${n2(v)}</sup>=${n2(e[i])}`).join(" &nbsp; "), rows: [[V("z", "scores z", z, { c: "q", cl: lb })], [V("e", "eᶻ", e, { c: "k" })]] });
      S.push({ say: "Add them up.", calc: `${e.map(v => n2(v)).join(" + ")} = <em>${n2(s)}</em>`, rows: [[V("z", "scores z", z, { c: "q", cl: lb })], [V("e", "eᶻ", e, { c: "k" }), op("Σ"), V("s", "", [s], { c: "x" })]] });
      S.push({ say: "Divide each by the total. Now they sum to exactly 1.", calc: `${n2(e[0])} / ${n2(s)} = <em>${n2(p[0])}</em>`, rows: [[V("e", "eᶻ", e, { c: "k" }), op("÷ " + n2(s))], [bars("p", lb, p, { max: 1, hl: p.indexOf(Math.max(...p)) })]] });
      const z2 = z.map(v => v + 5); S.push({ say: "Add 5 to every score and nothing changes. Only differences matter.", calc: `softmax([${z2.map(v => n2(v)).join(", ")}]) = [${softmax(z2).map(v => n2(v)).join(", ")}]`, rows: [[V("z", "z + 5", z2, { c: "q", cl: lb })], [bars("p", lb, p, { max: 1 })]] }); return S; },
    quiz(r) { const k = r.int(1, 3), p = softmax([k, 0]); return { q: `Softmax of the two scores [${k}, 0].<br>First probability = ?  (2 decimals)`, ans: p[0], how: `e<sup>${k}</sup> / (e<sup>${k}</sup> + 1) = ${n2(Math.exp(k))} / ${n2(Math.exp(k) + 1)} = ${n2(p[0], 3)}` }; } });

  add({ id: "attention", sid: "dl", ch: ["dl6", "ll3"], title: "Self-attention", hook: "Three words look at each other",
    make(r) { const w = ["I", "love", "AI"], X = r ? r.mat(3, 2, 0, 2) : [[1, 0], [0, 1], [1, 1]], Wq = r ? r.mat(2, 2, 0, 1) : [[1, 0], [1, 1]], Wk = r ? r.mat(2, 2, 0, 1) : [[0, 1], [1, 0]], Wv = r ? r.mat(2, 2, 0, 3) : [[2, 0], [0, 3]], S = [];
      S.push({ say: "Three words, each a vector of 2 numbers. Right now “love” knows nothing about its neighbours.", rows: [[M("X", "X", X, { rl: w, c: "x" })]] });
      const pre = { detail: 1, rest: "Fill in the rest the same way." }, Xo = { k: "X", n: "X", m: X, c: "x", rl: w };
      const Q = mm(S, Xo, { k: "Wq", n: "W<sub>Q</sub>", m: Wq, c: "q" }, { k: "Q", n: "Q", c: "q" }, "Query: what is each word looking for? Multiply X by W_Q.", { detail: 2 });
      const K = mm(S, Xo, { k: "Wk", n: "W<sub>K</sub>", m: Wk, c: "k" }, { k: "K", n: "K", c: "k" }, "Key: what does each word offer? Same X, different weights.", pre);
      const Vv = mm(S, Xo, { k: "Wv", n: "W<sub>V</sub>", m: Wv, c: "v" }, { k: "V", n: "V", c: "v" }, "Value: what will each word pass on if it is picked?", pre);
      const sc = mm(S, { k: "Q", n: "Q", m: Q, c: "q", rl: w }, { k: "KT", n: "Kᵀ", m: T(K), c: "k" }, { k: "s", n: "scores", c: "z" }, "Match every query with every key. A big dot product means a good match.", { detail: 3 });
      const ss = sc.map(a => a.map(b => b / Math.SQRT2));
      S.push({ say: "Divide by √d (here √2) so large sizes do not make softmax too sharp.", calc: `${n2(sc[2][2])} / 1.41 = <em>${n2(ss[2][2])}</em>`, rows: [[M("s", "scores", sc, { c: "z", rl: w, cl: w }), op("÷√2")], [op("="), M("ss", "scaled", ss, { c: "z", rl: w, hl: ["2,2"] })]] });
      const A = ss.map(softmax);
      S.push({ say: "Softmax across each row. Every word now has 100% of attention to hand out.", calc: `row “AI”: ${A[2].map(v => n2(v)).join(" + ")} = 1`, rows: [[M("ss", "scaled", ss, { c: "z", rl: w })], [op("→"), M("A", "attention A", A, { c: "h", rl: w, cl: w, heat: "p", row: 2 })]] });
      const Z = mm(S, { k: "A", n: "A", m: A, c: "h", rl: w, heat: "p" }, { k: "V", n: "V", m: Vv, c: "v" }, { k: "Z", n: "Z", c: "x" }, "Mix the values using those percentages.", { detail: 2 });
      S.push({ say: `Done. “AI” started as [${X[2].join(", ")}] and now carries a blend of all three words. That is context.`, calc: "Z = softmax(QKᵀ / √d) · V", rows: [[M("X", "before", X, { rl: w, c: "x", row: 2 }), op("→"), M("Z", "after", Z, { c: "v", row: 2 })]] }); return S; },
    quiz(r) { const q = [r.int(0, 3), r.int(0, 3), r.int(0, 2), r.int(0, 2)], k = [r.int(0, 3), r.int(0, 2), r.int(0, 3), r.int(0, 2)], s = dot(q, k); return { q: `q = [${q.join(", ")}], k = [${k.join(", ")}], d = 4.<br>Scaled attention score = ?`, ans: s / 2, how: `q·k = ${dotStr(q, k)} = ${s}, then ÷ √4 = ${n2(s / 2)}` }; } });

  add({ id: "multihead", sid: "dl", ch: ["dl6", "ll3"], title: "Multi-head attention", hook: "Two small opinions beat one big one",
    make(r) { const w = ["I", "love", "AI"], X = r ? r.mat(3, 4, 0, 2) : [[1, 0, 2, 0], [0, 1, 0, 2], [1, 1, 0, 1]], S = [], h1 = X.map(a => a.slice(0, 2)), h2 = X.map(a => a.slice(2)), at = H => mul(H, T(H)).map(a => softmax(a.map(b => b / Math.SQRT2)));
      S.push({ say: "Each word has 4 numbers. Instead of one attention over all 4, split them between 2 heads.", calc: "d = 4, heads = 2 → 4/2 = <em>2</em> numbers per head", rows: [[M("X", "X", X, { rl: w, c: "x" })]] });
      S.push({ say: "Head 1 takes the first half, head 2 the second. (We let Q = K = V to keep it short.)", rows: [[M("h1", "head 1", h1, { rl: w, c: "q" }), M("h2", "head 2", h2, { c: "k" })]] });
      const A1 = at(h1), A2 = at(h2), s1 = mul(h1, T(h1)), Z1 = mul(A1, h1), Z2 = mul(A2, h2);
      S.push({ say: "Each head does its own score → ÷√2 → softmax.", calc: `head 1, “I” with “AI”: (${dotStr(h1[0], h1[2])}) / 1.41 = <em>${n2(s1[0][2] / Math.SQRT2)}</em>`, rows: [[M("A1", "A, head 1", A1, { rl: w, c: "q", heat: "p" })], [M("A2", "A, head 2", A2, { rl: w, c: "k", heat: "p" })]] });
      S.push({ say: "Same sentence, two different attention maps. That is the point of heads.", calc: `“I” row: head 1 [${A1[0].map(v => n2(v)).join(", ")}], head 2 [${A2[0].map(v => n2(v)).join(", ")}]`, rows: [[M("A1", "A, head 1", A1, { rl: w, c: "q", heat: "p", row: 0 })], [M("A2", "A, head 2", A2, { rl: w, c: "k", heat: "p", row: 0 })]] });
      S.push({ say: "Each head mixes its own half.", rows: [[M("Z1", "Z, head 1", Z1, { rl: w, c: "q" }), M("Z2", "Z, head 2", Z2, { c: "k" })]] });
      S.push({ say: "Glue the halves side by side. We are back to 4 numbers per word, ready for the output matrix W_O.", calc: "[3×2 | 3×2] → <em>3×4</em>", rows: [[M("Z", "concat", Z1.map((a, i) => a.concat(Z2[i])), { rl: w, c: "v" })]] }); return S; },
    quiz(r) { const h = r.pick([2, 4, 8, 12]), d = h * r.pick([16, 32, 64]); return { q: `Model size d = ${d}, ${h} heads.<br>Size of each head = ?`, ans: d / h, how: `${d} / ${h} = ${d / h}` }; } });

  add({ id: "transformer", sid: "llm", ch: ["ll3", "dl6"], title: "A whole Transformer block", hook: "From two words to the next word",
    make(r) { const w = ["deep", "learning"], vocab = ["is", "cat", "fun"], X = r ? r.mat(2, 3, 0, 2) : [[1, 0, 1], [0, 2, 1]], S = [];
      S.push({ say: "Two words, 3 numbers each. Goal: predict word number three.", rows: [[M("X", "X", X, { rl: w, c: "x" })]] });
      const sc = mul(X, T(X)), ss = sc.map(a => a.map(b => b / Math.sqrt(3))), A = [[1, 0], softmax(ss[1])];
      S.push({ say: "Scores (with Q = K = V = X). “deep” may not look ahead, so that cell is masked.", calc: `“learning” scores: ${sc[1].join(", ")} ÷ √3 = <em>${ss[1].map(v => n2(v)).join(", ")}</em>`, rows: [[M("s", "scores", [[ss[0][0], "−∞"], ss[1]], { rl: w, c: "z", hl: ["0,1"] }), op("→"), M("A", "A", A, { c: "h", heat: "p" })]] });
      const Z = mm(S, { k: "A", n: "A", m: A, c: "h", rl: w, heat: "p" }, { k: "X", n: "V = X", m: X, c: "x" }, { k: "Z", n: "attention out", c: "v" }, "Attention mixes the words.", { detail: 0, rest: "Row “learning” is now part “deep”." });
      const R1 = X.map((a, i) => a.map((b, j) => b + Z[i][j]));
      S.push({ say: "Residual connection: add the original back, so nothing is lost and gradients have a shortcut.", calc: `${X[1][1]} + ${n2(Z[1][1])} = <em>${n2(R1[1][1])}</em>`, rows: [[M("X", "X", X, { rl: w, c: "x" }), op("+"), M("Z", "Z", Z, { c: "v" })], [op("="), M("R", "X + Z", R1, { rl: w, c: "q" })]] });
      const st = R1.map(a => { const m = sum(a) / 3, s = Math.sqrt(sum(a.map(b => (b - m) ** 2)) / 3) || 1; return { m, s, n: a.map(b => (b - m) / s) }; }), N = st.map(a => a.n);
      S.push({ say: "Layer norm: for each word, subtract its mean and divide by its spread.", calc: `“learning”: mean ${n2(st[1].m)}, spread ${n2(st[1].s)} → (${n2(R1[1][1])} − ${n2(st[1].m)}) / ${n2(st[1].s)} = <em>${n2(N[1][1])}</em>`, rows: [[M("R", "X + Z", R1, { rl: w, c: "q" })], [op("→"), M("N", "normed", N, { rl: w, c: "k", row: 1 })]] });
      const W1 = [[1, 0, 1], [0, 1, 0], [1, 0, -1]], W2 = [[1, 0, 0], [0, 1, 1], [0, 0, 1]], Hh = mul(N, W1).map(a => a.map(b => Math.max(0, b))), F = mul(Hh, W2);
      S.push({ say: "Feed-forward net: each word alone goes through W₁, then ReLU. Words do not mix here.", calc: "max(0, N·W₁)", rows: [[M("N", "normed", N, { c: "k" }), op("×"), M("W1", "W₁", W1, { c: "z" })], [op("ReLU →"), M("H", "hidden", Hh, { rl: w, c: "h" })]] });
      S.push({ say: "…then W₂ brings it back to 3 numbers.", rows: [[M("H", "hidden", Hh, { c: "h" }), op("×"), M("W2", "W₂", W2, { c: "z" })], [op("="), M("F", "FFN out", F, { rl: w, c: "v" })]] });
      const O = N.map((a, i) => a.map((b, j) => b + F[i][j]));
      S.push({ say: "Second residual. One block is finished; GPT-style models stack dozens of these.", rows: [[M("N", "normed", N, { c: "k" }), op("+"), M("F", "FFN", F, { c: "v" })], [op("="), M("O", "block out", O, { rl: w, c: "q" })]] });
      const U = [[1, 1, 0], [0, 0, 2], [0, 1, 0]], lg = mul([O[1]], U)[0], p = softmax(lg), b = p.indexOf(Math.max(...p));
      S.push({ say: "Take only the last word’s row and score every vocabulary word.", calc: `“fun”: ${dotStr(O[1], U.map(a => a[2]))} = <em>${n2(lg[2])}</em>`, rows: [[V("o", "last row", O[1], { c: "q" }), op("×"), M("U", "to vocab", U, { cl: vocab, c: "z" })], [op("="), V("lg", "logits", lg, { c: "k", cl: vocab })]] });
      S.push({ say: `Softmax, pick the biggest: “deep learning ${vocab[b]}”. Every chatbot reply is this loop, one token at a time.`, rows: [[bars("p", vocab, p, { max: 1, hl: b, name: "next word" })]] }); return S; },
    quiz(r) { const a = r.int(1, 4), b = r.int(5, 9), x = [a, b], m = (a + b) / 2; return { q: `Layer norm on the vector [${x.join(", ")}] (no scale or shift).<br>Second output value = ?`, ans: 1, how: `mean ${n2(m)}, spread ${n2((b - a) / 2)}: (${b} − ${n2(m)}) / ${n2((b - a) / 2)} = 1. With two numbers it is always −1 and 1.` }; } });

  add({ id: "conv", sid: "dl", ch: ["dl3", "vl1"], title: "Convolution", hook: "A 3×3 window hunting for edges",
    make(r) { const c = r ? r.int(1, 3) : 2, v = r ? r.int(1, 5) : 1, I = Array.from({ length: 5 }, () => Array.from({ length: 5 }, (_, j) => j < c ? v : 0)), K = [[1, 0, -1], [1, 0, -1], [1, 0, -1]], O = conv(I, K), S = [];
      const l = (n, a, b, say, calc, ms) => S.push({ say, calc, ms, rows: [[M("I", "image", I, { heat: "img", c: "x", hl: a === undefined ? [] : win(a, b, 3) }), M("K", "kernel", K, { c: "k" })], [op("→"), M("O", "feature map", O, { c: "v", show: n, hl: a === undefined ? [] : [a + "," + b] })]] });
      l(0, undefined, 0, "An image is a grid of numbers: bright on the left, dark on the right. The kernel is 9 weights.");
      for (let b = 0; b < 3; b++) { const P = I.slice(0, 3).map(x => x.slice(b, b + 3)); l(b + 1, 0, b, ["Lay the kernel on the top-left corner. Multiply pairs, add all nine.", "Slide one pixel right. Same nine weights, new patch.", "One more slide and the row is full."][b], `${sliceStr(P, K)} = <em>${n2(O[0][b])}</em>`, b ? 3400 : 5200); }
      l(6, 1, 2, "Next row: drop down one pixel and sweep again.", null, 2600); l(9, undefined, 0, "Large numbers appear only where bright meets dark. This kernel is a vertical-edge detector.", `output size = 5 − 3 + 1 = <em>3</em>`);
      S.push({ say: "Why it is cheap: 9 shared weights, against 25 × 9 for a fully connected layer.", calc: `9 vs <em>${25 * 9}</em> weights`, rows: [[bars("b", ["conv", "dense"], [9, 225])]] }); return S; },
    quiz(r) { const n = r.int(5, 32), k = r.pick([3, 5]), p = r.int(0, 2), s = r.int(1, 2), o = Math.floor((n - k + 2 * p) / s) + 1; return { q: `Input ${n}×${n}, kernel ${k}×${k}, padding ${p}, stride ${s}.<br>Output width = ?`, ans: o, how: `⌊(${n} − ${k} + 2·${p}) / ${s}⌋ + 1 = ${o}` }; } });

  add({ id: "pool", sid: "dl", ch: ["dl3"], title: "ReLU and max pooling", hook: "Keep the strongest, drop the rest",
    make(r) { const X = r ? r.mat(4, 4, -4, 9) : [[1, -3, 2, 0], [4, 6, -1, 3], [-2, 0, 5, 1], [2, 1, -4, 8]], R = X.map(a => a.map(b => Math.max(0, b))), P = [0, 2].map(a => [0, 2].map(b => Math.max(R[a][b], R[a][b + 1], R[a + 1][b], R[a + 1][b + 1]))), S = [];
      S.push({ say: "A feature map fresh out of a convolution.", rows: [[M("X", "feature map", X, { c: "v" })]] });
      S.push({ say: "ReLU replaces every negative with 0.", calc: "max(0, x)", rows: [[M("X", "after ReLU", R, { c: "v", hl: X.flatMap((a, i) => a.map((b, j) => b < 0 ? i + "," + j : "")).filter(Boolean) })]] });
      [[0, 0], [0, 2], [2, 0], [2, 2]].forEach(([a, b], i) => S.push({ ms: i ? 2300 : 4200, say: i ? "Jump by 2, take the max." : "2×2 max pooling: from each block keep only the largest.", calc: `max(${[R[a][b], R[a][b + 1], R[a + 1][b], R[a + 1][b + 1]].join(", ")}) = <em>${P[a / 2][b / 2]}</em>`, rows: [[M("X", "after ReLU", R, { c: "v", hl: win(a, b, 2) }), op("→"), M("P", "pooled", P, { c: "h", show: i + 1, hl: [a / 2 + "," + b / 2] })]] }));
      S.push({ say: "16 numbers became 4, and there was nothing to learn. A small shift of the image barely changes them.", calc: "4×4 → <em>2×2</em>, 0 parameters", rows: [[M("P", "pooled", P, { c: "h" })]] }); return S; },
    quiz(r) { const a = r.mat(1, 4, -5, 9)[0], m = Math.max(0, ...a); return { q: `A 2×2 block holds [${a.map(n2).join(", ")}].<br>ReLU, then max pool. Result = ?`, ans: m, how: `After ReLU [${a.map(x => Math.max(0, x)).join(", ")}], max = ${m}` }; } });

  add({ id: "cnn", sid: "dl", ch: ["dl3", "dl4"], title: "A full CNN, end to end", hook: "Is there a vertical edge? Pixels to answer",
    make(r) { const c = r ? r.int(1, 3) : 2, I = Array.from({ length: 4 }, () => Array.from({ length: 4 }, (_, j) => j < c ? 1 : 0)), K = [[1, 0, -1], [1, 0, -1], [1, 0, -1]], S = [], O = conv(I, K), b = -1;
      S.push({ say: "A 4×4 image and one kernel. The question: edge or no edge?", rows: [[M("I", "image", I, { heat: "img", c: "x" }), M("K", "kernel", K, { c: "k" })]] });
      S.push({ say: "Convolve: the 3×3 window fits in 4 places.", calc: `first patch: ${sliceStr(I.slice(0, 3).map(x => x.slice(0, 3)), K)} = <em>${O[0][0]}</em>`, rows: [[M("I", "image", I, { heat: "img", c: "x", hl: win(0, 0, 3) }), M("K", "kernel", K, { c: "k" })], [op("→"), M("O", "conv", O, { c: "v", hl: ["0,0"] })]] });
      const A = O.map(a => a.map(q => Math.max(0, q + b)));
      S.push({ say: "Add a bias of −1, then ReLU.", calc: `max(0, ${O[0][0]} − 1) = <em>${A[0][0]}</em>`, rows: [[M("O", "conv", O, { c: "v" }), op("→"), M("A", "ReLU", A, { c: "h" })]] });
      const f = A.flat(); S.push({ say: "Flatten: read the grid row by row into one list.", calc: "2×2 → <em>4</em>", rows: [[M("A", "ReLU", A, { c: "h" })], [op("→"), V("f", "flat", f, { c: "q" })]] });
      const W = [[.5, .5, .5, .5], [-.5, -.5, 0, 0]], bb = [-1, 1], z = W.map((w, i) => dot(w, f) + bb[i]), p = softmax(z);
      S.push({ say: "A dense layer scores both classes.", calc: `edge: ${dotStr(W[0], f)} − 1 = <em>${n2(z[0])}</em>`, rows: [[M("W", "W", W, { rl: ["edge", "none"], c: "z", row: 0 }), op("×"), M("ff", "flat", col(f), { c: "q" })], [op("+ b ="), V("zz", "scores", z, { c: "k", cl: ["edge", "none"] })]] });
      S.push({ say: "Softmax gives the verdict. Training only adjusts the kernel, W and the biases.", rows: [[bars("p", ["edge", "no edge"], p, { max: 1, hl: p[0] > p[1] ? 0 : 1 })]] }); return S; },
    quiz(r) { const k = r.pick([3, 5]), i = r.pick([1, 3, 8, 16]), o = r.pick([4, 8, 16, 32]), a = (k * k * i + 1) * o; return { q: `Conv layer: ${o} filters of ${k}×${k}, ${i} input channel${i > 1 ? "s" : ""}, with bias.<br>Parameters = ?`, ans: a, how: `(${k}·${k}·${i} + 1)·${o} = ${a}` }; } });

  add({ id: "rnn", sid: "dl", ch: ["dl5"], title: "RNN, three time steps", hook: "A memory that rolls forward",
    make(r) { const w = r ? r.pick([.5, 1]) : .5, u = 1, xs = r ? [r.int(0, 2), r.int(-1, 2), r.int(0, 2)] : [1, 0, 2], S = [], hs = [0]; let h = 0;
      const rows = (t, n) => [[V("x", "input x", xs, { c: "q", cl: ["t=1", "t=2", "t=3"], col: t })], [V("h", "memory h", hs.concat([0, 0, 0]).slice(0, 4), { c: "v", show: n, cl: ["h₀", "h₁", "h₂", "h₃"], hl: t === undefined ? [] : ["0," + t, "0," + (t + 1)] })]];
      S.push({ say: "One recurrent cell with one memory number h. The same two weights are reused at every step.", calc: `h<sub>new</sub> = tanh(${w}·h + ${u}·x)`, rows: rows(undefined, 1) });
      xs.forEach((x, t) => { const z = w * h + u * x, nh = Math.tanh(z); hs.push(nh); S.push({ say: ["Memory starts empty, so only the input matters.", "New input, plus half-remembered past.", "Step three still carries a trace of step one."][t].replace("half-remembered", w === .5 ? "half-remembered" : "fully weighted"), calc: `tanh(${w}·${par(h)} + ${par(x)}) = tanh(${n2(z)}) = <em>${n2(nh)}</em>`, rows: rows(t, t + 2) }); h = nh; });
      const d = [1, 2, 3].map(t => w * (1 - hs[t] ** 2)); S.push({ say: "How much does h₃ still depend on h₀? Multiply the slopes of each step.", calc: `${d.map(v => n2(v)).join(" · ")} = <em>${n2(d[0] * d[1] * d[2], 4)}</em>`, rows: [[bars("d", ["1 step", "2 steps", "3 steps"], [d[2], d[2] * d[1], d[2] * d[1] * d[0]], { name: "gradient left", max: 1 })]] });
      S.push({ say: "It fades fast. That is the vanishing gradient, and the reason LSTMs add a separate memory lane.", rows: [[bars("d", ["1 step", "2 steps", "3 steps"], [d[2], d[2] * d[1], d[2] * d[1] * d[0]], { name: "gradient left", max: 1 })]] }); return S; },
    quiz(r) { const g = r.pick([.5, .2, .1]), n = r.int(2, 4); return { q: `Each time step multiplies the gradient by ${g}.<br>What is left after ${n} steps?`, ans: g ** n, tol: .0005, how: `${g}<sup>${n}</sup> = ${n2(g ** n, 5)}` }; } });

  add({ id: "batchnormh", sid: "dl", ch: ["dl2"], title: "Batch norm", hook: "Put every feature on the same scale",
    make(r) { const X = r ? r.mat(4, 2, 1, 9).map(a => [a[0], a[1] * 10]) : [[1, 10], [3, 20], [5, 60], [7, 30]], S = [], c = T(X), m = c.map(v => sum(v) / 4), va = c.map((v, i) => sum(v.map(x => (x - m[i]) ** 2)) / 4), s = va.map(v => Math.sqrt(v) || 1), N = X.map(a => a.map((v, j) => (v - m[j]) / s[j])), g = 2, b = 1, rl = ["s1", "s2", "s3", "s4"];
      S.push({ say: "Four samples, two features. Feature two is ten times larger and will bully the gradients.", rows: [[M("X", "batch", X, { rl, cl: ["f1", "f2"], c: "q" })]] });
      S.push({ say: "Mean of each column, that is, over the batch.", calc: `f1: (${c[0].join(" + ")}) / 4 = <em>${n2(m[0])}</em>`, rows: [[M("X", "batch", X, { rl, c: "q", col: 0 })], [V("m", "mean", m, { c: "k" })]] });
      S.push({ say: "Variance of each column, then its square root.", calc: `(${c[0].map(v => `${par(v - m[0])}²`).join(" + ")}) / 4 = ${n2(va[0])}, &nbsp; √ = <em>${n2(s[0])}</em>`, rows: [[M("X", "batch", X, { rl, c: "q", col: 0 })], [V("m", "mean", m, { c: "k" }), V("s", "std", s, { c: "z" })]] });
      S.push({ say: "Subtract and divide. Both features now have mean 0 and spread 1.", calc: `(${X[0][0]} − ${n2(m[0])}) / ${n2(s[0])} = <em>${n2(N[0][0])}</em>`, rows: [[M("X", "batch", X, { rl, c: "q", hl: ["0,0"] }), op("→"), M("N", "normed", N, { c: "v", hl: ["0,0"] })]] });
      S.push({ say: "Finally a learnable scale γ and shift β let the network undo it if that helps.", calc: `γ=${g}, β=${b}: &nbsp; ${g}·${par(N[0][0])} + ${b} = <em>${n2(g * N[0][0] + b)}</em>`, rows: [[M("N", "normed", N, { c: "v" }), op("→"), M("Y", "output", N.map(a => a.map(v => g * v + b)), { c: "h" })]] }); return S; },
    quiz(r) { const m = r.int(2, 8), s = r.pick([2, 4, 5]), k = r.int(-2, 3), g = r.int(1, 3), b = r.int(-1, 2); return { q: `x = ${n2(m + k * s)}, batch mean ${m}, std ${s}, γ = ${g}, β = ${n2(b)}.<br>Batch-norm output = ?`, ans: g * k + b, how: `(${n2(m + k * s)} − ${m}) / ${s} = ${n2(k)}, then ${g}·${par(k)} + ${par(b)} = ${n2(g * k + b)}` }; } });

  add({ id: "adam", sid: "dl", ch: ["dl1", "mt5"], title: "Adam, two steps", hook: "Momentum plus a personal step size",
    make(r) { const g1 = r ? r.pick([4, 10, -5]) : 10, g2 = r ? r.pick([.1, -.1, .5]) : .1, lr = .1, b1 = .9, b2 = .99, S = [], G = [g1, g2], cl = ["w₁", "w₂"]; let w = [1, 1];
      S.push({ say: "Two weights. One has a huge gradient, the other a tiny one. Plain SGD would lurch on w₁ and crawl on w₂.", calc: `SGD steps: ${n2(-lr * g1)} and ${n2(-lr * g2, 3)}`, rows: [[V("g", "gradient", G, { c: "h", cl })]] });
      const m = G.map(g => (1 - b1) * g), v = G.map(g => (1 - b2) * g * g);
      S.push({ say: "m is a running average of gradients: the direction.", calc: `0.9·0 + 0.1·${par(g1)} = <em>${n2(m[0])}</em>`, rows: [[V("g", "gradient", G, { c: "h", cl })], [V("m", "m", m, { c: "q", d: 3 })]] });
      S.push({ say: "v is a running average of squared gradients: the size.", calc: `0.99·0 + 0.01·${par(g1)}² = <em>${n2(v[0])}</em>`, rows: [[V("m", "m", m, { c: "q", d: 3, cl })], [V("v", "v", v, { c: "k", d: 5 })]] });
      const mh = m.map(x => x / (1 - b1)), vh = v.map(x => x / (1 - b2));
      S.push({ say: "Both start at 0, so they are too small. Bias correction fixes that.", calc: `m: ${n2(m[0])}/0.1 = <em>${n2(mh[0])}</em> &nbsp; v: ${n2(v[0])}/0.01 = <em>${n2(vh[0])}</em>`, rows: [[V("mh", "m̂", mh, { c: "q", d: 3, cl })], [V("vh", "v̂", vh, { c: "k", d: 3 })]] });
      const st = mh.map((x, i) => -lr * x / Math.sqrt(vh[i])); w = w.map((x, i) => x + st[i]);
      S.push({ say: "Divide direction by size. Both weights move the same distance, whatever their gradient.", calc: `−0.1·${par(mh[0])}/√${n2(vh[0])} = <em>${n2(st[0])}</em>`, rows: [[V("st", "Adam step", st, { c: "v", cl })], [V("w", "new w", w, { c: "x" })]] }); return S; },
    quiz(r) { const g = r.int(2, 50), lr = r.pick([.1, .01, .001]); return { q: `First Adam step, gradient ${g}, learning rate ${lr}.<br>How far does the weight move (absolute value, ignore ε)?`, ans: lr, tol: lr / 20, how: `After bias correction m̂ = ${g} and √v̂ = ${g}, so the step is lr·1 = ${lr}.` }; } });

  add({ id: "diffuse", sid: "dl", ch: ["dl9"], title: "Diffusion, noising and back", hook: "Break a picture, learn to unbreak it",
    make(r) { const x = r ? r.mat(2, 2, -1, 1) : [[1, -1], [-1, 1]], e = r ? r.mat(2, 2, -2, 2).map(a => a.map(b => b / 2)) : [[.5, -1], [1, 0]], S = [], cb = (a, A, b, B) => A.map((q, i) => q.map((v, j) => a * v + b * B[i][j])), at = ab => cb(Math.sqrt(ab), x, Math.sqrt(1 - ab), e);
      S.push({ say: "A 2×2 “picture” and a grid of random noise.", rows: [[M("x", "x₀", x, { c: "q" }), M("e", "noise ε", e, { c: "h" })]] });
      [.64, .36].forEach((ab, i) => S.push({ say: i ? "Later step: more noise, less picture." : "Mix them. ᾱ says how much of the picture survives.", calc: `ᾱ=${ab}: &nbsp; ${n2(Math.sqrt(ab))}·${par(x[0][0])} + ${n2(Math.sqrt(1 - ab))}·${par(e[0][0])} = <em>${n2(at(ab)[0][0])}</em>`, rows: [[op(n2(Math.sqrt(ab)) + "×"), M("x", "x₀", x, { c: "q" }), op("+ " + n2(Math.sqrt(1 - ab)) + "×"), M("e", "ε", e, { c: "h" })], [op("="), M("xt", "noisy xₜ", at(ab), { c: "z", hl: ["0,0"] })]] }));
      S.push({ say: "The network sees only the noisy grid and must guess the noise. Loss = squared difference from the real ε.", rows: [[M("xt", "noisy xₜ", at(.36), { c: "z" }), op("→ net →"), M("eh", "guessed ε", e, { c: "h" })]] });
      S.push({ say: "With a perfect guess you can solve for the clean picture.", calc: `(${n2(at(.36)[0][0])} − 0.8·${par(e[0][0])}) / 0.6 = <em>${n2(x[0][0])}</em>`, rows: [[M("xt", "noisy", at(.36), { c: "z" }), op("→"), M("x", "x₀", x, { c: "v" })]] }); return S; },
    quiz(r) { const [a, b] = r.pick([[.8, .6], [.6, .8]]), x = r.int(-1, 2), e = r.int(-2, 2); return { q: `ᾱ = ${n2(a * a)}, x₀ = ${n2(x)}, ε = ${n2(e)}.<br>xₜ = √ᾱ·x₀ + √(1−ᾱ)·ε = ?`, ans: a * x + b * e, how: `${a}·${par(x)} + ${b}·${par(e)} = ${n2(a * x + b * e)}` }; } });

  // ------------- LLM
  add({ id: "mask", sid: "llm", ch: ["ll3", "dl6"], title: "Causal mask", hook: "No peeking at the next word",
    make(r) { const w = ["the", "cat", "sat"], s = r ? r.mat(3, 3, 0, 3) : [[1, 3, 2], [0, 2, 3], [2, 1, 1]], S = [], mk = s.map((a, i) => a.map((b, j) => j > i ? "−∞" : b)), A = s.map((a, i) => { const p = softmax(a.slice(0, i + 1)); return [0, 1, 2].map(j => p[j] || 0); });
      S.push({ say: "Attention scores for three words. Rows ask, columns answer.", rows: [[M("s", "scores", s, { rl: w, cl: w, c: "z" })]] });
      S.push({ say: "When predicting, “the” must not see “cat” or “sat”. They have not been written yet.", rows: [[M("s", "scores", s, { rl: w, cl: w, c: "z", hl: ["0,1", "0,2", "1,2"] })]] });
      S.push({ say: "Replace those cells with minus infinity.", calc: "e<sup>−∞</sup> = <em>0</em>", rows: [[M("s", "masked", mk, { rl: w, cl: w, c: "z", hl: ["0,1", "0,2", "1,2"] })]] });
      S.push({ say: "Softmax each row. Blocked cells become exactly 0 and the others still sum to 1.", calc: `row “cat”: ${n2(A[1][0])} + ${n2(A[1][1])} + 0 = 1`, rows: [[M("A", "attention", A, { rl: w, cl: w, c: "h", heat: "p", row: 1 })]] });
      S.push({ say: "The triangle lets one sentence train three predictions at once, each with only its own past.", rows: [[M("A", "attention", A, { rl: w, cl: w, c: "h", heat: "p" })]] }); return S; },
    quiz(r) { const n = r.int(3, 12); return { q: `A causal mask for a sequence of ${n} tokens.<br>How many cells are blocked?`, ans: n * (n - 1) / 2, how: `${n}·${n - 1}/2 = ${n * (n - 1) / 2}` }; } });

  add({ id: "posenc", sid: "llm", ch: ["ll2", "dl6"], title: "Positional encoding", hook: "Giving word order to a model that has none",
    make(r) { const S = [], d = 4, pe = p => [Math.sin(p), Math.cos(p), Math.sin(p / 100), Math.cos(p / 100)], E = r ? r.mat(1, 4, -1, 2)[0] : [1, 0, 1, -1], rl = ["pos 0", "pos 1", "pos 2"], P = [0, 1, 2].map(pe);
      S.push({ say: "“dog bites man” and “man bites dog” use the same vectors. Attention alone cannot tell them apart.", rows: [[V("E", "“dog” embedding", E, { c: "q" })]] });
      S.push({ say: "So give each position its own pattern of sines and cosines. d = 4 means two frequencies.", calc: "angles: pos / 1 and pos / 10000<sup>2/4</sup> = pos / 100", rows: [[M("P", "PE", P, { rl, cl: ["sin", "cos", "sin", "cos"], c: "k", show: 4 })]] });
      S.push({ say: "Position 1: the first pair turns fast, the second pair barely moves.", calc: `sin 1 = ${n2(P[1][0])}, cos 1 = ${n2(P[1][1])}, sin 0.01 = ${n2(P[1][2])}, cos 0.01 = ${n2(P[1][3])}`, rows: [[M("P", "PE", P, { rl, cl: ["sin", "cos", "sin", "cos"], c: "k", show: 8, row: 1 })]] });
      S.push({ say: "Like clock hands: a fast one for nearby words, slow ones for far apart.", rows: [[M("P", "PE", P, { rl, cl: ["sin", "cos", "sin", "cos"], c: "k" })]] });
      S.push({ say: "Add it to the word. The same “dog” now looks different at each position.", calc: `at pos 2, first number: ${par(E[0])} + ${n2(P[2][0])} = <em>${n2(E[0] + P[2][0])}</em>`, rows: [[M("Y", "dog + PE", P.map(p => p.map((v, i) => v + E[i])), { rl, c: "v", hl: ["2,0"] })]] }); return S; },
    quiz(r) { const p = r.int(1, 5); return { q: `Sinusoidal encoding, first dimension = sin(pos).<br>Value at position ${p} (radians, 2 decimals) = ?`, ans: Math.sin(p), how: `sin(${p}) = ${n2(Math.sin(p), 3)}` }; } });

  add({ id: "temperature", sid: "llm", ch: ["ll7"], title: "Temperature and top-k", hook: "The creativity dial of a chatbot",
    make(r) { const z = r ? [4, r.int(2, 3), r.int(0, 2), 0] : [4, 3, 1, 0], w = ["blue", "clear", "grey", "cheese"], S = [], b = (t, nm) => bars("b", w, softmax(z.map(v => v / t)), { max: 1, name: nm });
      S.push({ say: "“The sky is …” Four candidate words with raw scores.", rows: [[V("z", "logits", z, { c: "q", cl: w })]] });
      S.push({ say: "Temperature 1: plain softmax.", calc: `top word: <em>${n2(softmax(z)[0])}</em>`, rows: [[V("z", "logits", z, { c: "q", cl: w })], [b(1, "T = 1")]] });
      S.push({ say: "T = 0.5: divide by a half, so gaps double. The model plays safe.", calc: `[${z.map(v => v / .5).join(", ")}] → top word <em>${n2(softmax(z.map(v => v / .5))[0])}</em>`, rows: [[V("z", "z / 0.5", z.map(v => v / .5), { c: "q", cl: w })], [b(.5, "T = 0.5")]] });
      S.push({ say: "T = 2: gaps halve, odd words get a chance. Even “cheese”.", calc: `[${z.map(v => v / 2).join(", ")}] → cheese <em>${n2(softmax(z.map(v => v / 2))[3])}</em>`, rows: [[V("z", "z / 2", z.map(v => v / 2), { c: "q", cl: w })], [b(2, "T = 2")]] });
      const p = softmax(z), k = [p[0], p[1]], s = k[0] + k[1];
      S.push({ say: "Top-k with k = 2: keep the best two, throw the rest away, share out the 100% again.", calc: `${n2(k[0])} / (${n2(k[0])} + ${n2(k[1])}) = <em>${n2(k[0] / s)}</em>`, rows: [[bars("b", w, [k[0] / s, k[1] / s, 0, 0], { max: 1, name: "top-2" })]] }); return S; },
    quiz(r) { const a = r.pick([.4, .5, .3]), b = r.pick([.1, .2, .25]); return { q: `Top-2 sampling. The best two tokens have p = ${a} and ${b}.<br>New probability of the best one = ?`, ans: a / (a + b), how: `${a} / (${a} + ${b}) = ${n2(a / (a + b), 3)}` }; } });

  add({ id: "lora", sid: "llm", ch: ["ll5"], title: "LoRA", hook: "Fine-tune a giant with two thin strips",
    make(r) { const W = r ? r.mat(4, 4, -2, 2) : [[1, 0, 2, 0], [0, 1, 0, 1], [2, 0, 1, 0], [0, 1, 0, 1]], B = r ? r.mat(4, 1, -1, 2) : [[1], [0], [2], [1]], A = r ? r.mat(1, 4, -1, 1) : [[1, 0, -1, 1]], D = mul(B, A), S = [];
      S.push({ say: "A trained weight matrix with 16 numbers. Retraining all of them is expensive, so freeze it.", rows: [[M("W", "W (frozen)", W, { c: "x" })]] });
      S.push({ say: "Train only a tall strip B and a wide strip A. That is rank 1.", calc: "4 + 4 = <em>8</em> numbers instead of 16", rows: [[M("B", "B", B, { c: "k" }), op("×"), M("A", "A", A, { c: "q" })]] });
      S.push({ say: "Their product is a full-size update.", calc: `row 3: ${B[2][0]} × [${A[0].map(n2).join(", ")}] = <em>[${D[2].map(v => n2(v)).join(", ")}]</em>`, rows: [[M("B", "B", B, { c: "k", row: 2 }), op("×"), M("A", "A", A, { c: "q" })], [op("="), M("D", "ΔW", D, { c: "h", row: 2 })]] });
      S.push({ say: "Add it to the frozen weights. Swap strips and the same model gets a different skill.", rows: [[M("W", "W", W, { c: "x" }), op("+"), M("D", "ΔW", D, { c: "h" })], [op("="), M("N", "new W", W.map((a, i) => a.map((b, j) => b + D[i][j])), { c: "v" })]] });
      const d = 4096, rk = 8; S.push({ say: "At real size the saving is huge: a 4096×4096 layer with rank 8.", calc: `2·4096·8 = ${(2 * d * rk).toLocaleString("en")} of ${(d * d).toLocaleString("en")} = <em>${n2(100 * 2 * rk / d)}%</em>`, rows: [[bars("b", ["full", "LoRA"], [100, 100 * 2 * rk / d], { name: "% of weights trained" })]] }); return S; },
    quiz(r) { const d = r.pick([100, 256, 512, 1000]), k = r.pick([2, 4, 8]); return { q: `LoRA of rank ${k} on a ${d}×${d} matrix.<br>Trainable numbers = ?`, ans: 2 * d * k, how: `${d}·${k} + ${k}·${d} = ${2 * d * k}` }; } });

  add({ id: "kvcacheh", sid: "llm", ch: ["ll9"], title: "KV cache", hook: "Why the second token is faster",
    make(r) { const q = r ? [r.int(0, 2), r.int(1, 2)] : [1, 2], K = r ? r.mat(3, 2, 0, 2) : [[1, 0], [0, 1], [1, 1]], Vv = r ? r.mat(3, 2, 0, 4) : [[2, 0], [0, 4], [1, 1]], w = ["the", "cat", "sat"], S = [];
      S.push({ say: "Already generated: “the cat”. Their keys and values were computed once. Keep them.", rows: [[M("K", "K cache", K, { rl: w, c: "k", show: 4 }), M("V", "V cache", Vv, { c: "v", show: 4 })]] });
      S.push({ say: "New token “sat”. Compute only its own q, k, v and append one row to each cache.", rows: [[V("q", "q (sat)", q, { c: "q" })], [M("K", "K cache", K, { rl: w, c: "k", row: 2 }), M("V", "V cache", Vv, { c: "v", row: 2 })]] });
      const s = K.map(k => dot(q, k)), a = softmax(s.map(v => v / Math.SQRT2)), z = mul([a], Vv)[0];
      S.push({ say: "One query against all cached keys. One row of scores, not a whole matrix.", calc: `with “cat”: ${dotStr(q, K[1])} = <em>${s[1]}</em>`, rows: [[V("q", "q", q, { c: "q" }), op("·"), M("K", "K cache", K, { rl: w, c: "k" })], [op("="), V("s", "scores", s, { c: "z", cl: w })]] });
      S.push({ say: "Divide by √2, softmax, mix the cached values. Done.", calc: `[${a.map(v => n2(v)).join(", ")}] · V = <em>[${z.map(v => n2(v)).join(", ")}]</em>`, rows: [[V("a", "attention", a, { c: "h", cl: w, heat: "p" }), op("×"), M("V", "V", Vv, { c: "v" })], [op("="), V("z", "out", z, { c: "x" })]] });
      S.push({ say: "Writing 100 tokens: without a cache you recompute every earlier key each time.", calc: "1+2+…+100 = <em>5050</em> vs <em>100</em> key computations", rows: [[bars("b", ["no cache", "cache"], [5050, 100])]] }); return S; },
    quiz(r) { const n = r.pick([5, 10, 20, 50]); return { q: `Generate ${n} tokens with no cache: step t recomputes t keys.<br>Total key computations = ?`, ans: n * (n + 1) / 2, how: `${n}·${n + 1}/2 = ${n * (n + 1) / 2}. With a cache: ${n}.` }; } });

  add({ id: "bpeh", sid: "llm", ch: ["ll1"], title: "Byte-pair encoding", hook: "How “lowest” becomes two tokens", fixed: true,
    make() { const S = []; let ws = [["l", "o", "w"], ["l", "o", "w"], ["l", "o", "w", "e", "r"], ["n", "e", "w", "e", "s", "t"], ["n", "e", "w", "e", "s", "t"], ["l", "o", "w", "e", "s", "t"]]; const merges = [];
      const show = (hit) => ws.map((t, i) => [V("w" + i, "", t, { c: i % 2 ? "k" : "q", hl: hit ? t.map((x, j) => x === hit ? "0," + j : "").filter(Boolean) : [] })]);
      S.push({ say: "A tiny corpus, split into letters.", rows: show() });
      for (let k = 0; k < 4; k++) { const c = {}; ws.forEach(t => { for (let i = 0; i + 1 < t.length; i++) { const p = t[i] + "|" + t[i + 1]; c[p] = (c[p] || 0) + 1; } }); const [p, n] = Object.entries(c).sort((a, b) => b[1] - a[1])[0], [a, b] = p.split("|"); ws = ws.map(t => { const o = []; for (let i = 0; i < t.length; i++) if (t[i] === a && t[i + 1] === b) { o.push(a + b); i++; } else o.push(t[i]); return o; }); merges.push(a + b);
        S.push({ say: ["Count neighbours. The most frequent pair gets glued together everywhere.", "Count again with the new token included.", "Keep going. Common chunks grow on their own.", "Word pieces like “est” appear without any grammar rules."][k], calc: `“${a}” + “${b}” seen ${n} times → <em>${a + b}</em>`, rows: show(a + b) }); }
      S.push({ say: "The vocabulary is the letters plus the merges, learned in this order.", calc: merges.join(" &nbsp;→&nbsp; "), rows: show() }); return S; },
    quiz(r) { const b = r.pick([256, 100, 26]), m = r.pick([50, 200, 1000]); return { q: `BPE starts with ${b} base symbols and runs ${m} merges.<br>Vocabulary size = ?`, ans: b + m, how: `Each merge adds one token: ${b} + ${m} = ${b + m}` }; } });

  add({ id: "ragh", sid: "llm", ch: ["ll8"], title: "RAG retrieval", hook: "Find the right page before answering",
    make(r) { const D = r ? r.mat(3, 3, 0, 3).map(a => { a[0]++; return a; }) : [[3, 0, 1], [0, 4, 0], [2, 1, 2]], q = r ? [r.int(1, 3), r.int(0, 2), r.int(0, 2)] : [2, 0, 1], rl = ["leave", "salary", "travel"], S = [], len = v => Math.hypot(...v);
      S.push({ say: "Three policy documents and a question, all turned into vectors.", rows: [[M("D", "documents", D, { rl, c: "k" })], [V("q", "question", q, { c: "q" })]] });
      const s = D.map(d => dot(d, q)), c = D.map((d, i) => s[i] / len(d) / len(q)), b = c.indexOf(Math.max(...c));
      S.push({ say: "Dot product of the question with each document.", calc: `${rl[0]}: ${dotStr(D[0], q)} = <em>${s[0]}</em>`, rows: [[M("D", "documents", D, { rl, c: "k", row: 0 }), op("·"), M("qt", "q", col(q), { c: "q" }), op("="), M("s", "dot", col(s), { c: "z" })]] });
      S.push({ say: "Divide by the lengths so long documents get no unfair bonus.", calc: `${s[0]} / (${n2(len(D[0]))}·${n2(len(q))}) = <em>${n2(c[0])}</em>`, rows: [[bars("c", rl, c, { max: 1, name: "cosine" })]] });
      S.push({ say: `Best match: “${rl[b]}”. Paste it into the prompt and let the model answer from it.`, rows: [[bars("c", rl, c, { max: 1, hl: b, name: "cosine" })]] }); return S; },
    quiz(r) { const [a, b, h] = r.pick([[3, 4, 5], [6, 8, 10], [4, 3, 5]]), [c, d, g] = r.pick([[1, 0, 1], [0, 2, 2], [4, 3, 5]]); return { q: `Cosine similarity of [${a}, ${b}] and [${c}, ${d}] = ?`, ans: (a * c + b * d) / h / g, how: `(${a * c} + ${b * d}) / (${h}·${g}) = ${n2((a * c + b * d) / h / g)}` }; } });

  // ------------- VLM / Meta
  add({ id: "patch", sid: "vlm", ch: ["vl1", "mv1"], title: "Image to tokens (ViT)", hook: "Cutting a picture into words",
    make(r) { const I = r ? r.mat(4, 4, 0, 3) : [[1, 1, 0, 0], [1, 1, 0, 0], [0, 0, 2, 2], [0, 3, 2, 2]], E = [[1, 0], [0, 1], [1, 0], [0, 1]], S = [], pc = [[0, 0], [0, 2], [2, 0], [2, 2]], P = pc.map(([a, b]) => [I[a][b], I[a][b + 1], I[a + 1][b], I[a + 1][b + 1]]), rl = ["p1", "p2", "p3", "p4"];
      S.push({ say: "A 4×4 image. A Transformer wants a list of tokens, not a grid.", rows: [[M("I", "image", I, { heat: "img" })]] });
      pc.forEach(([a, b], i) => S.push({ ms: i ? 2000 : 4200, say: i ? `Patch ${i + 1}.` : "Cut it into 2×2 patches and flatten each one into a row.", rows: [[M("I", "image", I, { heat: "img", hl: win(a, b, 2) }), op("→"), M("P", "patches", P, { rl, c: "q", show: 4 * (i + 1), row: i })]] }));
      const Z = mm(S, { k: "P", n: "patches", m: P, c: "q", rl }, { k: "E", n: "E", m: E, c: "k" }, { k: "Z", n: "tokens", c: "v" }, "One shared matrix E turns every patch into an embedding.", { detail: 1 });
      const pos = [[.1, 0], [.2, 0], [.3, 0], [.4, 0]];
      S.push({ say: "Add a position vector to each, otherwise shuffling the patches would change nothing.", calc: `p4: ${n2(Z[3][0])} + 0.4 = <em>${n2(Z[3][0] + .4)}</em>`, rows: [[M("Z", "tokens", Z, { rl, c: "v" }), op("+"), M("pos", "position", pos, { c: "x" }), op("="), M("Y", "ready", Z.map((a, i) => a.map((b, j) => b + pos[i][j])), { c: "h" })]] });
      S.push({ say: "Real ViT: 224×224 image, 16×16 patches.", calc: "(224/16)² = 14² = <em>196</em> tokens", rows: [[note("From here on it is ordinary attention.")]] }); return S; },
    quiz(r) { const p = r.pick([8, 14, 16, 32]), n = r.int(4, 24), s = p * n; return { q: `Image ${s}×${s}, patch ${p}×${p}.<br>Number of patch tokens = ?`, ans: n * n, how: `(${s}/${p})² = ${n}² = ${n * n}` }; } });

  add({ id: "cliph", sid: "vlm", ch: ["vl2", "dl10"], title: "CLIP matching", hook: "Pictures and captions in one space",
    make(r) { const t = ["dog", "car", "tree"], mk = () => r.pick([[1, 0], [.8, .6], [.6, .8], [0, 1], [.6, -.8]]), I = r ? [mk(), mk(), mk()] : [[1, 0], [0, 1], [.6, -.8]], X = r ? I.map((v, i) => r.pick([v, v, [v[1], v[0]]])) : [[.8, .6], [0, 1], [.6, -.8]], S = [], s = mul(I, T(X)), l = s.map(a => a.map(b => b * 5)), p = l.map(softmax), L = -sum(p.map((a, i) => Math.log(a[i]))) / 3;
      S.push({ say: "Three photos and their three captions. Each is a vector of length 1.", rows: [[M("I", "images", I, { rl: t, c: "q" }), M("X", "texts", X, { c: "k" })]] });
      S.push({ say: "Compare every image with every caption. True pairs sit on the diagonal.", calc: `dog photo · dog text: ${dotStr(I[0], X[0])} = <em>${n2(s[0][0])}</em>`, rows: [[M("s", "similarity", s, { rl: t, cl: t, c: "z", hl: ["0,0", "1,1", "2,2"] })]] });
      S.push({ say: "Scale up (here ×5), then softmax along each row: which caption fits this photo?", calc: `dog row: [${p[0].map(v => n2(v)).join(", ")}]`, rows: [[M("p", "probability", p, { rl: t, cl: t, c: "h", heat: "p", hl: ["0,0", "1,1", "2,2"] })]] });
      S.push({ say: "Loss: −ln of the diagonal, averaged. Real CLIP also does the columns, for captions finding photos.", calc: `(${p.map((a, i) => n2(-Math.log(a[i]))).join(" + ")}) / 3 = <em>${n2(L)}</em>`, rows: [[M("p", "probability", p, { rl: t, cl: t, c: "h", heat: "p", hl: ["0,0", "1,1", "2,2"] })]] });
      S.push({ say: "Training pushes the diagonal up and everything else down. Then any text label becomes a classifier.", rows: [[M("s", "similarity", s, { rl: t, cl: t, c: "z", hl: ["0,0", "1,1", "2,2"] })]] }); return S; },
    quiz(r) { const n = r.pick([4, 8, 32, 64, 128]); return { q: `CLIP batch of ${n} image–text pairs.<br>How many wrong pairs are in the similarity matrix?`, ans: n * n - n, how: `${n}² − ${n} = ${n * n - n}` }; } });

  add({ id: "protonetg", sid: "meta", ch: ["me2", "me1", "me5"], title: "Prototypical network", hook: "Learn a new class from two examples",
    make(r) { const A = r ? r.mat(2, 2, 0, 2) : [[0, 1], [2, 1]], B = r ? r.mat(2, 2, 3, 5) : [[4, 3], [4, 5]], q = r ? [r.int(1, 4), r.int(1, 4)] : [2, 3], mean = P => [(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2], a = mean(A), b = mean(B), S = [], d = [a, b].map(c => (c[0] - q[0]) ** 2 + (c[1] - q[1]) ** 2), p = softmax(d.map(v => -v));
      const pl = n => plot("p", { x: [-.5, 6], y: [-.5, 6], w: 210, h: 170, pts: [...A.map(v => ({ x: v[0], y: v[1], c: "#2f5bd3", r: 4 })), ...B.map(v => ({ x: v[0], y: v[1], c: "#e0641a", r: 4 })), ...(n > 0 ? [{ x: a[0], y: a[1], c: "#2f5bd3", r: 9, t: "A" }, { x: b[0], y: b[1], c: "#e0641a", r: 9, t: "B" }] : []), ...(n > 1 ? [{ x: q[0], y: q[1], c: "#1a1d24", r: 6, t: "?" }] : [])], seg: n > 2 ? [[...q, ...a, "#15803d", 2, 1], [...q, ...b, "#15803d", 2, 1]] : [] });
      S.push({ say: "Two brand-new classes, two examples each (2-way 2-shot), already embedded.", rows: [[pl(0)], [M("A", "class A", A, { c: "q" }), M("B", "class B", B, { c: "k" })]] });
      S.push({ say: "Prototype = the average of a class’s examples. No training step needed.", calc: `A: ((${A[0][0]}+${A[1][0]})/2, (${A[0][1]}+${A[1][1]})/2) = <em>(${a.map(v => n2(v)).join(", ")})</em>`, rows: [[pl(1)]] });
      S.push({ say: "A query arrives. Squared distance to each prototype.", calc: `to A: (${q[0]}−${n2(a[0])})² + (${q[1]}−${n2(a[1])})² = <em>${n2(d[0])}</em>, to B: <em>${n2(d[1])}</em>`, rows: [[pl(3)]] });
      S.push({ say: "Softmax of negative distances: nearer means more probable.", calc: `e<sup>−${n2(d[0])}</sup> / (e<sup>−${n2(d[0])}</sup> + e<sup>−${n2(d[1])}</sup>) = <em>${n2(p[0])}</em>`, rows: [[bars("b", ["class A", "class B"], p, { max: 1, hl: p[0] >= p[1] ? 0 : 1 })], [pl(3)]] }); return S; },
    quiz(r) { const n = r.int(2, 10), k = r.pick([1, 5, 10]), q = r.pick([5, 10, 15]); return { q: `${n}-way ${k}-shot episode with ${q} query images per class.<br>Images in the episode = ?`, ans: n * (k + q), how: `${n}·(${k} + ${q}) = ${n * (k + q)}` }; } });

  add({ id: "mamlh", sid: "meta", ch: ["me3"], title: "MAML with one weight", hook: "Find a start that learns fast",
    make(r) { const a = r ? r.int(-2, 1) : 0, b = r ? a + r.int(3, 5) : 4, w0 = r ? b + r.int(0, 2) : 5, al = .25, be = .5, S = []; let w = w0;
      const pl = (pts) => plot("p", { x: [a - 2, w0 + 1.5], y: [-1, 14], h: 150, f: x => Math.min(14, (x - a) ** 2), seg: Array.from({ length: 40 }, (_, i) => { const L = a - 2, st = (w0 + 3.5 - a) / 40, x = L + i * st, y = x + st, f = v => Math.min(14, (v - b) ** 2); return [x, f(x), y, f(y), "#e0641a", 2.5]; }), pts });
      S.push({ say: `Two tasks. Task A wants w = ${n2(a)}, task B wants w = ${n2(b)}. Loss is squared distance.`, rows: [[pl([{ x: w, y: 0, t: "w", c: "#1a1d24" }])]] });
      for (let t = 0; t < 2; t++) { const ad = [a, b].map(m => w - al * 2 * (w - m)), g = [a, b].map((m, i) => 2 * (ad[i] - m) * (1 - 2 * al)), nw = w - be * sum(g);
        S.push({ say: `${t ? "Second" : "First"} inner loop: from the shared start, take one step for each task.`, calc: `A: ${n2(w)} − 0.25·2·(${n2(w)} − ${par(a)}) = <em>${n2(ad[0])}</em> &nbsp; B: <em>${n2(ad[1])}</em>`, rows: [[pl([{ x: w, y: 0, t: "w", c: "#1a1d24" }, { x: ad[0], y: 0, c: "#2f5bd3" }, { x: ad[1], y: 0, c: "#e0641a" }])], [V("ad", "adapted", ad, { c: "v", cl: ["A", "B"] })]] });
        S.push({ say: "Outer loop: gradient of the loss after adapting. The chain rule adds the factor (1 − 2·0.25).", calc: `${n2(g[0])} + ${par(g[1])} = <em>${n2(sum(g))}</em> → w = ${n2(w)} − 0.5·${par(sum(g))} = <em>${n2(nw)}</em>`, rows: [[V("g", "meta-grad", g, { c: "h", cl: ["A", "B"] })], [pl([{ x: nw, y: 0, t: "w", c: "#1a1d24" }])]] }); w = nw; }
      S.push({ say: `The start drifts to ${n2((a + b) / 2)}: best for neither task, but one step away from both.`, rows: [[pl([{ x: (a + b) / 2, y: 0, t: "goal", c: "#15803d" }])]] }); return S; },
    quiz(r) { const w = r.int(1, 6), m = r.int(-2, 3), al = r.pick([.1, .25]); return { q: `Task loss (w − ${par(m)})², start w = ${w}, inner rate ${al}.<br>Adapted weight after one inner step = ?`, ans: w - al * 2 * (w - m), how: `${w} − ${al}·2·(${w} − ${par(m)}) = ${n2(w - al * 2 * (w - m))}` }; } });
})();
