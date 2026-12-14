/* 10KSB Field Guide — app shell and hash router */
(function () {
  const { h, s, store, reveal, download, copyText, reduced } = U;
  const G = window.GUIDE;
  const M = G.modules;
  const app = document.getElementById("app");
  const byId = id => M.find(m => m.id === id);

  const isDone = id => !!store.get("done:" + id, false);
  const answered = () => M.flatMap(m => m.apply).filter(a => (store.get("apply:" + a.id, "") || "").trim()).length;
  const totalPrompts = M.flatMap(m => m.apply).length;

  /* ------------------------------ shell ------------------------------ */
  function progressRing(size = 44) {
    const done = M.filter(m => isDone(m.id)).length;
    const r = size / 2 - 4, C = 2 * Math.PI * r;
    return h("a", { href: "#/plan", class: "ring-link", title: `${done} of ${M.length} modules complete` },
      s("svg", { width: size, height: size, viewBox: `0 0 ${size} ${size}`, "aria-hidden": "true" },
        s("circle", { cx: size / 2, cy: size / 2, r, class: "ring-bg" }),
        s("circle", { cx: size / 2, cy: size / 2, r, class: "ring-fg", "stroke-dasharray": `${C * done / M.length} ${C}`, transform: `rotate(-90 ${size / 2} ${size / 2})` })),
      h("span", null, `${done}/${M.length}`));
  }
  function refreshNav() {
    const slot = document.getElementById("nav-progress");
    if (slot) { slot.innerHTML = ""; slot.append(progressRing()); }
    const route = location.hash.split("/")[1] || "";
    document.querySelectorAll(".topnav a[data-r]").forEach(a => a.classList.toggle("on", a.dataset.r === route));
  }

  /* ------------------------------ home ------------------------------ */
  function heroArt() {
    const W = 560, H = 360;
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, class: "hero-art", "aria-hidden": "true" });
    for (let i = 1; i < 6; i++) svg.appendChild(s("line", { x1: 0, x2: W, y1: i * 60, y2: i * 60, class: "hero-grid" }));
    const pts = M.map((m, i) => {
      const t = i / (M.length - 1);
      return [30 + t * (W - 60), H - 40 - (Math.pow(t, 1.6) * (H - 100)) - Math.sin(i * 1.7) * 12];
    });
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const cx = (x0 + x1) / 2; d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`; }
    svg.appendChild(s("path", { d: d + ` L${pts[pts.length - 1][0]},${H} L${pts[0][0]},${H} Z`, class: "hero-area" }));
    svg.appendChild(s("path", { d, class: "hero-line", pathLength: 1 }));
    pts.forEach((p, i) => {
      const m = M[i];
      const a = s("a", { href: "#/m/" + m.id, class: "hero-node" + (isDone(m.id) ? " done" : ""), style: `--i:${i}` });
      a.append(s("title", null, `${m.kind}: ${m.title}`), s("circle", { cx: p[0], cy: p[1], r: 9 }), s("text", { x: p[0], y: p[1] - 16, "text-anchor": "middle" }, m.num));
      svg.appendChild(a);
    });
    return svg;
  }

  function home() {
    const next = M.find(m => !isDone(m.id)) || M[0];
    const doneN = M.filter(m => isDone(m.id)).length;
    const step = (n, t, d) => h("li", null, h("b", null, n), h("div", null, h("strong", null, t), h("span", null, d)));
    return h("div", { class: "page home" },
      h("section", { class: "hero" },
        h("div", { class: "hero-copy" },
          h("h1", null, "The 10KSB curriculum, ", h("em", null, "week by week.")),
          h("p", { class: "lede" }, "The main lessons from each week of 10,000 Small Businesses, with a quiz and a tool to apply each one. Unofficial, from one scholar's class notes."),
          h("div", { class: "btn-row" },
            h("a", { class: "btn", href: "#/m/" + next.id }, doneN ? `Continue: ${next.title} →` : "Start with Orientation →"),
            h("a", { class: "btn btn-ghost", href: "#/coach" }, "Already graduated? Check in with AI"))),
        h("div", { class: "hero-visual" }, heroArt(), h("p", { class: "hero-cap" }, "Each point is a week. Click one to open it."))),

      h("section", { class: "band tight" },
        h("ol", { class: "steps rv" },
          step("1", "Read the lessons", "Each module opens with the 3–5 things to remember."),
          step("2", "Answer for your business", "Short prompts and calculators. Your answers save in this browser and build your growth plan."),
          step("3", "Take the quiz", "Three to six questions on that week's material, with the reason for each answer."),
          step("4", "Check in with AI", "Copy your plan and progress into Claude or ChatGPT and talk through what's changed."))),

      h("section", { class: "band" },
        h("ol", { class: "path" }, M.map(m => h("li", { class: "rv" },
          h("a", { href: "#/m/" + m.id, class: "path-card" + (isDone(m.id) ? " done" : ""), style: { "--c": m.color } },
            h("span", { class: "path-num" }, m.num),
            h("span", { class: "path-body" }, h("small", null, m.kind), h("b", null, m.title), h("span", null, m.subtitle)),
            h("span", { class: "path-meta" }, m.tools.length ? h("i", null, m.tools.length + (m.tools.length === 1 ? " tool" : " tools")) : null, isDone(m.id) ? h("i", { class: "chk" }, "✓ Done") : null)))))));
  }

  function toolGrid(filter) {
    const ids = filter || Object.keys(G.tools);
    return h("div", { class: "tool-cards" }, ids.map((id, i) => {
      const t = G.tools[id], m = byId(t.module);
      return h("a", { href: "#/tool/" + id, class: "tool-card rv", style: { "--c": m.color } },
        h("span", { class: "tool-glyph", "aria-hidden": "true" }, glyph(id)),
        h("b", null, t.title), h("span", null, t.blurb), h("small", null, `${m.kind} · ${m.title}`));
    }));
  }
  function glyph(id) {
    const g = s("svg", { viewBox: "0 0 40 40", width: 40, height: 40 });
    const P = {
      growth: "M20 6 L34 31 L6 31 Z", pl: "M6 8h6v26H6zM15 8h6v10h-6zM24 18h6v16h-6z", variance: "M4 20h32M10 14v12M22 10v20M30 16v8",
      cash: "M6 30 A14 14 0 0 1 34 30 M20 30 L28 16", zero: "M6 8 C14 14 22 24 34 30 M4 26h32", markup: "M6 26h28v6H6zM6 18h18v6H6zM6 10h10v6H6z",
      breakeven: "M6 32 L34 8 M6 22 L34 14", season: "M6 6h8v8H6zM16 6h8v8h-8zM26 6h8v8h-8zM6 16h8v8H6zM16 16h8v8h-8zM26 16h8v8h-8z",
      ratios: "M8 34V12h10v22M22 34V6h10v28", credit: "M20 5 L35 16 L29 34 L11 34 L5 16 Z", delegate: "M8 32h6v-6h6v-6h6v-6h6",
      journey: "M5 28 C12 8 20 36 26 18 S34 10 36 12", classify: "M6 20h28M20 8v24", process: "M6 12h10v8H6zM24 20h10v8H24zM16 16h8", valuation: "M20 6a14 14 0 1 0 14 14H20z", dashboard: "M6 10h20M6 20h28M6 30h14"
    };
    g.appendChild(s("path", { d: P[id] || "M10 10h20v20H10z" }));
    return g;
  }

  /* ------------------------------ module ------------------------------ */
  function moduleView(id) {
    const m = byId(id);
    if (!m) return notFound();
    const i = M.indexOf(m), prev = M[i - 1], next = M[i + 1];
    const toolsBlock = m.tools.length ? h("section", { class: "mod-sec" },
      h("h2", { class: "sec-title" }, m.tools.length === 1 ? "Tool" : "Tools"),
      m.tools.map(tid => toolPanel(tid, true))) : null;

    const doneBtn = h("button", { class: "btn" + (isDone(id) ? " btn-done" : ""), onclick: () => {
      const v = !isDone(id); store.set("done:" + id, v);
      doneBtn.className = "btn" + (v ? " btn-done" : ""); doneBtn.textContent = v ? "✓ Module complete" : "Mark module complete";
      if (v) confetti(doneBtn); refreshNav();
    } }, isDone(id) ? "✓ Module complete" : "Mark module complete");

    return h("div", { class: "page module", style: { "--c": m.color } },
      h("header", { class: "mod-hero" },
        h("div", { class: "mod-hero-in" },
          h("a", { href: "#/", class: "crumb" }, "← All modules"),
          h("h1", null, h("span", { class: "mod-num" }, m.num), m.title))),
      h("div", { class: "mod-body" },
        h("aside", { class: "mod-toc" },
          h("nav", { "aria-label": "On this page" },
            h("a", { href: "#lessons", onclick: jump }, "Main lessons"),
            m.sections.length ? h("a", { href: "#guide", onclick: jump }, "The detail") : null,
            m.tools.length ? h("a", { href: "#tools", onclick: jump }, "Tools") : null,
            h("a", { href: "#apply", onclick: jump }, "Apply it"), h("a", { href: "#quiz", onclick: jump }, "Quiz"), h("a", { href: "#cards", onclick: jump }, "Flashcards"))),
        h("div", { class: "mod-main" },
          h("section", { class: "lessons rv", id: "lessons" },
            h("p", { class: "big-idea" }, m.bigIdea),
            h("h2", null, "Main lessons"),
            h("ol", null, m.lessons.map(l => h("li", null, l)))),
          m.sections.length ? h("section", { class: "mod-sec", id: "guide" },
            h("h2", { class: "sec-title" }, "The detail"),
            h("div", { class: "guide-cards" }, m.sections.map(sec => h("article", { class: "guide-card rv" },
              h("h3", null, sec.h),
              h("ul", null, sec.points.map(p => h("li", null, p))))))) : null,
          toolsBlock ? h("div", { id: "tools" }, toolsBlock) : null,
          h("section", { class: "mod-sec", id: "apply" },
            h("h2", { class: "sec-title" }, "Apply it to your business"),
            h("p", { class: "muted" }, "Answers save as you type and go into your growth plan."),
            m.apply.map(a => applyBox(a))),
          h("section", { class: "mod-sec", id: "quiz" },
            h("h2", { class: "sec-title" }, "Quiz"),
            quiz(m)),
          h("section", { class: "mod-sec", id: "cards" },
            h("h2", { class: "sec-title" }, "Flashcards"),
            deck(m.terms.map(t => ({ f: t[0], b: t[1] })))),
          h("div", { class: "mod-foot" },
            doneBtn,
            h("div", { class: "pn" },
              prev ? h("a", { href: "#/m/" + prev.id, class: "pn-link" }, h("small", null, "← Previous"), prev.title) : h("span"),
              next ? h("a", { href: "#/m/" + next.id, class: "pn-link r" }, h("small", null, "Next →"), next.title) : h("a", { href: "#/plan", class: "pn-link r" }, h("small", null, "Finish →"), "Your growth plan"))))));
  }
  function jump(e) { e.preventDefault(); const t = document.getElementById(e.currentTarget.getAttribute("href").slice(1)); if (t) t.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); }

  function applyBox(a) {
    const ta = h("textarea", { rows: 4, placeholder: "Write your answer…", "aria-label": a.q });
    ta.value = store.get("apply:" + a.id, "");
    const saved = h("span", { class: "saved" });
    let t;
    ta.addEventListener("input", () => { store.set("apply:" + a.id, ta.value); saved.textContent = "Saved"; saved.classList.add("on"); clearTimeout(t); t = setTimeout(() => saved.classList.remove("on"), 1200); });
    return h("label", { class: "apply rv" }, h("span", { class: "apply-q" }, a.q, saved), ta);
  }

  function toolPanel(tid, inModule) {
    const t = G.tools[tid];
    const body = h("div", { class: "tool-body" });
    const panel = h("section", { class: "tool-panel rv", id: "tool-" + tid },
      h("header", { class: "tool-head" },
        h("div", null, h("h3", null, t.title), h("p", { class: "tool-how" }, h("b", null, "How to use it: "), t.how)),
        inModule ? h("a", { href: "#/tool/" + tid, class: "tool-pop", title: "Open full page" }, "Full page ↗") : null),
      body);
    try { TOOLS[tid](body); } catch (err) { body.append(h("p", { class: "muted" }, "This tool couldn't load.")); console.error(err); }
    return panel;
  }

  /* ------------------------------ flashcards ------------------------------ */
  function deck(cards, opts = {}) {
    let i = 0, order = cards.map((_, k) => k);
    const card = h("button", { class: "flash", type: "button", "aria-live": "polite" });
    const inner = h("div", { class: "flash-in" }), front = h("div", { class: "flash-face front" }), back = h("div", { class: "flash-face back" });
    inner.append(front, back); card.append(inner);
    const count = h("span", { class: "flash-count" });
    function show() {
      card.classList.remove("flip");
      const c = cards[order[i]];
      setTimeout(() => {
        front.innerHTML = ""; back.innerHTML = "";
        if (c.tag) front.append(h("small", null, c.tag));
        front.append(h("b", null, c.f), h("span", { class: "hint" }, "Tap to flip"));
        back.append(h("p", null, c.b));
      }, card.classList.contains("was") ? 180 : 0);
      card.classList.add("was");
      count.textContent = `${i + 1} / ${cards.length}`;
    }
    card.onclick = () => card.classList.toggle("flip");
    const prev = h("button", { class: "btn btn-ghost", onclick: () => { i = (i - 1 + cards.length) % cards.length; show(); } }, "←");
    const nxt = h("button", { class: "btn btn-ghost", onclick: () => { i = (i + 1) % cards.length; show(); } }, "→");
    const shuf = h("button", { class: "btn btn-ghost", onclick: () => { order.sort(() => Math.random() - 0.5); i = 0; show(); } }, "Shuffle");
    const wrap = h("div", { class: "deck rv", tabindex: 0 }, card, h("div", { class: "deck-ctrl" }, prev, count, nxt, shuf));
    wrap.addEventListener("keydown", e => { if (e.key === "ArrowRight") nxt.click(); if (e.key === "ArrowLeft") prev.click(); if (e.key === " " && e.target === wrap) { e.preventDefault(); card.click(); } });
    show();
    return wrap;
  }

  /* ------------------------------ quiz ------------------------------ */
  function quiz(m) {
    let qi = 0, right = 0;
    const box = h("div", { class: "quiz rv" });
    const best = store.get("quiz:" + m.id, null);
    function render() {
      box.innerHTML = "";
      if (qi >= m.quiz.length) {
        const prevBest = store.get("quiz:" + m.id, 0);
        store.set("quiz:" + m.id, Math.max(prevBest, right));
        box.append(h("div", { class: "quiz-done" },
          h("b", null, `${right} / ${m.quiz.length}`),
          h("p", null, right === m.quiz.length ? "All correct." : "Reread the main lessons above and try again."),
          h("button", { class: "btn btn-ghost", onclick: () => { qi = 0; right = 0; render(); } }, "Retake quiz")));
        if (right === m.quiz.length) confetti(box);
        return;
      }
      const q = m.quiz[qi];
      const order = q.a.map((_, k) => k).sort(() => Math.random() - 0.5);
      const bar = h("div", { class: "quiz-bar" }, h("i", { style: { width: (qi / m.quiz.length * 100) + "%" } }));
      const opts = order.map((k, pos) => h("button", { class: "opt", type: "button", onclick: () => pick(k) }, h("i", null, "ABCD"[pos]), q.a[k]));
      const fb = h("p", { class: "quiz-fb" });
      const nextB = h("button", { class: "btn", style: { visibility: "hidden" }, onclick: () => { qi++; render(); } }, qi + 1 < m.quiz.length ? "Next question →" : "See score →");
      function pick(k) {
        if (opts[0].disabled) return;
        opts.forEach((o, pos) => { o.disabled = true; if (order[pos] === q.c) o.classList.add("right"); else if (order[pos] === k) o.classList.add("wrong"); });
        const ok = k === q.c;
        if (ok) right++;
        fb.textContent = (ok ? "Correct. " : `Not quite. It's “${q.a[q.c]}.” `) + q.why;
        fb.className = "quiz-fb " + (ok ? "ok" : "no");
        nextB.style.visibility = "visible"; nextB.focus();
      }
      box.append(bar, h("p", { class: "quiz-n" }, `Question ${qi + 1} of ${m.quiz.length}` + (best != null && qi === 0 ? ` · best so far ${best}/${m.quiz.length}` : "")), h("h3", null, q.q), h("div", { class: "opts" }, opts), fb, nextB);
    }
    render();
    return box;
  }

  /* ------------------------------ tool page / tools ------------------------------ */
  function toolView(id) {
    const t = G.tools[id];
    if (!t) return notFound();
    const m = byId(t.module);
    return h("div", { class: "page toolpage", style: { "--c": m.color } },
      h("div", { class: "narrow-wide" },
        h("a", { href: "#/m/" + m.id, class: "crumb" }, `← ${m.kind}: ${m.title}`),
        toolPanel(id, false),
        h("h3", { class: "more" }, "More tools"),
        toolGrid(Object.keys(G.tools).filter(k => k !== id).slice(0, 6))));
  }
  function toolsView() {
    return h("div", { class: "page" },
      h("div", { class: "section-head page-head" }, h("h1", null, "Tools"), h("p", null, "Enter your own numbers. They save in this browser only, and you can send them to your AI from the Coach page.")),
      h("div", { class: "narrow-wide" }, toolGrid()));
  }

  /* ------------------------------ flashcards page ------------------------------ */
  function cardsView() {
    const all = M.flatMap(m => m.terms.map(t => ({ f: t[0], b: t[1], tag: m.title })));
    return h("div", { class: "page" },
      h("div", { class: "section-head page-head" }, h("h1", null, "Flashcards"), h("p", null, `${all.length} terms. Tap a card to flip it. Use ← → to move.`)),
      h("div", { class: "narrow" }, deck(all)));
  }

  /* ------------------------------ growth plan ------------------------------ */
  function planMarkdown() {
    const lines = ["# My Growth Plan", "", `_Built with the 10KSB Field Guide · ${new Date().toLocaleDateString()}_`, ""];
    M.forEach(m => {
      const ans = m.apply.map(a => [a.q, (store.get("apply:" + a.id, "") || "").trim()]).filter(x => x[1]);
      if (!ans.length) return;
      lines.push(`## ${m.kind}: ${m.title}`, "");
      ans.forEach(([q, a]) => lines.push(`**${q}**`, "", a, ""));
    });
    return lines.join("\n");
  }
  function planView() {
    const pct = Math.round(answered() / totalPrompts * 100);
    return h("div", { class: "page plan" },
      h("div", { class: "section-head page-head" }, h("h1", null, "My growth plan"),
        h("p", null, "Every answer you've written, in one place. Edit here or in the module. Stored only in this browser.")),
      h("div", { class: "narrow" },
        h("div", { class: "plan-progress" }, h("div", { class: "meter" }, h("div", { class: "meter-fill", style: { width: pct + "%" } })), h("span", null, `${answered()} of ${totalPrompts} prompts answered · ${M.filter(m => isDone(m.id)).length} of ${M.length} modules complete`)),
        h("div", { class: "btn-row no-print" },
          h("a", { class: "btn", href: "#/coach" }, "Talk it through with AI →"),
          h("button", { class: "btn btn-ghost", onclick: () => download("growth-plan.md", planMarkdown()) }, "Download"),
          h("button", { class: "btn btn-ghost", onclick: e => copyText(planMarkdown(), e.target) }, "Copy"),
          h("button", { class: "btn btn-ghost", onclick: () => window.print() }, "Print / save PDF"),
          h("button", { class: "btn btn-ghost danger", onclick: () => { if (confirm("Clear all your answers, tool inputs and progress from this browser?")) { store.keys().forEach(k => store.del(k)); render(); } } }, "Reset everything")),
        M.map(m => h("section", { class: "plan-mod", style: { "--c": m.color } },
          h("h2", null, h("a", { href: "#/m/" + m.id }, h("span", null, m.num), m.title), isDone(m.id) ? h("i", null, "✓") : null),
          m.apply.map(a => applyBox(a))))));
  }

  /* ------------------------------ AI coach ------------------------------ */
  const CHECKIN = [
    ["biz", "Your business in one line", "e.g. 12-person marketing agency in Dallas, about $2M a year", 2],
    ["when", "When you finished the program", "e.g. Spring 2024", 1],
    ["since", "What's changed since then", "Revenue, team, customers, cash, what you tried", 4],
    ["stuck", "What you most want help with now", "The decision or problem that's on your mind", 3]
  ];
  function coachPrompt() {
    const L = [
      "You are my business coach. I went through the 10,000 Small Businesses program and I want to check my progress against what it taught and against the growth plan I wrote.",
      "",
      "How to run this conversation:",
      "1. Start by asking what has changed in my business since I wrote the plan below. Ask one question at a time and wait for my answer.",
      "2. Compare what I tell you with my plan and with the curriculum lessons at the end of this message. Say plainly where I followed through and where I drifted.",
      "3. Use the program's frameworks by name when they apply (for example the three growth factors, the four numbers, the zero point, the 5 C's, the five parts of delegation, the 90-day test).",
      "4. If a section below is empty, ask me for it when it becomes relevant. Don't guess.",
      "5. End with up to three actions, each with an owner and a date, and offer to rewrite the part of my plan we discussed.",
      "Don't give legal, tax or investment advice. Tell me when I need a professional.",
      ""
    ];
    const ci = CHECKIN.map(c => [c[1], (store.get("coach:" + c[0], "") || "").trim()]).filter(x => x[1]);
    L.push("## Where I am now", "");
    if (ci.length) ci.forEach(([q, a]) => L.push(`**${q}:** ${a}`)); else L.push("(not filled in)");
    L.push("", "## My growth plan answers", "");
    let any = false;
    M.forEach(m => m.apply.forEach(a => { const v = (store.get("apply:" + a.id, "") || "").trim(); if (v) { any = true; L.push(`**${m.title}: ${a.q}**`, v, ""); } }));
    if (!any) L.push("(none written yet)", "");
    const tools = Object.keys(G.tools).map(id => [G.tools[id].title, store.get("tool:" + id, null)]).filter(x => x[1]);
    L.push("## My numbers from the tools", "");
    if (tools.length) tools.forEach(([t, v]) => L.push(`- ${t}: ${JSON.stringify(v)}`)); else L.push("(none entered)");
    L.push("", "## My progress in the guide", "");
    M.forEach(m => { const q = store.get("quiz:" + m.id, null); L.push(`- ${m.title}: ${isDone(m.id) ? "complete" : "not marked complete"}${q != null ? `, quiz ${q}/${m.quiz.length}` : ""}`); });
    L.push("", "## The curriculum: main lessons", "");
    M.forEach(m => { L.push(`### ${m.kind}: ${m.title}`, m.bigIdea); m.lessons.forEach(l => L.push("- " + l)); L.push(""); });
    return L.join("\n");
  }
  function coachView() {
    const size = h("span", { class: "muted" });
    const upd = () => { const n = Object.keys(G.tools).filter(id => store.get("tool:" + id, null)).length; size.textContent = `It includes ${answered()} of your ${totalPrompts} plan answers and your numbers from ${n} ${n === 1 ? "tool" : "tools"}.`; };
    const fields = CHECKIN.map(([k, label, ph, rows]) => {
      const ta = h("textarea", { rows, placeholder: ph, "aria-label": label });
      ta.value = store.get("coach:" + k, "");
      ta.addEventListener("input", () => store.set("coach:" + k, ta.value));
      return h("label", { class: "apply" }, h("span", { class: "apply-q" }, label), ta);
    });
    const open = (url) => e => { copyText(coachPrompt(), e.target); window.open(url, "_blank", "noopener"); };
    upd();
    return h("div", { class: "page" },
      h("div", { class: "section-head page-head" }, h("h1", null, "Check in with AI"),
        h("p", null, "Turn your plan, your numbers and the curriculum into one prompt. Paste it into the AI you already use and talk through how the business has gone since the program.")),
      h("div", { class: "narrow coach" },
        h("h2", null, h("b", null, "1"), "Say where you are now"),
        fields,
        h("h2", null, h("b", null, "2"), "Copy your prompt and open your AI"),
        h("p", null, "The prompt is copied to your clipboard. Paste it as your first message. ", size),
        h("div", { class: "btn-row" },
          h("button", { class: "btn", onclick: open("https://claude.ai/new") }, "Copy and open Claude"),
          h("button", { class: "btn btn-ghost", onclick: open("https://chatgpt.com/") }, "Copy and open ChatGPT"),
          h("button", { class: "btn btn-ghost", onclick: e => copyText(coachPrompt(), e.target) }, "Copy only"),
          h("button", { class: "btn btn-ghost", onclick: () => download("10ksb-coach.md", coachPrompt()) }, "Download as a file")),
        h("h2", null, h("b", null, "3"), "Make it a standing check-in"),
        h("ul", { class: "plain" },
          h("li", null, "In Claude, create a Project. In ChatGPT, create a custom GPT. Add the downloaded file as its knowledge, and every new chat starts with your plan."),
          h("li", null, "Come back here each month or quarter, update step 1, and download the file again."),
          h("li", null, "Want the curriculum without your answers? Give your AI ", h("a", { href: "llms.txt" }, "llms.txt"), ", a plain-text copy of every lesson.")),
        h("p", { class: "muted" }, "Nothing leaves this browser until you paste it somewhere. Read the prompt before you send it: it contains the business numbers you entered in the tools."),
        (() => { const pre = h("pre"); return h("details", { class: "preview", ontoggle: () => { pre.textContent = coachPrompt(); } }, h("summary", null, "Preview the prompt"), pre); })()));
  }

  function notFound() { return h("div", { class: "page narrow" }, h("h1", null, "Not found"), h("p", null, h("a", { href: "#/" }, "Back to the guide"))); }

  /* ------------------------------ delight ------------------------------ */
  function confetti(el) {
    if (reduced) return;
    const r = el.getBoundingClientRect();
    const colors = ["#1f4d3a", "#b0592a", "#2e5e8c", "#6b4c9a", "#e2b33c"];
    for (let k = 0; k < 28; k++) {
      const p = h("i", { class: "confetti", style: { left: r.left + r.width / 2 + "px", top: r.top + window.scrollY + "px", background: colors[k % colors.length], "--x": (Math.random() * 2 - 1) * 160 + "px", "--y": -(60 + Math.random() * 140) + "px", "--r": Math.random() * 720 + "deg" } });
      document.body.appendChild(p); setTimeout(() => p.remove(), 1100);
    }
  }

  /* ------------------------------ router ------------------------------ */
  function render() {
    const [, route = "", arg] = location.hash.split("/");
    let view, title = "10KSB Field Guide";
    if (route === "m") { view = moduleView(arg); const m = byId(arg); if (m) title = `${m.title} · 10KSB Field Guide`; }
    else if (route === "tool") { view = toolView(arg); if (G.tools[arg]) title = `${G.tools[arg].title} · 10KSB Field Guide`; }
    else if (route === "tools") { view = toolsView(); title = "Tools · 10KSB Field Guide"; }
    else if (route === "cards") { view = cardsView(); title = "Flashcards · 10KSB Field Guide"; }
    else if (route === "plan") { view = planView(); title = "My growth plan · 10KSB Field Guide"; }
    else if (route === "coach") { view = coachView(); title = "Check in with AI · 10KSB Field Guide"; }
    else view = home();
    document.title = title;
    app.innerHTML = "";
    app.appendChild(view);
    app.classList.remove("enter"); void app.offsetWidth; app.classList.add("enter");
    window.scrollTo(0, 0);
    reveal(app);
    refreshNav();
  }
  window.addEventListener("hashchange", render);
  document.addEventListener("DOMContentLoaded", render);
})();
