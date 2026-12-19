/* Ask AI: opens ChatGPT with the topic's notes and the student's doubt filled in.
   ctx = { topic, where, notes, focus?, data?, chips? }. Nothing leaves the site until "Open ChatGPT" is tapped. */
(function () {
  "use strict";
  const MAX = 4000; // longest encoded prompt put in the link; the full version always goes to the clipboard
  const CHIPS = ["Explain it in simple words", "Show a small numerical example", "Why does this work?", "How does GATE ask this?", "हिंदी में समझाओ"];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  /* lesson HTML → plain text, keeping line breaks and $maths$ */
  function text(html) { const d = new DOMParser().parseFromString(html.replace(/<(\/p|\/li|\/tr|\/h\d|\/div|br)\b[^>]*>/gi, "$&\n").replace(/<\/t[dh]>/gi, "$& | "), "text/html"); return d.body.textContent.replace(/[ \t]+/g, " ").replace(/ ?\n\s*/g, "\n").trim(); }
  function prompt(ctx, doubt, notes) {
    return `I am studying "${ctx.topic}" (${ctx.where}) for GATE DA / AI.\n\nMy doubt: ${doubt}\n${ctx.focus ? `\nI am stuck here: ${ctx.focus}\n${ctx.data ? `On screen: ${ctx.data}\n` : ""}` : ""}\nPlease be my tutor: explain step by step in simple words, use a tiny numerical example, then ask me one question to check that I understood. If my notes contain a mistake, tell me.\n\nMy notes:\n${notes}`; }
  function link(ctx, doubt) { // trim the notes until the link is short enough for every browser
    const url = n => "https://chatgpt.com/?q=" + encodeURIComponent(prompt(ctx, doubt, n)), full = ctx.notes; if (url(full).length <= MAX) return url(full);
    let lo = 0, hi = full.length; const cut = n => Array.from(full).slice(0, n).join("") + "…"; while (lo < hi) { const m = (lo + hi + 1) >> 1; url(cut(m)).length <= MAX ? lo = m : hi = m - 1; } return url(cut(lo)); }
  async function copy(s) { try { await navigator.clipboard.writeText(s); return true; } catch (e) { return false; } }
  function open(ctx) {
    const d = document.createElement("dialog"); d.className = "ask"; d.setAttribute("aria-label", "Ask AI");
    d.innerHTML = `<form method="dialog"><header><div><b>Ask AI</b><span>${esc(ctx.topic)}</span></div><button class="ax" value="x" aria-label="Close">✕</button></header></form>
      ${ctx.focus ? `<p class="afocus">${esc(ctx.focus.length > 140 ? ctx.focus.slice(0, 140) + "…" : ctx.focus)}</p>` : ""}
      <label for="askq">What is your doubt?</label><textarea id="askq" rows="3" maxlength="500" placeholder="Type it in any language"></textarea>
      <div class="achips">${(ctx.chips || CHIPS).map(c => `<button type="button">${esc(c)}</button>`).join("")}</div>
      <a class="btn accent wide" id="askgo" target="_blank" rel="noopener">Open ChatGPT</a>
      <button type="button" class="acopy">Copy doubt and full notes</button>
      <p class="anote" aria-live="polite">Your doubt and these notes go to ChatGPT only when you tap. Check important answers: AI can be wrong.</p>`;
    document.body.append(d); const q = d.querySelector("textarea"), go = d.querySelector("#askgo"), note = d.querySelector(".anote");
    const doubt = () => q.value.trim() || "Explain this topic to me from the basics.", upd = () => { go.href = link(ctx, doubt()); };
    q.oninput = upd; upd();
    d.querySelectorAll(".achips button").forEach(b => b.onclick = () => { q.value = b.textContent; upd(); });
    go.onclick = () => { copy(prompt(ctx, doubt(), ctx.notes)).then(ok => { if (ok) note.textContent = "Also copied. If the ChatGPT box opens empty, just paste."; }); };
    d.querySelector(".acopy").onclick = async () => { note.textContent = await copy(prompt(ctx, doubt(), ctx.notes)) ? "Copied. Paste it into any AI chat." : "Your browser blocked copying. Use Open ChatGPT instead."; };
    d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => d.remove(); d.showModal();
  }
  window.ASKAI = { open, text, link, prompt, MAX };
})();
