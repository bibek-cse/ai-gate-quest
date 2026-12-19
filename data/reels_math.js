/* AI by Hand reels: Maths for AI + Machine Learning */
(function () {
  const { M, V, op, note, bars, plot, mm, n2, par, dot, T, mul, softmax, sum, dotStr, add, svg } = BH;
  const len = v => Math.hypot(...v), sg = z => 1 / (1 + Math.exp(-z));

  add({ id: "dot", sid: "math", ch: ["mt1", "ll8"], title: "Dot product and cosine", hook: "How a computer measures “similar”",
    make(r) { const a = r ? [r.int(1, 4), r.int(0, 4), r.int(1, 3)] : [2, 1, 2], b = r ? [r.int(1, 4), r.int(1, 4), r.int(0, 3)] : [1, 2, 2], S = []; let s = 0;
      const A = o => V("a", "a", a, { c: "q", ...o }), B = o => V("b", "b", b, { c: "k", ...o });
      S.push({ say: "Two vectors. Do they point the same way?", rows: [[A()], [B()]] });
      a.forEach((x, i) => { const p = s; s += x * b[i]; S.push({ say: `Multiply the pair in slot ${i + 1}. Add it to the running total.`, calc: `${n2(p)} + ${x}·${b[i]} = <em>${s}</em>`, rows: [[A({ col: i })], [B({ col: i })], [op("a·b ="), V("s", "", [s], { c: "v" })]] }); });
      S.push({ say: "The dot product also grows with length, so measure each length.", calc: `|a| = √${sum(a.map(x => x * x))} = ${n2(len(a))} &nbsp; |b| = √${sum(b.map(x => x * x))} = ${n2(len(b))}`, rows: [[A()], [B()], [op("a·b ="), V("s", "", [s], { c: "v" })]] });
      const c = s / len(a) / len(b);
      S.push({ say: "Divide the lengths away. What is left is cosine similarity: 1 means same direction, 0 means unrelated.", calc: `${s} / (${n2(len(a))} × ${n2(len(b))}) = <em>${n2(c)}</em>`, rows: [[A()], [B()], [op("cos ="), V("c", "", [c], { c: "z" })]] }); return S; },
    quiz(r) { const a = [r.int(1, 5), r.int(-3, 4), r.int(0, 4)], b = [r.int(-2, 4), r.int(1, 4), r.int(1, 3)]; return { q: `a = [${a.map(n2).join(", ")}]<br>b = [${b.map(n2).join(", ")}]<br>a·b = ?`, ans: dot(a, b), how: `${dotStr(a, b)} = ${n2(dot(a, b))}` }; } });

  add({ id: "matmul", sid: "math", ch: ["mt2"], title: "Matrix multiplication", hook: "The one operation every network runs",
    make(r) { const A = r ? r.mat(2, 3, 0, 4) : [[1, 2, 0], [3, 1, 2]], B = r ? r.mat(3, 2, 0, 4) : [[2, 1], [1, 3], [4, 0]], S = [];
      S.push({ say: "Check the shapes first. The inner sizes must match.", calc: "(2×<em>3</em>) · (<em>3</em>×2) → 2×2", rows: [[M("A", "A", A, { c: "q" }), op("×"), M("B", "B", B, { c: "k" })]] });
      const C = mm(S, { k: "A", n: "A", m: A, c: "q" }, { k: "B", n: "B", m: B, c: "k" }, { k: "C", n: "C", c: "v" }, "Every output cell is one row of A dotted with one column of B.", { detail: 4 });
      S.push({ say: "Cell count times inner size gives the cost: 2·2·3 = 12 multiplications.", rows: [[M("C", "C = AB", C, { c: "v" })]] }); return S; },
    quiz(r) { const a = [r.int(0, 5), r.int(-2, 4)], A = [a, [1, 2]], B = r.mat(2, 2, -2, 4), j = r.int(0, 1), c = B.map(x => x[j]); return { q: `A = [[${a.map(n2).join(", ")}], [1, 2]]<br>B = [[${B[0].map(n2).join(", ")}], [${B[1].map(n2).join(", ")}]]<br>(AB) row 1, column ${j + 1} = ?`, ans: dot(a, c), how: `${dotStr(a, c)} = ${n2(dot(a, c))}` }; } });

  add({ id: "eigen", sid: "math", ch: ["mt3", "ml10"], title: "Eigenvectors", hook: "The directions a matrix cannot turn",
    make(r) { const a = r ? r.int(3, 4) : 2, b = r ? r.int(1, 2) : 1, A = [[a, b], [b, a]], l1 = a + b, l2 = a - b, S = [], L = l1 + .6;
      const P = (v, w) => plot("p", { x: [-1.2, L], y: [-1.2, L], w: 200, h: 170, seg: [[0, 0, w[0], w[1], "#e0641a", 3], [0, 0, v[0], v[1], "#2f5bd3", 4]], pts: [{ x: v[0], y: v[1], r: 4, c: "#2f5bd3", t: "v" }, { x: w[0], y: w[1], r: 5, c: "#e0641a", t: "Av", dx: -6, dy: -9 }] });
      const st = (v, say) => { const w = mul(A, v.map(x => [x])).map(x => x[0]); S.push({ say, calc: `[${dotStr(A[0], v)}, ${dotStr(A[1], v)}] = <em>[${w.map(x => n2(x)).join(", ")}]</em>`, rows: [[M("A", "A", A, { c: "q" }), op("×"), M("v", "v", v.map(x => [x]), { c: "k" }), op("="), M("w", "Av", w.map(x => [x]), { c: "v" })], [P(v, w)]] }); };
      st([1, 0], "Push v = [1, 0] through A. The output points somewhere else: not an eigenvector.");
      st([1, 1], `Now try v = [1, 1]. The output is the same direction, only ${l1} times longer.`);
      st([1, -1], `And v = [1, −1] stays on its own line too, scaled by ${n2(l2)}.`);
      S.push({ say: "To find the scales without guessing, solve trace and determinant.", calc: `λ² − ${2 * a}λ + ${a * a - b * b} = 0`, rows: [[M("A", "A", A, { c: "q" })], [note(`trace = ${a}+${a} = ${2 * a}`), note(`det = ${a}·${a} − ${b}·${b} = ${a * a - b * b}`)]] });
      S.push({ say: "Both checks pass: eigenvalues add up to the trace and multiply to the determinant.", calc: `λ₁ = <em>${l1}</em>, λ₂ = <em>${l2}</em> &nbsp; sum ${l1 + l2}, product ${l1 * l2}`, rows: [[M("A", "A", A, { c: "q" })], [bars("l", ["λ₁", "λ₂"], [l1, l2])]] }); return S; },
    quiz(r) { const a = r.int(2, 7), b = r.int(1, 4); return { q: `A = [[${a}, ${b}], [${b}, ${a}]]<br>Largest eigenvalue = ?`, ans: a + b, how: `A·[1,1] = [${a}+${b}, ${b}+${a}] = ${a + b}·[1,1]` }; } });

  add({ id: "chain", sid: "math", ch: ["mt4", "ml8"], title: "Chain rule on a graph", hook: "Backprop is just this, repeated",
    make(r) { const w = r ? r.int(1, 4) : 2, x = r ? r.int(1, 4) : 3, b = r ? r.int(-3, 2) : 1, y = r ? r.int(2, 9) : 5, z = w * x, p = z + b, e = p - y, L = e * e, S = [];
      const row = (f, g) => { const nm = ["w·x", "+b", "−y", "( )²"], v = [z, p, e, L], gr = [2 * e, 2 * e, 2 * e, 1]; return [[V("i", "inputs w, x, b, y", [w, x, b, y], { c: "q" })], [V("v", "forward: z, p, e, L", v, { c: "v", show: f, cl: nm })], [V("g", "backward: ∂L/∂ each", gr.map((q, i) => i >= 4 - g ? q : "?"), { c: "h", hl: g ? ["0," + (4 - g)] : [] })]]; };
      S.push({ say: `A tiny model: p = w·x + b, loss = (p − y)². Walk forward first.`, calc: `${w}·${x} = <em>${z}</em>`, rows: row(1, 0) });
      S.push({ say: "Add the bias.", calc: `${z} + ${par(b)} = <em>${n2(p)}</em>`, rows: row(2, 0) });
      S.push({ say: "Subtract the target, then square to get the loss.", calc: `${par(p)} − ${y} = ${n2(e)}, &nbsp; squared = <em>${L}</em>`, rows: row(4, 0) });
      S.push({ say: "Now backward. The loss changes one-for-one with itself.", calc: "∂L/∂L = <em>1</em>", rows: row(4, 1) });
      S.push({ say: "Through the square: multiply by 2e.", calc: `1 · 2·${par(e)} = <em>${n2(2 * e)}</em>`, rows: row(4, 2) });
      S.push({ say: "Adding or subtracting a constant has slope 1, so the gradient passes straight through.", calc: `${n2(2 * e)} · 1 · 1 = <em>${n2(2 * e)}</em>`, rows: row(4, 4) });
      S.push({ say: "Last hop: z = w·x has slope x with respect to w.", calc: `∂L/∂w = ${par(2 * e)} · ${x} = <em>${n2(2 * e * x)}</em>`, rows: [...row(4, 4), [note(`∂L/∂w = ${n2(2 * e * x)}`, "h"), note(`∂L/∂b = ${n2(2 * e)}`, "h")]] });
      S.push({ say: `Check it: nudge w by 0.01 and the loss moves by about 0.01 × ${n2(2 * e * x)}.`, calc: `(${n2(w + .01)}·${x} + ${par(b)} − ${y})² − ${L} = ${n2(((w + .01) * x + b - y) ** 2 - L, 4)}`, rows: [...row(4, 4)] }); return S; },
    quiz(r) { const w = r.int(1, 4), x = r.int(1, 4), y = r.int(1, 9), e = w * x - y; return { q: `L = (w·x − y)²<br>w = ${w}, x = ${x}, y = ${y}<br>∂L/∂w = ?`, ans: 2 * e * x, how: `2·(w·x − y)·x = 2·${par(e)}·${x} = ${n2(2 * e * x)}` }; } });

  add({ id: "gd", sid: "math", ch: ["mt5", "dl1"], title: "Gradient descent", hook: "Walk downhill, one number at a time",
    make(r) { const m = r ? r.int(2, 4) : 3, lr = r ? r.pick([.1, .2, .3]) : .2, S = [], f = w => (w - m) ** 2, seen = []; let w = 0;
      const pl = () => plot("p", { x: [-.6, 2 * m + .6], y: [-1, (m + .6) ** 2], f, pts: [...seen.slice(0, -1).map(x => ({ x, r: 4, c: "#e7a08e" })), { x: w, t: "w = " + n2(w), dx: w < .5 ? 12 : -22, dy: w < .5 ? -4 : -26 }], h: 170 });
      seen.push(0); S.push({ say: `Loss = (w − ${m})². We start at w = 0 and cannot see the bottom, only the slope.`, rows: [[pl()]] });
      for (let k = 0; k < 4; k++) { const g = 2 * (w - m), nw = w - lr * g; const a = w; w = nw; seen.push(w); S.push({ say: k === 0 ? "Slope is negative, so step right. Step = learning rate × slope." : k === 1 ? "Same rule again. The slope is smaller, so the step shrinks by itself." : k === 2 ? "No one told it to slow down. The gradient did." : `Closing in on w = ${m}, where the slope is 0.`, calc: `${n2(a)} − ${lr}·${par(g)} = <em>${n2(nw)}</em>`, rows: [[pl()], [note("slope 2(w − " + m + ") = " + n2(g)), note("loss " + n2(f(a)) + " → " + n2(f(nw)), "v")]] }); }
      S.push({ say: `Each step keeps the factor (1 − 2·lr) of the error. If that is bigger than 1 in size, it explodes.`, calc: `1 − 2·${lr} = <em>${n2(1 - 2 * lr)}</em> → safe. &nbsp; lr = 1.1 gives −1.2 → diverges`, rows: [[pl()]] }); return S; },
    quiz(r) { const m = r.int(2, 6), w = r.int(0, 8), lr = r.pick([.1, .2, .25, .5]), g = 2 * (w - m); return { q: `Loss = (w − ${m})², w = ${w}, lr = ${lr}<br>w after one step = ?`, ans: w - lr * g, how: `slope = 2(${w} − ${m}) = ${n2(g)}, so ${w} − ${lr}·${par(g)} = ${n2(w - lr * g)}` }; } });

  add({ id: "bayes", sid: "math", ch: ["mt6", "ml5"], title: "Bayes with 1000 people", hook: "A positive test, and still probably fine",
    make(r) { const pr = r ? r.pick([1, 2, 5]) : 1, se = r ? r.pick([80, 90]) : 90, fp = r ? r.pick([5, 10]) : 9, sick = 10 * pr, well = 1000 - sick, tp = sick * se / 100, f = well * fp / 100, S = [], tot = tp + f;
      const tab = (n, hl) => M("t", "", [[tp, sick - tp], [f, well - f]], { rl: ["sick", "healthy"], cl: ["test +", "test −"], show: n, hl, d: 1, c: "q" });
      S.push({ say: `1000 people. ${pr}% are sick. The test catches ${se}% of the sick and wrongly flags ${fp}% of the healthy.`, calc: `${sick} sick, ${well} healthy`, rows: [[bars("b", ["sick", "healthy"], [sick, well])]] });
      S.push({ say: "How many sick people test positive?", calc: `${sick} × ${se / 100} = <em>${n2(tp)}</em>`, rows: [[tab(1, ["0,0"])]] });
      S.push({ say: "How many healthy people also test positive? Few percent, but of a huge group.", calc: `${well} × ${fp / 100} = <em>${n2(f, 1)}</em>`, rows: [[tab(3, ["1,0"])]] });
      S.push({ say: "You tested positive, so you live in the first column. Ignore the rest.", calc: `${n2(tp)} + ${n2(f, 1)} = ${n2(tot, 1)} positives`, rows: [[tab(4, ["0,0", "1,0"])]] });
      S.push({ say: "Share of that column that is truly sick. That is Bayes’ theorem.", calc: `${n2(tp)} / ${n2(tot, 1)} = <em>${n2(tp / tot, 3)}</em>`, rows: [[tab(4, ["0,0"])], [bars("c", ["sick", "healthy"], [tp / tot, f / tot], { max: 1, name: "given a positive test" })]] }); return S; },
    quiz(r) { const s = r.pick([10, 20, 50]), se = r.pick([80, 90]), fp = r.pick([5, 10]), tp = s * se / 100, f = (1000 - s) * fp / 100; return { q: `1000 people, ${s} sick. Sensitivity ${se}%, false-positive rate ${fp}%.<br>P(sick | positive) = ?  (2 decimals)`, ans: tp / (tp + f), how: `${n2(tp)} / (${n2(tp)} + ${n2(f, 1)}) = ${n2(tp / (tp + f), 3)}` }; } });

  add({ id: "mle", sid: "math", ch: ["mt8"], title: "Maximum likelihood", hook: "Which coin would produce this data?",
    make(r) { const n = r ? r.int(5, 10) : 10, h = r ? r.int(2, n - 2) : 7, L = p => p ** h * (1 - p) ** (n - h), S = [], mx = L(h / n), ps = [.3, .5, h / n];
      const pl = k => plot("p", { x: [0, 1], y: [-.06, 1.15], f: p => L(p) / mx, pts: ps.slice(0, k).map((p, i) => ({ x: p, t: "p=" + n2(p), c: i === 2 ? "#15803d" : "#b3261e", dy: i === 2 ? -8 : 16 })), h: 160 });
      S.push({ say: `You toss a coin ${n} times and see ${h} heads. What is p, the chance of heads?`, calc: `L(p) = p<sup>${h}</sup>(1 − p)<sup>${n - h}</sup>`, rows: [[pl(0)]] });
      ps.slice(0, 2).forEach((p, i) => S.push({ say: i ? "Try a fair coin. Compare its score with the one before." : "Guess p = 0.3. How likely is our data under that coin?", calc: `${p}<sup>${h}</sup> · ${n2(1 - p)}<sup>${n - h}</sup> = <em>${L(p).toExponential(2)}</em>`, rows: [[pl(i + 1)]] }));
      S.push({ say: "Take the log and set the slope to zero instead of guessing.", calc: `${h}/p − ${n - h}/(1 − p) = 0`, rows: [[pl(2)]] });
      S.push({ say: "The peak sits exactly at the fraction of heads you saw.", calc: `p = ${h}/${n} = <em>${n2(h / n)}</em>, &nbsp; L = ${mx.toExponential(2)}`, rows: [[pl(3)]] }); return S; },
    quiz(r) { const n = r.pick([8, 10, 20, 25]), h = r.int(1, n - 1); return { q: `${h} heads in ${n} tosses.<br>Maximum-likelihood p = ?`, ans: h / n, how: `p = heads / tosses = ${h}/${n} = ${n2(h / n, 3)}` }; } });

  add({ id: "entropy", sid: "math", ch: ["mt10", "ml7", "ml3"], title: "Entropy and cross-entropy", hook: "Surprise, measured in bits",
    make(r) { const p = r ? r.pick([[.5, .25, .25], [.25, .5, .25], [.5, .5, 0]]) : [.5, .25, .25], q = r ? r.pick([[.25, .25, .5], [.25, .5, .25], [.5, .25, .25]]) : [.25, .25, .5], lb = ["cat", "dog", "fox"], lg = x => Math.log2(x), S = [], s = p.map(x => x ? -lg(x) : 0), H = sum(p.map((x, i) => x * s[i])), cs = q.map(x => -lg(x)), CE = dot(p, cs);
      S.push({ say: "True class probabilities. Rare things surprise us more.", rows: [[bars("p", lb, p, { max: 1, name: "truth p" })]] });
      S.push({ say: "Surprise of an outcome = −log₂ of its probability.", calc: p.filter(x => x).map(x => `−log₂ ${x} = ${n2(-lg(x))}`).filter((x, i, a) => a.indexOf(x) === i).join(" &nbsp; "), rows: [[bars("p", lb, p, { max: 1, name: "truth p" })], [V("s", "surprise (bits)", s, { c: "k", cl: lb })]] });
      S.push({ say: "Entropy is the average surprise, weighted by how often each happens.", calc: `${dotStr(p, s)} = <em>${n2(H)}</em> bits`, rows: [[V("pp", "p", p, { c: "q", cl: lb })], [V("s", "surprise", s, { c: "k" })], [op("H(p) ="), V("H", "", [H], { c: "v" })]] });
      S.push({ say: "Now a model predicts q. Its surprise uses q, but reality still follows p.", calc: `${dotStr(p, cs)} = <em>${n2(CE)}</em> bits`, rows: [[V("pp", "p (truth)", p, { c: "q", cl: lb })], [V("q", "q (model)", q, { c: "z" })], [V("cs", "−log₂ q", cs, { c: "k" })], [op("CE ="), V("CE", "", [CE], { c: "h" })]] });
      S.push({ say: "The gap is KL divergence: the extra bits you pay for a wrong model. It is never negative.", calc: `${n2(CE)} − ${n2(H)} = <em>${n2(CE - H)}</em>`, rows: [[bars("z", ["CE", "H(p)", "KL"], [CE, H, CE - H])]] }); return S; },
    quiz(r) { const k = r.int(1, 4), p = 1 / 2 ** k; return { q: `A model gives the correct class probability ${p}.<br>Cross-entropy loss in bits = ?`, ans: k, how: `−log₂(${p}) = ${k}` }; } });

  // ---------------- ML
  add({ id: "linreg", sid: "ml", ch: ["ml2", "dl1"], title: "Linear regression, one step", hook: "Three points, one line, one update",
    make(r) { const x = [1, 2, 3], y = r ? [r.int(1, 3), r.int(3, 5), r.int(4, 8)] : [2, 4, 5], lr = .1, S = []; let w = r ? r.int(0, 1) : 1, b = 0;
      const p = x.map(v => w * v + b), e = p.map((v, i) => v - y[i]), gw = 2 * dot(e, x) / 3, gb = 2 * sum(e) / 3, w2 = w - lr * gw, b2 = b - lr * gb, e2 = x.map((v, i) => w2 * v + b2 - y[i]), ms = v => sum(v.map(q => q * q)) / 3;
      const pl = (W, B, res) => plot("p", { x: [0, 3.6], y: [-.8, Math.max(...y) + 1.2], h: 160, seg: [[0, B, 3.5, W * 3.5 + B, "#2f5bd3"], ...(res ? x.map((v, i) => [v, y[i], v, W * v + B, "#b3261e", 2, 1]) : [])], pts: x.map((v, i) => ({ x: v, y: y[i], c: "#1c2a52" })) });
      S.push({ say: `Three points and a first guess: w = ${w}, b = ${b}.`, rows: [[pl(w, b)]] });
      S.push({ say: "Predict every point with w·x + b.", calc: x.map((v, i) => `${w}·${v}+${b}=${p[i]}`).join(" &nbsp; "), rows: [[V("x", "x", x, { c: "q" }), V("y", "y", y, { c: "x" })], [V("pp", "prediction", p, { c: "v" })], [pl(w, b, 1)]] });
      S.push({ say: "Error = prediction − target. Square and average for the loss.", calc: `(${e.map(v => par(v) + "²").join(" + ")}) / 3 = <em>${n2(ms(e))}</em>`, rows: [[V("e", "error", e, { c: "h" }), V("x", "x", x, { c: "q" })], [pl(w, b, 1)]] });
      S.push({ say: "Slope for w: errors dotted with x. Slope for b: just the errors.", calc: `g<sub>w</sub> = 2/3·(${dotStr(e, x)}) = <em>${n2(gw)}</em>`, rows: [[V("e", "error", e, { c: "h" }), V("x", "x", x, { c: "q" })], [note("g_w = " + n2(gw), "h"), note("g_b = 2/3·" + par(sum(e)) + " = " + n2(gb), "h")]] });
      S.push({ say: `Step against the slope. The line tilts towards the points.`, calc: `w = ${w} − 0.1·${par(gw)} = <em>${n2(w2)}</em>, &nbsp; b = <em>${n2(b2)}</em>`, rows: [[pl(w2, b2, 1)], [note(`loss ${n2(ms(e))} → ${n2(ms(e2))}`, "v")]] }); return S; },
    quiz(r) { const w = r.int(1, 3), x = r.int(1, 4), y = r.int(1, 12), e = w * x - y; return { q: `One point x = ${x}, y = ${y}. Model ŷ = w·x, w = ${w}.<br>Gradient of (ŷ − y)² for w = ?`, ans: 2 * e * x, how: `2·(${w * x} − ${y})·${x} = ${n2(2 * e * x)}` }; } });

  add({ id: "logreg", sid: "ml", ch: ["ml3"], title: "Logistic regression", hook: "From a score to a probability",
    make(r) { const x = r ? [r.int(1, 3), r.int(0, 3)] : [2, 1], w = r ? [r.int(-1, 1), 1] : [1, -1], b = r ? r.int(-2, 1) : 1, z = dot(w, x) + b, p = sg(z), S = [], lr = .5;
      const pl = plot("s", { x: [-5, 5], y: [-.1, 1.15], f: sg, h: 140, pts: [{ x: z, t: `σ(${n2(z)}) = ${n2(p)}`, dx: z > 1 ? -104 : 9, dy: z > 1 ? -9 : 18 }] });
      S.push({ say: "One email, two features. Weighted sum plus bias gives a raw score.", calc: `${dotStr(w, x)} + ${par(b)} = <em>${n2(z)}</em>`, rows: [[V("w", "w", w, { c: "k" }), op("·"), V("x", "x", x, { c: "q" }), op("+ " + par(b) + " ="), V("z", "z", [z], { c: "z" })]] });
      S.push({ say: "A score can be any number. The sigmoid squeezes it between 0 and 1.", calc: `1 / (1 + e<sup>${n2(-z)}</sup>) = <em>${n2(p, 3)}</em>`, rows: [[pl]] });
      S.push({ say: "The true label is 1. Loss is −ln of the probability given to the truth.", calc: `−ln ${n2(p, 3)} = <em>${n2(-Math.log(p), 3)}</em>`, rows: [[bars("b", ["spam (1)", "ok (0)"], [p, 1 - p], { max: 1, hl: 0 })]] });
      const g = x.map(v => (p - 1) * v);
      S.push({ say: "The gradient turns out beautifully simple: (p − y)·x.", calc: `(${n2(p, 3)} − 1)·[${x.join(", ")}] = <em>[${g.map(v => n2(v, 3)).join(", ")}]</em>`, rows: [[V("x", "x", x, { c: "q" }), op("→"), V("g", "gradient", g, { c: "h" })]] });
      const w2 = w.map((v, i) => v - lr * g[i]), b2 = b - lr * (p - 1), z2 = dot(w2, x) + b2;
      S.push({ say: "Update with learning rate 0.5 and score the same email again. The probability moved towards 1.", calc: `z = ${n2(z2)}, &nbsp; p = <em>${n2(sg(z2), 3)}</em>`, rows: [[V("w", "new w", w2, { c: "k" }), V("b", "new b", [b2], { c: "k" })], [bars("b", ["before", "after"], [p, sg(z2)], { max: 1, hl: 1 })]] }); return S; },
    quiz(r) { const p = r.pick([.2, .4, .5, .75, .9]), x = r.int(1, 5), y = r.int(0, 1); return { q: `Logistic model outputs p = ${p}, label y = ${y}, feature x = ${x}.<br>∂Loss/∂w = ?`, ans: (p - y) * x, how: `(p − y)·x = (${p} − ${y})·${x} = ${n2((p - y) * x)}` }; } });

  add({ id: "mlp", sid: "ml", ch: ["ml8", "dl1"], title: "Neural network forward pass", hook: "Multiply, bend, multiply",
    make(r) { const x = [[r ? r.int(1, 3) : 2], [r ? r.int(0, 3) : 1]], W1 = r ? r.mat(3, 2, -2, 2) : [[1, -1], [0, 1], [-1, 1]], b1 = r ? [0, 1, -1] : [0, 1, 0], W2 = r ? r.mat(2, 3, -1, 2) : [[1, 1, 0], [-1, 2, 1]], S = [];
      S.push({ say: "Two inputs, three hidden neurons, two outputs. The weights are just matrices.", rows: [[M("x", "x", x, { c: "q" }), M("W1", "W₁", W1, { c: "k" }), M("W2", "W₂", W2, { c: "z" })]] });
      const a = mm(S, { k: "W1", n: "W₁", m: W1, c: "k" }, { k: "x", n: "x", m: x, c: "q" }, { k: "a", n: "W₁x", c: "v" }, "Each hidden neuron owns one row of W₁.", { detail: 3 });
      const z = a.map((v, i) => [v[0] + b1[i]]), h = z.map(v => [Math.max(0, v[0])]);
      S.push({ say: "Add each neuron’s bias.", calc: z.map((v, i) => `${par(a[i][0])}+${par(b1[i])}=${n2(v[0])}`).join(" &nbsp; "), rows: [[M("a", "W₁x", a, { c: "v" }), op("+"), M("b1", "b", b1.map(v => [v]), { c: "x" }), op("="), M("z", "z", z, { c: "v" })]] });
      S.push({ say: "ReLU: negatives become 0. Without this bend, two layers collapse into one.", calc: "max(0, z)", rows: [[M("z", "z", z, { c: "v" }), op("→"), M("h", "h", h, { c: "h", hl: z.map((v, i) => v[0] < 0 ? i + ",0" : "").filter(Boolean) })]] });
      const o = mm(S, { k: "W2", n: "W₂", m: W2, c: "z" }, { k: "h", n: "h", m: h, c: "h" }, { k: "o", n: "output", c: "q" }, "Second layer: same move with the hidden values.", { detail: 2 });
      const p = softmax(o.map(v => v[0])); S.push({ say: "Softmax turns the two scores into probabilities. That was a full forward pass.", rows: [[M("o", "output", o, { c: "q" }), op("→"), bars("p", ["class A", "class B"], p, { max: 1, hl: p[0] > p[1] ? 0 : 1 })]] }); return S; },
    quiz(r) { const w = [r.int(-3, 3), r.int(-3, 3)], x = [r.int(1, 4), r.int(1, 4)], b = r.int(-2, 2), z = dot(w, x) + b; return { q: `Neuron with w = [${w.map(n2).join(", ")}], b = ${n2(b)}, ReLU.<br>Input x = [${x.join(", ")}]. Output = ?`, ans: Math.max(0, z), how: `${dotStr(w, x)} + ${par(b)} = ${n2(z)}, then max(0, ${n2(z)}) = ${Math.max(0, z)}` }; } });

  add({ id: "backprop", sid: "ml", ch: ["ml8", "dl1"], title: "Backpropagation", hook: "Who is to blame for the error?",
    make(r) { const x = r ? [r.int(1, 3), r.int(1, 2)] : [1, 2], W = r ? r.mat(2, 2, 0, 2) : [[1, 1], [-1, 1]], v = r ? [r.int(1, 2), r.int(-1, 2)] : [2, 1], S = [], z = W.map(w => dot(w, x)), h = z.map(a => Math.max(0, a)), o = dot(v, h), y = r ? o + r.pick([-2, 2, 3]) : o - 2, e = o - y;
      const top = [M("W", "W", W, { c: "k" }), M("x", "x", x.map(a => [a]), { c: "q" })];
      S.push({ say: "Forward pass first: hidden = ReLU(W·x), output = v·hidden.", calc: `h = [${h.join(", ")}], &nbsp; out = ${dotStr(v, h)} = <em>${n2(o)}</em>`, rows: [top, [M("h", "h", h.map(a => [a]), { c: "v" }), M("v", "v", [v], { c: "z" }), V("o", "out", [o], { c: "x" })]] });
      S.push({ say: "Loss is ½(out − y)². Its slope at the output is just the error.", calc: `${n2(o)} − ${par(y)} = <em>${n2(e)}</em>`, rows: [[V("o", "out", [o], { c: "x" }), op("−"), V("y", "y", [y], { c: "q" }), op("="), V("e", "δ out", [e], { c: "h" })]] });
      const gv = h.map(a => e * a); S.push({ say: "Blame for each output weight = error × the input that weight saw.", calc: `${par(e)}·[${h.join(", ")}] = <em>[${gv.map(a => n2(a)).join(", ")}]</em>`, rows: [[V("e", "δ out", [e], { c: "h" }), op("×"), V("h", "h", h, { c: "v" }), op("="), V("gv", "grad v", gv, { c: "h" })]] });
      const d = v.map((a, i) => e * a * (z[i] > 0 ? 1 : 0)); S.push({ say: "Send the error back through v. Neurons that ReLU switched off receive nothing.", calc: `${par(e)}·[${v.map(n2).join(", ")}] · on/off [${z.map(a => a > 0 ? 1 : 0).join(", ")}] = <em>[${d.map(a => n2(a)).join(", ")}]</em>`, rows: [[V("e", "δ out", [e], { c: "h" }), op("×"), V("v", "v", v, { c: "z" }), op("="), V("d", "δ hidden", d, { c: "h" })]] });
      const G = d.map(a => x.map(b => a * b)); S.push({ say: "First-layer gradient: hidden blame times input, one cell per weight.", calc: `row 1: ${par(d[0])}·[${x.join(", ")}]`, rows: [[M("d", "δ hidden", d.map(a => [a]), { c: "h" }), op("×"), V("xt", "xᵀ", x, { c: "q" }), op("="), M("G", "grad W", G, { c: "h" })]] });
      const step = q => { const A = W.map((w, i) => w.map((a, j) => a - q * G[i][j])), B = v.map((a, i) => a - q * gv[i]); return [A, B, dot(B, A.map(w => Math.max(0, dot(w, x))))]; };
      const lr = [.02, .01, .005, .001].find(q => Math.abs(step(q)[2] - y) < Math.abs(e)) || .001, [W2, v2, o2] = step(lr);
      S.push({ say: `Step both layers against their gradients (lr = ${lr}) and run forward again. The loss dropped.`, calc: `out ${n2(o)} → <em>${n2(o2)}</em> &nbsp; (target ${n2(y)})`, rows: [[M("W", "new W", W2, { c: "k" }), V("v", "new v", v2, { c: "z" })], [note(`loss ${n2(e * e / 2)} → ${n2((o2 - y) ** 2 / 2)}`, "v")]] }); return S; },
    quiz(r) { const e = r.pick([-2, -1, 2, 3]), v = r.int(1, 4), x = r.int(1, 4), on = r.int(0, 3) > 0; return { q: `Output error δ = ${n2(e)}. Hidden neuron (ReLU ${on ? "on" : "off"}) connects with v = ${v} and saw input x = ${x}.<br>Gradient of its weight w = ?`, ans: on ? e * v * x : 0, how: on ? `δ·v·1·x = ${par(e)}·${v}·${x} = ${n2(e * v * x)}` : "ReLU is off, its slope is 0, so the gradient is 0." }; } });

  add({ id: "kmeans", sid: "ml", ch: ["ml9"], title: "K-means, round by round", hook: "Assign, average, repeat",
    make(r) { const P = r ? [[1, r.int(1, 2)], [2, r.int(1, 3)], [r.int(5, 6), 4], [6, r.int(4, 5)], [3, 1]] : [[1, 1], [2, 1], [4, 3], [5, 4], [1, 2]]; let c = [P[0].slice(), P[1].slice()]; const S = [], d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2, col = ["#2f5bd3", "#e0641a"];
      const pl = as => plot("p", { x: [0, 7], y: [0, 6], h: 160, w: 220, pts: [...P.map((p, i) => ({ x: p[0], y: p[1], c: as ? col[as[i]] : "#6b7080", r: 5 })), ...c.map((p, i) => ({ x: p[0], y: p[1], c: col[i], r: 10, t: "c" + (i + 1), dx: 11, dy: 14 }))] });
      S.push({ say: "Five points. Start with two of them as centres.", rows: [[pl()], [M("c", "centres", c, { rl: ["c1", "c2"], c: "z" })]] });
      for (let t = 0; t < 3; t++) { const D = P.map(p => c.map(q => d2(p, q))), as = D.map(d => d[0] <= d[1] ? 0 : 1);
        S.push({ say: `Round ${t + 1}: squared distance from every point to both centres. Smaller one wins.`, calc: `P3 to c1: (${P[2][0]}−${n2(c[0][0])})² + (${P[2][1]}−${n2(c[0][1])})² = <em>${n2(D[2][0])}</em>`, rows: [[M("D", "distance²", D, { rl: ["P1", "P2", "P3", "P4", "P5"], cl: ["c1", "c2"], hl: as.map((a, i) => i + "," + a), c: "k" }), pl(as)]] });
        const nc = [0, 1].map(k => { const q = P.filter((_, i) => as[i] === k); return q.length ? [sum(q.map(a => a[0])) / q.length, sum(q.map(a => a[1])) / q.length] : c[k]; }), same = d2(nc[0], c[0]) + d2(nc[1], c[1]) < 1e-9, m = P.filter((_, i) => as[i] === 1); c = nc;
        if (same) { S.push({ say: "Nothing moved, so it has converged.", rows: [[pl(as)], [M("c", "centres", c, { rl: ["c1", "c2"], c: "z" })]] }); break; }
        S.push({ say: "Move each centre to the average of its points.", calc: `c2 = mean of ${m.map(q => `(${q.join(",")})`).join(" ")} = <em>(${c[1].map(v => n2(v)).join(", ")})</em>`, rows: [[pl(as)], [M("c", "new centres", c, { rl: ["c1", "c2"], c: "z" })]] }); } return S; },
    quiz(r) { const a = r.int(0, 4), b = r.int(2, 8), c = r.int(1, 9); return { q: `A 1-D cluster holds the points ${a}, ${b}, ${c}.<br>New centre = ?`, ans: (a + b + c) / 3, how: `(${a} + ${b} + ${c}) / 3 = ${n2((a + b + c) / 3)}` }; } });

  add({ id: "pca", sid: "ml", ch: ["ml10", "mt3"], title: "PCA on four points", hook: "Find the direction that spreads most",
    make(r) { const t = r ? r.int(1, 2) : 1, s = r ? r.int(1, 2) : 1, cx = 3, cy = 3, off = [[-(t + s), -(t + s)], [t + s, t + s], [-s, s], [s, -s]], P = off.map(o => [cx + o[0], cy + o[1]]), S = [];
      const pl = (c, ax) => plot("p", { x: c ? [-5, 5] : [-2, 8], y: c ? [-5, 5] : [-2, 8], w: 180, h: 170, pts: (c ? off : P).map(p => ({ x: p[0], y: p[1], c: "#1c2a52" })), seg: ax ? [[-4, -4, 4, 4, "#b3261e", 3]] : [] });
      S.push({ say: "Four points in two dimensions. Can one number per point do the job?", rows: [[M("X", "X", P, { c: "q" }), pl()]] });
      S.push({ say: `Step 1: subtract the mean of each column.`, calc: `mean = (${cx}, ${cy})`, rows: [[M("X", "X − mean", off, { c: "q" }), pl(1)]] });
      const C = mul(T(off), off).map(q => q.map(v => v / 4));
      S.push({ say: "Step 2: covariance = XᵀX / n. Diagonal is spread, off-diagonal is how they move together.", calc: `top right: (${dotStr(off.map(o => o[0]), off.map(o => o[1]))}) / 4 = <em>${n2(C[0][1])}</em>`, rows: [[M("X", "X − mean", off, { c: "q" }), op("→"), M("C", "Cov", C, { c: "k", hl: ["0,1"] })]] });
      const l1 = C[0][0] + C[0][1], l2 = C[0][0] - C[0][1];
      S.push({ say: "Step 3: eigenvectors of the covariance. For this symmetric matrix they are the two diagonals.", calc: `λ₁ = ${n2(C[0][0])} + ${n2(C[0][1])} = <em>${n2(l1)}</em>, &nbsp; λ₂ = <em>${n2(l2)}</em>`, rows: [[M("C", "Cov", C, { c: "k" }), pl(1, 1)]] });
      const pr = off.map(o => (o[0] + o[1]) / Math.SQRT2);
      S.push({ say: "Step 4: project on the first direction, [1, 1]/√2. Two numbers became one.", calc: `(${par(off[0][0])} + ${par(off[0][1])}) / 1.41 = <em>${n2(pr[0])}</em>`, rows: [[M("X", "X − mean", off, { c: "q" }), op("→"), M("z", "score", pr.map(v => [v]), { c: "v" })]] });
      S.push({ say: "How much did we keep? The share of the first eigenvalue.", calc: `${n2(l1)} / (${n2(l1)} + ${n2(l2)}) = <em>${n2(100 * l1 / (l1 + l2), 1)}%</em>`, rows: [[bars("l", ["PC1", "PC2"], [l1, l2], { name: "variance" })]] }); return S; },
    quiz(r) { const a = r.int(5, 9), b = r.int(1, 4); return { q: `Covariance eigenvalues are ${a} and ${b}.<br>Fraction of variance kept by PC1 = ?`, ans: a / (a + b), how: `${a} / (${a} + ${b}) = ${n2(a / (a + b), 3)}` }; } });

  add({ id: "knn", sid: "ml", ch: ["ml5"], title: "k-NN vote", hook: "Ask your three closest neighbours",
    make(r) { const P = [[1, 1], [2, 3], [4, 4], [5, 2], [3, 1]], y = ["A", "A", "B", "B", "A"], q = r ? [r.int(2, 4), r.int(2, 3)] : [3, 3], S = [], d = P.map(p => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2), ord = d.map((v, i) => i).sort((a, b) => d[a] - d[b] || a - b).slice(0, 3), col = { A: "#2f5bd3", B: "#e0641a" }, rl = ["P1", "P2", "P3", "P4", "P5"];
      const pl = n => plot("p", { x: [0, 6], y: [0, 5], w: 200, h: 165, pts: [...P.map((p, i) => ({ x: p[0], y: p[1], c: col[y[i]], t: y[i] })), { x: q[0], y: q[1], c: "#1a1d24", r: 7, t: "?" }], seg: ord.slice(0, n).map(i => [q[0], q[1], ...P[i], "#15803d", 2, 1]) });
      S.push({ say: "Blue A or orange B? The new point has no label.", rows: [[pl(0)]] });
      S.push({ say: "Squared distance to every point. No square root needed, the order is the same.", calc: `P1: (${q[0]}−1)² + (${q[1]}−1)² = <em>${d[0]}</em>`, rows: [[M("d", "dist²", d.map(v => [v]), { rl, c: "k" }), pl(0)]] });
      S.push({ say: "k = 3: keep the three smallest.", calc: ord.map(i => `${rl[i]} (${d[i]}, ${y[i]})`).join(" &nbsp; "), rows: [[M("d", "dist²", d.map(v => [v]), { rl, c: "k", hl: ord.map(i => i + ",0") }), pl(3)]] });
      const a = ord.filter(i => y[i] === "A").length; S.push({ say: `They vote. The answer is class ${a >= 2 ? "A" : "B"}.`, calc: `A: ${a}, &nbsp; B: ${3 - a}`, rows: [[bars("v", ["A", "B"], [a, 3 - a], { max: 3, hl: a >= 2 ? 0 : 1, name: "votes" })], [pl(3)]] }); return S; },
    quiz(r) { const p = [r.int(0, 5), r.int(0, 5)], q = [r.int(0, 5), r.int(0, 5)], d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; return { q: `Squared Euclidean distance between (${p.join(", ")}) and (${q.join(", ")}) = ?`, ans: d, how: `(${p[0]} − ${q[0]})² + (${p[1]} − ${q[1]})² = ${d}` }; } });
})();
