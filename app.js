// Scripted "ask" panel. Every answer is hand-written: edit the lists to change the content.
// ANSWERS_HOME belongs to the current home page; ANSWERS_FOLIO to the portfolio layout (body.folio), which replaces it.
const ANSWERS_HOME = [
  {
    id: "short",
    q: "Give me the 30-second version",
    keys: ["30", "short", "summary", "who", "about", "bio", "intro", "tldr"],
    html: `
      <p>Lead Product Designer with 10+ years in fintech and consumer products. At Novo I own core banking and growth journeys, set the design team's AI strategy, and designed the in-app AI assistant.</p>
      <div class="a-stats">
        <div><b>1 UI kit</b><span>keeping the web app, Claude Code and Figma tokens connected</span></div>
        <div><b>+242%</b><span>lift on unique users after referrals dashboard redesign</span></div>
        <div><b>4+</b><span>design systems for Google</span></div>
      </div>
      <p>Start with the <a href="#ai-assistant">AI Assistant</a> or the <a href="#onboarding">first time experience</a>.</p>`,
  },
  {
    id: "ai",
    q: "What did you ship with AI?",
    keys: ["ai", "llm", "agent", "assistant", "chat", "claude", "conversational", "model", "prompt"],
    html: `
      <p>Three things, from product to tooling:</p>
      <ul class="a-list">
        <li><a href="#ai-assistant">AI Assistant</a>: a fintech assistant designed end to end and prototyped in code, with error, retry and trust states designed for non-deterministic answers.</li>
        <li><a href="#componetizer">Design System Componetizer</a>: a tool on a custom Claude skill that creates screens in VS Code, Claude artifacts and Figma from one connected design system.</li>
        <li>The team's AI workflow: Figma MCP and Code Connect linking the design system to the codebase, with a review step for accuracy and compliance.</li>
      </ul>`,
  },
  {
    id: "impact",
    q: "Show me the impact",
    keys: ["impact", "result", "metric", "number", "kpi", "outcome", "data", "growth"],
    html: `
      <table class="a-table">
        <thead><tr><th>Project</th><th>What changed</th><th>Result</th></tr></thead>
        <tbody>
          <tr><td><a href="#onboarding">First time experience</a></td><td>Activation rate, first month</td><td>+50%</td></tr>
          <tr><td>Referrals dashboard</td><td>Lift on unique users after redesign</td><td>+242%</td></tr>
          <tr><td>AI-assisted design system</td><td>Web app, Claude Code and Figma tokens on one UI kit</td><td>Always in sync</td></tr>
          <tr><td>AI workflow</td><td>Design cycle time</td><td>1 mo → 1 wk</td></tr>
          <tr><td>Google at Huge</td><td>Components migrated to Figma</td><td>200+</td></tr>
        </tbody>
      </table>`,
  },
  {
    id: "eng",
    q: "How do you work with engineers?",
    keys: ["engineer", "dev", "code", "react", "prototype", "process", "work", "handoff", "collaborat", "team"],
    html: `
      <p>I close the gap between the mockup and the build:</p>
      <ul class="a-list">
        <li>I prototype in the product's own codebases (React web, Android Compose) with Claude Code, so we review real behavior instead of pictures.</li>
        <li>The design system lives in Figma and in code as React components and tokens, connected through Figma MCP and Code Connect.</li>
        <li>I decide what to build with evidence: painted-door tests, unmoderated prototype studies and funnel analytics.</li>
      </ul>
      <p>This site follows the same approach. It was designed and built in code.</p>`,
  },
  {
    id: "clients",
    q: "Who have you worked with?",
    keys: ["client", "compan", "google", "logitech", "huge", "novo", "accuweather", "bizagi", "experience", "career", "job"],
    html: `
      <ul class="a-list">
        <li><b>Novo</b> (2023 to now): business banking. Onboarding, payments, lending, payroll and the AI assistant.</li>
        <li><b>Logitech G</b> (2023): 0 to 1 audio mixing platform, now a live product.</li>
        <li><b>Huge</b> (2019 to 2023): Google (Wear OS, Google TV, Chrome, Built-in Auto) and AccuWeather.</li>
        <li><b>Bizagi</b> (2015 to 2019): product and marketing design plus front-end build.</li>
      </ul>
      <p>The full timeline is under <a href="#experience">Experience</a>.</p>`,
  },
  {
    id: "quotes",
    q: "What do colleagues say?",
    keys: ["say", "recommend", "reference", "colleague", "feedback", "testimonial", "people"],
    html: `
      <p class="a-quote">"He's leveled up our design process and language, and I've been inspired by his creativity and eye for detail."</p>
      <small>John Chang · Senior Product Designer @ Netflix</small>
      <p class="a-quote">"Not only reliable, but also delivers at premium quality every time."</p>
      <small>Amar Mehta · Sr UX Program Manager @ Google</small>
      <p class="a-quote">"He is a 'triple threat' with the top design skills to deliver high quality work across a broad range of requirements, a true passion for what he does, and the communication skills to pragmatically manage projects effectively…"</p>
      <small>Tim Burton · VP of Marketing @ Bizagi</small>`,
  },
];

const ANSWERS_FOLIO = [
  {
    id: "short",
    q: "Give me the 30-second version",
    keys: ["30", "short", "summary", "who", "about", "bio", "intro", "tldr"],
    html: `
      <p>I'm a Lead Product Designer at Novo, with 10+ years in product design across fintech, SaaS, agencies and consumer tech. I work in three areas: AI product design, design systems and fintech.</p>
      <div class="a-stats">
        <div><b>+50%</b><span>activation rate in the first month at Novo</span></div>
        <div><b>1 mo → 1 wk</b><span>design cycle with the Design System Componetizer</span></div>
        <div><b>200+</b><span>components migrated to Figma for Google</span></div>
      </div>
      <p>Start with the <a href="#componetizer">Design System Componetizer</a> or the <a href="#onboarding">first-time experience</a>.</p>`,
  },
  {
    id: "ai",
    q: "What have you built with AI?",
    keys: ["ai", "llm", "agent", "assistant", "chat", "claude", "conversational", "model", "prompt", "componetizer"],
    html: `
      <ul class="a-list">
        <li><a href="#componetizer">Design System Componetizer</a>: a Figma plugin I built that works with a Claude skill. It screenshots any screen from the production web app and turns it into a Figma frame with the design system fully applied, without changing how it looks.</li>
        <li><a href="#ai-assistant">Novo AI assistant</a>: the in-app assistant for self-service support and servicing, designed end to end on one UI kit that connects the web app, Android, Claude Code and Figma tokens.</li>
        <li>The design team's AI strategy at Novo. Design cycles went from a month to a week.</li>
      </ul>`,
  },
  {
    id: "impact",
    q: "Show me the results",
    keys: ["impact", "result", "metric", "number", "kpi", "outcome", "data", "growth", "activation"],
    html: `
      <table class="a-table">
        <thead><tr><th>Work</th><th>What changed</th><th>Result</th></tr></thead>
        <tbody>
          <tr><td><a href="#onboarding">First-time experience</a></td><td>Activation rate, first month</td><td>+50%</td></tr>
          <tr><td><a href="#onboarding">Launchpad rollout test</a></td><td>$1,000 funding rate, against control</td><td>+58%</td></tr>
          <tr><td><a href="#componetizer">Design System Componetizer</a></td><td>Design cycle</td><td>1 mo → 1 wk</td></tr>
          <tr><td><a href="#sumux">Google sumUX</a></td><td>Components migrated to Figma</td><td>200+</td></tr>
          <tr><td><a href="#sumux">Google sumUX</a></td><td>Design systems migrated</td><td>4+</td></tr>
        </tbody>
      </table>`,
  },
  {
    id: "eng",
    q: "How do you work with engineers?",
    keys: ["engineer", "dev", "code", "react", "prototype", "process", "work", "handoff", "collaborat"],
    html: `
      <p>I close the gap between the mockup and the build:</p>
      <ul class="a-list">
        <li>I prototype in the product's own codebases (React web, Android Compose) with Claude Code, so we review real behavior instead of pictures.</li>
        <li>The design system lives in Figma and in code as React components and tokens, connected through Figma MCP and Code Connect.</li>
        <li>I decide what to build with evidence: painted-door tests, unmoderated prototype studies and funnel analytics.</li>
      </ul>
      <p>This site follows the same approach. It was designed and built in code.</p>`,
  },
  {
    id: "clients",
    q: "Who have you worked with?",
    keys: ["client", "compan", "google", "logitech", "huge", "novo", "accuweather", "bizagi", "experience", "career", "job", "fintech", "bank"],
    html: `
      <ul class="a-list">
        <li><b>Novo</b> (2023 to now): US business banking. Senior Product Designer, then Lead since 2025. The first-time experience, lending flows, Payroll and Taxes, and the AI assistant's UI kit.</li>
        <li><b>Logitech G</b>, via BairesDev (2023): 0 to 1 audio mixing platform, now a live product.</li>
        <li><b>Huge</b> (2019 to 2023): Google (the sumUX design systems, With Google Built-in, Wear OS, Google TV, Chrome) and AccuWeather.</li>
        <li><b>Bizagi</b> (2015 to 2019): web, editorial and email design plus front-end build.</li>
      </ul>
      <p>The full list is under <a href="#experience">Experience</a>.</p>`,
  },
  {
    id: "where",
    q: "Where are you based?",
    keys: ["based", "where", "location", "remote", "timezone", "time zone", "bogot", "colombia", "language", "english", "spanish", "relocat"],
    html: `
      <p>Bogotá, Colombia. I work remotely with a New York based company. Spanish is my native language and I work in English.</p>`,
  },
  {
    id: "lead",
    q: "Do you lead people?",
    keys: ["lead", "manage", "mentor", "leadership", "team", "strategy", "senior", "staff"],
    html: `
      <ul class="a-list">
        <li>At Novo I set the design team's AI strategy.</li>
        <li>My research there (a painted-door test, an unmoderated prototype study and a funnel analytics review across eight core app pages) influenced what the team prioritised.</li>
        <li>At Huge I managed 3 designers and facilitated workshops.</li>
      </ul>`,
  },
  {
    id: "quotes",
    q: "What do colleagues say?",
    keys: ["say", "recommend", "reference", "colleague", "feedback", "testimonial", "people"],
    html: `
      <p class="a-quote">"He's leveled up our design process and language, and I've been inspired by his creativity and eye for detail."</p>
      <small>John Chang · Senior Product Designer @ Netflix</small>
      <p class="a-quote">"Not only reliable, but also delivers at premium quality every time."</p>
      <small>Amar Mehta · Sr UX Program Manager @ Google</small>
      <p class="a-quote">"He is a 'triple threat' with the top design skills to deliver high quality work across a broad range of requirements, a true passion for what he does, and the communication skills to pragmatically manage projects effectively…"</p>
      <small>Tim Burton · VP of Marketing @ Bizagi</small>`,
  },
];
const ANSWERS = document.body.classList.contains("folio") ? ANSWERS_FOLIO : ANSWERS_HOME;

const FALLBACK = `
  <p>I don't have a written answer for that one. This box is scripted, so I'd rather say so than guess.</p>
  <p>Try a suggestion below, or <a href="#contact">ask me directly</a>.</p>`;

const thread = document.getElementById("thread");
const chips = document.getElementById("chips");
const form = document.getElementById("composer");
const input = document.getElementById("q");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const asked = new Set();

const MAX_CHIPS = 4;
const resetBtn = document.createElement("button");
resetBtn.type = "button";
resetBtn.className = "chat-reset";
resetBtn.textContent = "Start over";
const tools = document.createElement("div");
tools.className = "chat-tools";
tools.hidden = true;
tools.appendChild(resetBtn);
thread.after(tools);
resetBtn.addEventListener("click", () => {
  thread.innerHTML = "";
  asked.clear();
  tools.hidden = true;
  renderChips();
  input.focus();
});

function renderChips() {
  chips.innerHTML = "";
  ANSWERS.filter((a) => !asked.has(a.id)).slice(0, MAX_CHIPS).forEach((a) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = a.q;
    b.addEventListener("click", () => ask(a.q, a));
    chips.appendChild(b);
  });
}

function match(text) {
  const t = text.toLowerCase();
  let best = null;
  let score = 0;
  for (const a of ANSWERS) {
    const s = a.keys.filter((k) => new RegExp(`\\b${k}`).test(t)).length;
    if (s > score) { best = a; score = s; }
  }
  return best;
}

function bubble(cls, html, isText) {
  const el = document.createElement("div");
  el.className = `msg ${cls}`;
  if (isText) el.textContent = html; else el.innerHTML = html;
  thread.appendChild(el);
  return el;
}

function ask(text, answer) {
  bubble("user", text, true);
  tools.hidden = false;
  const a = answer || match(text);
  if (a) asked.add(a.id);
  const bot = bubble("bot", `<span class="typing" aria-label="Writing"><i></i><i></i><i></i></span>`);
  setTimeout(() => {
    bot.innerHTML = a ? a.html : FALLBACK;
    renderChips();
    bot.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
  }, reduced ? 0 : 550);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  ask(text);
});

renderChips();

// Looping videos (converted from the original GIFs): play only while visible, never with reduced motion.
const loops = document.querySelectorAll("video.loop");
if (reduced) {
  loops.forEach((v) => { v.removeAttribute("autoplay"); v.pause(); });
}

if (!reduced && "IntersectionObserver" in window) {
  const vo = new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) { v.play().catch(() => {}); } else { v.pause(); }
    });
  }, { rootMargin: "120px 0px" });
  loops.forEach((v) => vo.observe(v));
}

// Scroll cues take the page to a place, smoothly unless motion is reduced.
const go = (y) => window.scrollTo({ top: Math.max(0, Math.round(y)), behavior: reduced ? "auto" : "smooth" });
// The hero's way out (the flow class, set in index.html unless motion is reduced): the hero's own pinned stretch is
// 1.15 screens, followed by the transition into the introduction, which takes over where the hero lets go.
const flow = document.documentElement.classList.contains("flow");
// If the hero's 3D never arrives (the library blocked or very slow), take its loader away after a while.
{ const hero = document.querySelector(".hero.grow"); if (hero) setTimeout(() => { if (!hero.classList.contains("live")) hero.classList.add("no3d"); }, 25000); }
// Hero: from the first screen to the roles, and from there on to the introduction.
{
  const cue = document.querySelector(".hero-cue"), wrap = document.querySelector(".hero-wrap"), about = document.querySelector("#about");
  if (cue && wrap && about) cue.addEventListener("click", () => {
    const r = wrap.getBoundingClientRect(), pin = flow ? window.innerHeight * 1.15 : r.height - window.innerHeight;
    if (pin > 40 && -r.top / pin < 0.45) go(window.scrollY + r.top + pin * 0.6);
    else go(window.scrollY + (flow ? r.bottom - window.innerHeight : about.getBoundingClientRect().top));   // with the flow, to where the introduction has taken over
  });
}
if (flow) {
  const wrapEl = document.querySelector(".hero-wrap");
  document.querySelectorAll('a[href="#about"]').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); go(window.scrollY + wrapEl.getBoundingClientRect().bottom - window.innerHeight); }));
}
// Say hi: the header pill opens a short form that emails Mayck. The form is posted to Web3Forms in the background
// (it relays the message to his inbox), so the visitor stays on the page. Without a dialog or fetch, the pill stays
// a plain link to LinkedIn.
{
  const dlg = document.querySelector(".hi-dialog"), pill = document.querySelector(".top .pill.hi");
  if (dlg && pill && typeof dlg.showModal === "function" && window.fetch) {
    const form = dlg.querySelector("#hi-form"), status = dlg.querySelector(".hi-status"), done = dlg.querySelector(".hi-done"), send = dlg.querySelector(".hi-send");
    pill.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;              // a new-tab click still goes to LinkedIn
      e.preventDefault(); done.hidden = true; form.hidden = false; status.textContent = ""; dlg.showModal(); form.elements.name.focus();
    });
    dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-hi-close]")) dlg.close(); });   // the backdrop or a close button
    const sent = () => { form.reset(); form.hidden = true; done.hidden = false; done.querySelector("button").focus(); };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.elements.botcheck.checked) { sent(); return; }                     // a bot ticked the trap: look sent, send nothing
      send.disabled = true; send.textContent = "Sending…"; status.textContent = "";
      try {
        const r = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });   // a plain form post, answered as JSON
        const j = await r.json();
        if (!j.success) throw new Error(j.message || "not sent");
        sent();
      } catch (err) {
        status.textContent = "That didn't go through. Please try again in a moment, or message me on LinkedIn.";
      } finally { send.disabled = false; send.textContent = "Send message"; }
    });
  }
}
// Header: hairline once scrolled, and mark the nav link for the section in view.
const header = document.querySelector(".top");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
const navLinks = [...document.querySelectorAll('.top nav a[href^="#"]:not(.pill)')];
{
  // The current link is the last section whose top has passed a line 40% down the screen,
  // so it follows the page's order and never skips a short section.
  const targets = navLinks.map((a) => ({ a, el: document.querySelector(a.getAttribute("href")) })).filter((t) => t.el);
  let queued = 0;
  const mark = () => {
    queued = 0;
    const line = window.innerHeight * 0.4;
    let now = null;
    // In the flow the introduction starts under the pinned hero, so it counts from where the hero lets go.
    const top = (el) => flow && el.id === "about" ? document.querySelector(".hero-wrap").getBoundingClientRect().bottom - window.innerHeight : el.getBoundingClientRect().top;
    targets.forEach((t) => { if (top(t.el) <= line) now = t; });
    targets.forEach((t) => { if (t === now) t.a.setAttribute("aria-current", "true"); else t.a.removeAttribute("aria-current"); });
  };
  window.addEventListener("scroll", () => { if (!queued) queued = requestAnimationFrame(mark); }, { passive: true });
  window.addEventListener("resize", mark);
  mark();
}

// Scroll reading: the closing line and the recommendations light up word by word as they scroll in.
if (!reduced) {
  const lines = [...document.querySelectorAll(".foot .big, .quotes blockquote")].map((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = "";
    el.classList.add("read");
    const spans = words.map((w, i) => {
      const sp = document.createElement("span");
      sp.textContent = w;
      el.append(sp, i < words.length - 1 ? " " : "");
      return sp;
    });
    return { el, spans };
  });
  let tick = 0;
  const read = () => {
    tick = 0;
    const vh = window.innerHeight;
    for (const { el, spans } of lines) {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (vh * 0.36)));
      const lit = Math.round(p * spans.length);
      spans.forEach((sp, i) => sp.classList.toggle("on", i < lit));
    }
  };
  window.addEventListener("scroll", () => { if (!tick) tick = requestAnimationFrame(read); }, { passive: true });
  window.addEventListener("resize", read);
  // Late-loading media moves the lines without a scroll event, so re-read when the page height changes.
  if ("ResizeObserver" in window) new ResizeObserver(() => { if (!tick) tick = requestAnimationFrame(read); }).observe(document.body);
  read();
}

// Teams: the full-colour logos are only needed on hover, so they are fetched when the row comes near the screen and
// only where a pointer can hover. Phones never download them.
{
  const row = document.querySelector(".logo-slider"), waiting = row ? [...row.querySelectorAll("img.color[data-src]")] : [];
  if (waiting.length && matchMedia("(hover: hover)").matches && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((en) => {
      if (!en.some((x) => x.isIntersecting)) return;
      io.disconnect();
      Promise.all(waiting.map((im) => { im.src = im.dataset.src; im.removeAttribute("data-src"); return im.decode().catch(() => {}); })).then(() => row.classList.add("colors"));
    }, { rootMargin: "100% 0px" });
    io.observe(row);
  }
}

// Project cards stack as you scroll, on every screen size. A card taller than the screen first scrolls to its
// own bottom and only then holds while the next one slides over it, so each card needs to know its height.
const stack = document.querySelector(".stack");
if (stack && "ResizeObserver" in window) {
  const cards = [...stack.children];
  // The preview: the pile leaves as a pile. A stuck card lets go when the end of the stack reaches its own bottom, so
  // cards of different heights, held at different steps, would let go at different moments and the last card would
  // ride up over the others' top edges. Each card is given the room below it (a margin, taken back from the card
  // after it, so nothing moves in the page) that makes them all let go at the same moment, still in their steps.
  const folioStack = document.body.classList.contains("folio");
  let piling = 0;
  const pile = () => {
    piling = 0;
    const end = cards.map((c) => (parseFloat(getComputedStyle(c).top) || 0) + c.offsetHeight), last = Math.max(...end);
    cards.forEach((c, k) => {
      const room = Math.round(last - end[k]);
      c.style.marginBottom = `${room}px`;
      if (cards[k + 1]) cards[k + 1].style.marginTop = `${-room}px`; else stack.style.marginBottom = `${-room}px`;
    });
  };
  const ro = new ResizeObserver((entries) => {
    entries.forEach((en) => en.target.style.setProperty("--h", `${Math.round(en.target.offsetHeight)}px`));
    if (folioStack && !piling) piling = requestAnimationFrame(pile);
  });
  cards.forEach((c) => ro.observe(c));
  if (folioStack) window.addEventListener("resize", () => { if (!piling) piling = requestAnimationFrame(pile); });
  stack.classList.add("stacks");
}

// Recommendations: side by side on desktop. On phones the row moves sideways with the page's own scroll: it
// holds in the middle of the screen while scrolling slides it from the first card to the last, then the page carries on.
const quotes = document.querySelector(".quotes"), qrow = document.querySelector(".quotes-row"), qpin = document.querySelector(".quotes-pin");
// Desktop: the third card shows only its edge. The arrows slide the row to its end and back; a swipe does the same.
if (quotes && qrow) {
  const prev = quotes.querySelector(".quotes-prev"), next = quotes.querySelector(".quotes-next");
  if (prev && next) {
    const state = () => {
      const max = qrow.scrollWidth - qrow.clientWidth, at = qrow.scrollLeft;
      prev.hidden = max < 8 || at < 8;
      next.hidden = max < 8 || at > max - 8;
      quotes.classList.toggle("at-start", max >= 8 && at < 8);
      quotes.classList.toggle("at-end", max >= 8 && at > max - 8);
    };
    const to = (left) => qrow.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
    next.addEventListener("click", () => to(qrow.scrollWidth));
    prev.addEventListener("click", () => to(0));
    qrow.addEventListener("scroll", state, { passive: true });
    window.addEventListener("resize", state);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(state);
    state();
  }
}
if (quotes && qrow && qpin && !reduced) {
  const phone = matchMedia("(max-width: 820px)");
  const m = { top: 0, pad: 0, dist: 0, over: 0 };
  const cards = qrow.querySelectorAll("figure").length, dotsBox = quotes.querySelector(".quotes-dots");
  const dots = dotsBox ? Array.from({ length: cards }, () => dotsBox.appendChild(document.createElement("i"))) : [];
  let queued = 0;
  const slide = () => {
    queued = 0;
    if (!phone.matches) return;
    const p = m.dist ? Math.min(1, Math.max(0, (m.top - (quotes.getBoundingClientRect().top + m.pad)) / m.dist)) : 0;
    qrow.scrollLeft = p * m.over;
    const at = Math.round(p * (cards - 1));
    dots.forEach((d, i) => d.classList.toggle("on", i === at));
  };
  const measure = () => {
    if (!phone.matches) return;
    m.over = Math.max(0, qrow.scrollWidth - qrow.clientWidth);       // how far the row has to travel
    m.dist = Math.round(m.over * 1.3);                                // a little more scrolling than travel, so it is unhurried
    m.pad = parseFloat(getComputedStyle(quotes).paddingTop) || 0;
    m.top = Math.max(96, Math.round((window.innerHeight - qpin.offsetHeight) / 2));
    qpin.style.top = `${m.top}px`;
    quotes.style.height = `${Math.round(m.pad + qpin.offsetHeight + m.dist)}px`;
    slide();
  };
  const sync = () => {
    quotes.classList.toggle("scrolls", phone.matches);
    qrow.removeAttribute("tabindex");
    if (phone.matches) measure();
    else { quotes.style.height = ""; qpin.style.top = ""; qrow.scrollLeft = 0; }
  };
  sync();
  phone.addEventListener("change", sync);
  window.addEventListener("scroll", () => { if (!queued) queued = requestAnimationFrame(slide); }, { passive: true });
  window.addEventListener("resize", measure);
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(qpin);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
}

// Sliders can be dragged. The art wheel has its own drag (below); these are the other two.
// A click that ends a drag is not a click: it is swallowed before anything else hears it.
let dragEnded = false;
const endDrag = () => { dragEnded = true; setTimeout(() => { dragEnded = false; }, 0); };
document.addEventListener("click", (e) => { if (dragEnded) { dragEnded = false; e.preventDefault(); e.stopPropagation(); } }, true);

// Recommendations, with a mouse: drag the row, and on letting go it settles at the end it was pulled towards.
// A finger already scrolls it natively, and on phones the row moves with the page instead.
if (quotes && qrow) {
  let d = null, settle = 0;
  qrow.addEventListener("dragstart", (e) => e.preventDefault());
  qrow.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button || quotes.classList.contains("scrolls") || qrow.scrollWidth - qrow.clientWidth < 8) return;
    d = { id: e.pointerId, x: e.clientX, left: qrow.scrollLeft, on: false };
  });
  qrow.addEventListener("pointermove", (e) => {
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x;
    if (!d.on) {
      if (Math.abs(dx) < 6) return;
      d.on = true; clearTimeout(settle);
      qrow.setPointerCapture(d.id); quotes.classList.add("dragging");
      const sel = window.getSelection && window.getSelection(); if (sel) sel.removeAllRanges();
    }
    qrow.scrollLeft = d.left - dx;
  });
  const drop = (e) => {
    if (!d || e.pointerId !== d.id) return;
    const was = d; d = null;
    if (!was.on) return;
    if (e.type === "pointerup") endDrag();
    const max = qrow.scrollWidth - qrow.clientWidth, dx = e.clientX - was.x;
    const end = Math.abs(dx) > 40 ? (dx < 0 ? max : 0) : (was.left > max / 2 ? max : 0);
    qrow.scrollTo({ left: end, behavior: reduced ? "auto" : "smooth" });
    settle = setTimeout(() => quotes.classList.remove("dragging"), 700);   // the snap comes back once the row has arrived
  };
  qrow.addEventListener("pointerup", drop);
  qrow.addEventListener("pointercancel", drop);
}

// Logos: drag the row either way, with a mouse or a finger. The row is a running animation, so a drag moves the
// animation's clock; a flick carries on for a moment. With reduced motion the row is a plain scroller and the drag scrolls it.
{
  const slider = document.querySelector(".logo-slider"), tracks = slider ? [...slider.querySelectorAll(".logo-track")] : [];
  if (slider && tracks.length) {
    let d = null, coast = 0;
    const clocks = () => tracks.map((t) => (t.getAnimations ? t.getAnimations()[0] : null)).filter(Boolean);
    const shift = (px) => {   // move the row by this many pixels, to the right when positive
      const A = clocks(), w = tracks[0].offsetWidth;
      if (A.length && w) A.forEach((an) => { const dur = an.effect.getComputedTiming().duration; an.currentTime = (((an.currentTime || 0) - (px / w) * dur) % dur + dur) % dur; });
      else slider.scrollLeft -= px;
      slider.dispatchEvent(new Event("slide"));
    };
    slider.addEventListener("dragstart", (e) => e.preventDefault());
    slider.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      cancelAnimationFrame(coast);
      d = { id: e.pointerId, x: e.clientX, lastX: e.clientX, lastT: performance.now(), v: 0, on: false };
    });
    slider.addEventListener("pointermove", (e) => {
      if (!d || e.pointerId !== d.id) return;
      if (!d.on) {
        if (Math.abs(e.clientX - d.x) < 6) return;
        d.on = true; d.lastX = e.clientX; d.lastT = performance.now();
        slider.setPointerCapture(d.id); slider.classList.add("dragging");
        return;
      }
      const now = performance.now(), step = e.clientX - d.lastX;
      d.v = step / Math.max(8, now - d.lastT) * 1000; d.lastX = e.clientX; d.lastT = now;
      shift(step);
    });
    const drop = (e) => {
      if (!d || e.pointerId !== d.id) return;
      const was = d; d = null;
      if (!was.on) return;
      if (e.type === "pointerup") endDrag();
      let v = reduced || performance.now() - was.lastT > 120 ? 0 : Math.max(-2400, Math.min(2400, was.v)), last = performance.now();
      const glide = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        shift(v * dt); v *= Math.exp(-dt * 4.5);
        if (Math.abs(v) > 24) coast = requestAnimationFrame(glide); else slider.classList.remove("dragging");
      };
      if (Math.abs(v) > 24) coast = requestAnimationFrame(glide); else slider.classList.remove("dragging");
    };
    slider.addEventListener("pointerup", drop);
    slider.addEventListener("pointercancel", drop);
  }
}

// Project media leans toward the cursor.
if (!reduced && matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".stack .case-media").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 12, rx = -((e.clientY - r.top) / r.height - 0.5) * 10;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.02)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

// Blueprint of the M: a real path whose points can be dragged. The markup is the fallback; with scripts
// on, the outline is read into a model, and the anchors and handles are rebuilt from it so they stay in step.
const scene = document.querySelector(".scene");
const blueprint = (() => {
  const svg = scene && scene.querySelector(".blueprint"), card = scene && scene.querySelector(".scene-card");
  const line = svg && svg.querySelector(".bp-line"), fill = svg && svg.querySelector(".bp-fill");
  if (!line || !fill) return null;
  const NS = "http://www.w3.org/2000/svg";
  const make = (tag, parent, cls) => { const el = document.createElementNS(NS, tag); if (cls) el.setAttribute("class", cls); return parent.appendChild(el); };

  // The outline uses M, L and C in absolute coordinates and closes with Z.
  const anchors = [], controls = [], segs = [];
  let prev = null;
  for (const m of line.getAttribute("d").matchAll(/([MLC])([^MLCZ]*)/g)) {
    const n = m[2].trim().split(/[\s,]+/).map(Number), end = { x: n[n.length - 2], y: n[n.length - 1] };
    anchors.push(end);
    if (m[1] === "C") {
      const c1 = { x: n[0], y: n[1], of: prev }, c2 = { x: n[2], y: n[3], of: end };   // each handle belongs to an anchor
      controls.push(c1, c2);
      segs.push({ start: prev, end, c1, c2 });
    } else segs.push({ end, move: m[1] === "M" });
    prev = end;
  }
  const points = [...anchors, ...controls];

  // Visible points sit behind the text; an empty twin of the drawing sits above it and only carries the grab areas.
  const hits = svg.cloneNode(false);
  hits.classList.add("bp-hits");
  card.insertBefore(hits, card.querySelector(".scene-foot"));
  const gH = svg.querySelector(".bp-handles"), gA = svg.querySelector(".bp-anchors");
  gH.textContent = ""; gA.textContent = "";
  controls.forEach((c) => { c.stem = make("path", gH); c.el = make("circle", gH); c.el.setAttribute("r", 0.9); });
  anchors.forEach((a) => { a.el = make("rect", gA, "bp-a"); a.el.setAttribute("width", 2); a.el.setAttribute("height", 2); });
  points.forEach((p) => { p.hit = make("circle", hits); p.hit.setAttribute("r", 1); });

  const f = (v) => +v.toFixed(2);
  const render = () => {
    let d = "";
    segs.forEach((s) => { d += s.c1 ? `C${f(s.c1.x)} ${f(s.c1.y)} ${f(s.c2.x)} ${f(s.c2.y)} ${f(s.end.x)} ${f(s.end.y)}` : `${s.move ? "M" : "L"}${f(s.end.x)} ${f(s.end.y)}`; });
    line.setAttribute("d", d + "Z"); fill.setAttribute("d", d + "Z");
    controls.forEach((c) => { c.stem.setAttribute("d", `M${f(c.of.x)} ${f(c.of.y)}L${f(c.x)} ${f(c.y)}`); c.el.setAttribute("cx", f(c.x)); c.el.setAttribute("cy", f(c.y)); });
    anchors.forEach((a) => { a.el.setAttribute("x", f(a.x - 1)); a.el.setAttribute("y", f(a.y - 1)); });
    points.forEach((p) => { p.hit.setAttribute("cx", f(p.x)); p.hit.setAttribute("cy", f(p.y)); });
  };

  // Dragging: an anchor carries its handles with it; a handle moves alone and bends its curve.
  const toSvg = (e) => { const m = hits.getScreenCTM().inverse(); return { x: m.a * e.clientX + m.c * e.clientY + m.e, y: m.b * e.clientX + m.d * e.clientY + m.f }; };
  const look = (p, cls, on) => [p.el, p.stem].forEach((el) => el && el.classList.toggle(cls, on));
  let drag = null;
  points.forEach((p) => {
    p.hit.addEventListener("pointerenter", () => look(p, "hot", true));
    p.hit.addEventListener("pointerleave", () => look(p, "hot", false));
    p.hit.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      e.preventDefault();
      const at = toSvg(e);
      drag = { p, dx: p.x - at.x, dy: p.y - at.y };
      p.hit.setPointerCapture(e.pointerId);
      look(p, "grab", true);
      scene.classList.add("bp-dragging");
    });
    p.hit.addEventListener("pointermove", (e) => {
      if (!drag || drag.p !== p) return;
      const at = toSvg(e), mx = at.x + drag.dx - p.x, my = at.y + drag.dy - p.y;
      p.x += mx; p.y += my;
      if (!("of" in p)) controls.forEach((c) => { if (c.of === p) { c.x += mx; c.y += my; } });
      render();
    });
    const drop = () => { if (drag && drag.p === p) { drag = null; look(p, "grab", false); scene.classList.remove("bp-dragging"); } };
    p.hit.addEventListener("pointerup", drop);
    p.hit.addEventListener("pointercancel", drop);
  });

  // Points keep their size on screen whatever the zoom: upp is drawing units per pixel.
  const GRAB = matchMedia("(pointer: coarse)").matches ? 12 : 14;
  const scale = (upp, fixAnchors) => {
    if (fixAnchors) svg.style.setProperty("--k", (4.5 * upp).toFixed(3));
    hits.style.setProperty("--kh", (GRAB * upp).toFixed(3));
  };
  const view = (box, upp) => { svg.setAttribute("viewBox", box); hits.setAttribute("viewBox", box); scale(upp, true); };
  const measure = () => { const m = hits.getScreenCTM(); if (m && m.a) scale(1 / m.a, false); };   // the still layout, no camera
  measure();
  window.addEventListener("resize", measure);
  render();
  return { card, anchors, corners: segs.filter((s) => s.c1), view };
})();

// Intro scene: the card stays pinned and shows one message per scroll step; behind it a camera travels
// around the blueprint of the M, framing another corner and its bezier handles at each step.
if (scene && !reduced) {
  const steps = [...scene.querySelectorAll(".step")];
  const rail = scene.querySelector(".scene-rail");
  const ticks = steps.map(() => rail.appendChild(document.createElement("i")));
  scene.style.setProperty("--n", steps.length);
  const cue = scene.querySelector(".scene-cue");
  scene.classList.add("js");
  let current = -1, queued = 0;

  // Blueprint camera. Each step frames another part of the M: f is the point of the letter in focus
  // (in the drawing's own units), a is where that point sits on the card (0 to 1), h is how many units
  // of the drawing fit the card's height. Scrolling glides from one shot to the next.
  const SHOTS = [
    { f: [58, 50], a: [0.27, 0.72], h: 177 },   // the whole letter
    { f: [10, 6], a: [0.16, 0.76], h: 64 },     // top-left serif and its bracket
    { f: [106, 6], a: [0.84, 0.22], h: 64 },    // top-right serif
    { f: [17, 95], a: [0.22, 0.74], h: 58 },    // down to the left foot, bottom left
    { f: [93, 95], a: [0.78, 0.74], h: 58 },    // across to the right foot, bottom right
    { f: [58, 50], a: [0.5, 0.5], h: 135 },     // the whole letter again, behind the list
  ];
  const cam = { v: null, goal: null, raf: 0, last: 0 };
  const shotAt = (p) => {
    const s = Math.min(SHOTS.length - 1, Math.max(0, p * steps.length - 0.5)), i = Math.min(SHOTS.length - 2, Math.floor(s));
    // Hold on each shot while its step is on screen; travel around the moment the steps swap.
    let t = Math.min(1, Math.max(0, (s - i - 0.25) / 0.5)); t = t * t * (3 - 2 * t);
    const A = SHOTS[i], B = SHOTS[i + 1], mix = (a, b) => a + (b - a) * t;
    return [mix(A.f[0], B.f[0]), mix(A.f[1], B.f[1]), mix(A.a[0], B.a[0]), mix(A.a[1], B.a[1]), mix(Math.log(A.h), Math.log(B.h))];
  };
  const frame = () => {
    const { card, anchors, corners } = blueprint;
    const [fx, fy, ax, ay, lh] = cam.v, h = Math.exp(lh), cw = card.clientWidth, ch = Math.max(1, card.clientHeight), w = h * cw / ch;
    blueprint.view(`${(fx - ax * w).toFixed(2)} ${(fy - ay * h).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}`, h / ch);
    // Close in, the node nearest the focus reads as selected, and so do the handles of the nearest curve.
    const far = (x, y) => Math.hypot(x - fx, y - fy);
    const na = h < 110 ? anchors.reduce((best, o) => (far(o.x, o.y) < far(best.x, best.y) ? o : best)) : null;
    const mid = (c) => far((c.start.x + c.end.x) / 2, (c.start.y + c.end.y) / 2);
    const nc = h < 110 ? corners.reduce((best, c) => (mid(c) < mid(best) ? c : best)) : null;
    anchors.forEach((o) => o.el.classList.toggle("sel", o === na));
    corners.forEach((c) => { const on = c === nc && mid(c) < 14; [c.c1, c.c2].forEach((k) => { k.el.classList.toggle("sel", on); k.stem.classList.toggle("sel", on); }); });
  };
  const glide = (now) => {
    const dt = Math.min(0.05, (now - cam.last) / 1000); cam.last = now;
    const k = 1 - Math.exp(-dt * 7);
    let rest = 0;
    cam.v = cam.v.map((v, i) => { rest += Math.abs(cam.goal[i] - v); return v + (cam.goal[i] - v) * k; });
    frame();
    cam.raf = rest > 0.002 ? requestAnimationFrame(glide) : 0;
  };

  const update = () => {
    queued = 0;
    const r = scene.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
    const idx = Math.min(steps.length - 1, Math.floor(p * steps.length));
    // The outline is complete early; anchors and handles follow it in.
    const draw = flow ? 1 : Math.min(1, 0.35 + p * 4);   // in the flow the hero has already drawn the M
    scene.style.setProperty("--draw", draw.toFixed(3));
    scene.classList.toggle("drawn", draw >= 1);
    scene.style.setProperty("--points", Math.min(1, Math.max(0, p * 6 - 0.4)).toFixed(3));
    if (blueprint) {
      cam.goal = shotAt(p);
      if (!cam.v) { cam.v = cam.goal.slice(); frame(); }
      else if (!cam.raf) { cam.last = performance.now(); cam.raf = requestAnimationFrame(glide); }
    }
    if (idx === current) return;
    current = idx;
    steps.forEach((s, i) => { s.classList.toggle("is-on", i === idx); s.classList.toggle("is-past", i < idx); });
    ticks.forEach((t, i) => t.classList.toggle("on", i === idx));
    scene.classList.toggle("dense", steps[idx].classList.contains("creds"));
  };
  window.addEventListener("scroll", () => { if (!queued) queued = requestAnimationFrame(update); }, { passive: true });
  window.addEventListener("resize", update);
  update();
  // The cue goes to the middle of the next message's stretch of scroll, and after the last one to what follows.
  if (cue) cue.addEventListener("click", () => {
    const r = scene.getBoundingClientRect(), span = r.height - window.innerHeight, top = window.scrollY + r.top;
    if (current < steps.length - 1) go(top + span * (current + 1.5) / steps.length);
    else { const next = scene.nextElementSibling; go(next ? window.scrollY + next.getBoundingClientRect().top - 24 : top + r.height); }
  });
}

// Spotlight: dark surfaces carry a soft light that follows the cursor.
if (!reduced && matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".ask-panel").forEach((el) => {
    const target = el.classList.contains("foot") ? el.querySelector(".panel-bg") : el;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      target.style.setProperty("--sx", `${e.clientX - r.left}px`);
      target.style.setProperty("--sy", `${e.clientY - r.top}px`);
    });
  });
}

// Pinned hero: publish how far through it the page has scrolled, for the logo, the roles and the gradient.
const heroWrap = document.querySelector(".hero-wrap"), about = document.querySelector("#about");
if (heroWrap && !reduced) {
  let queued = 0;
  const set = () => {
    queued = 0;
    const r = heroWrap.getBoundingClientRect();
    const pin = flow ? window.innerHeight * 1.15 : r.height - window.innerHeight;
    heroWrap.style.setProperty("--hp", Math.min(1, Math.max(0, -r.top / Math.max(1, pin))).toFixed(3));
    // In the flow the introduction slides up under the pinned hero; keep it hidden until it has pinned in place,
    // or its words would show through the gap below the hero.
    if (flow && about) about.style.visibility = about.getBoundingClientRect().top > 1 ? "hidden" : "";
  };
  window.addEventListener("scroll", () => { if (!queued) queued = requestAnimationFrame(set); }, { passive: true });
  window.addEventListener("resize", set);
  set();
}

// Stamps: each piece shows as its full render. A stamp is marked clear while it is hovered, focused, or the one at
// the front of the wheel. A click opens its story (see the spotlight below).
function initStamp(stamp) {
  let shown = false;
  const why = { hover: false, focus: false, front: false };
  const mark = (key, on) => {
    why[key] = on;
    const now = why.hover || why.focus || why.front;
    if (now !== shown) { shown = now; stamp.classList.toggle("clear", now); }
  };
  stamp.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") mark("hover", true); });
  stamp.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") mark("hover", false); });
  stamp.addEventListener("focus", () => mark("focus", true));
  stamp.addEventListener("blur", () => mark("focus", false));
  stamp.markFront = (on) => mark("front", on);
}
document.querySelectorAll(".stamp").forEach(initStamp);

// Art spotlight: a stamp opens a dialog with the piece and its story. It opens and closes with the
// transitions.dev modal transition (scale up from centre, a softer and quicker scale down).
const spot = document.querySelector(".spot");
if (spot && typeof spot.showModal === "function") {
  const card = spot.querySelector(".spot-card"), stamps = [...document.querySelectorAll(".stamp")];
  const $ = (sel) => spot.querySelector(sel);
  const closeMs = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--modal-close-dur")) || 150;
  let index = 0, opener = null, closing = 0;
  // A live piece: its own page in a frame, put over the still picture. It is only ever loaded while its story is
  // open, and it is taken away again when the story changes or closes, so it costs the page nothing otherwise.
  let embedT = 0, gl2;
  const hasGL2 = () => { if (gl2 === undefined) { try { gl2 = !!document.createElement("canvas").getContext("webgl2"); } catch (e) { gl2 = false; } } return gl2; };
  const clearEmbed = () => { clearTimeout(embedT); $(".spot-art").classList.remove("live"); spot.querySelectorAll(".spot-art iframe, .spot-play").forEach((n) => n.remove()); };
  const embed = (s, alt) => {
    clearEmbed();
    if (!s.dataset.embed || !hasGL2()) return;        // without WebGL 2 the still picture stays
    const stage = $(".spot-art");
    const load = () => {
      // The finished picture is put away, or the piece would look like an image. What shows instead is the piece
      // itself from its first frame: the wireframe, held for a moment, and then the materials filling in.
      stage.classList.add("live");
      const f = document.createElement("iframe");
      f.title = s.dataset.embedTitle || alt;
      // Fewer refinement passes on touch devices, where the graphics chip is smaller.
      f.src = s.dataset.embed + (matchMedia("(pointer: coarse)").matches ? "?samples=200" : "");
      f.addEventListener("load", () => {
        let w = null;
        try { w = f.contentWindow; w.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); }); } catch (e) { /* not our page */ }
        // The piece opens turned to the right and swings round to its front with a bounce, which shows it can be
        // turned. While it moves it is in its wireframe; as it comes to rest the materials fill in. A touch or a
        // press on the piece takes over at once.
        const cats = w && w.__cats;
        if (!cats || !cats.camera || !cats.controls) return;
        const tgt = cats.controls.target, home = cats.camera.position.clone().sub(tgt);
        const TURN = 0.62, LAST = 2.1, t0 = performance.now();
        let taken = false;
        w.addEventListener("pointerdown", () => { taken = true; }, { capture: true, once: true });
        w.addEventListener("wheel", () => { taken = true; }, { capture: true, once: true, passive: true });
        const swing = () => {
          if (!f.isConnected || taken) return;
          const t = (performance.now() - t0) / 1000, done = reduced || t >= LAST;
          const a = done ? 0 : TURN * Math.exp(-3.2 * t) * Math.cos(8 * t);   // a spring: past the front, back, and still
          const c = Math.cos(a), n = Math.sin(a);
          try {
            cats.camera.position.set(tgt.x + home.x * c + home.z * n, tgt.y + home.y, tgt.z - home.x * n + home.z * c);
            cats.controls.update();
            cats.redraw();
          } catch (e) { return; }
          if (!done) requestAnimationFrame(swing);
        };
        swing();
      });
      stage.appendChild(f);
    };
    if (reduced) {                                     // it opens with an animation, so it waits to be asked
      const b = document.createElement("button");
      b.type = "button"; b.className = "spot-play"; b.textContent = "Play in 3D";
      b.addEventListener("click", () => { b.remove(); load(); });
      stage.appendChild(b);
    } else embedT = setTimeout(load, spot.open ? 60 : 180);   // as the card finishes opening
  };

  const fill = (i) => {
    index = (i + stamps.length) % stamps.length;
    const s = stamps[index], q = (sel) => s.querySelector(sel);
    spot.style.setProperty("--ink", getComputedStyle(s).getPropertyValue("--ink"));
    // The piece itself, then any other images from the same project; one project is a short film instead.
    const first = { src: q("img").currentSrc || q("img").src, alt: q("img").alt };
    const items = [first, ...(s.dataset.gallery || "").split("|").filter(Boolean).map((it) => { const [src, alt] = it.split("::"); return { src, alt }; })];
    const img = $(".spot-art img"), film = $(".spot-art video"), thumbs = $(".spot-thumbs");
    const show = (k) => {
      img.src = items[k].src; img.alt = items[k].alt;
      $(".spot-art-bg").style.backgroundImage = `url("${items[k].src}")`;   // a soft copy fills the space around it
      thumbs.querySelectorAll("button").forEach((b, n) => b.setAttribute("aria-current", String(n === k)));
    };
    film.pause(); film.hidden = !s.dataset.video; img.hidden = !!s.dataset.video;
    if (s.dataset.video) {
      film.innerHTML = `<source src="${s.dataset.video}.webm" type="video/webm"><source src="${s.dataset.video}.mp4" type="video/mp4">`;
      film.poster = first.src; film.setAttribute("aria-label", first.alt); film.controls = reduced;
      film.load();
      if (!reduced) film.play().catch(() => {});
    } else film.innerHTML = "";
    thumbs.textContent = "";
    thumbs.hidden = items.length < 2;
    if (items.length > 1) items.forEach((it, k) => {
      const b = document.createElement("button"), t = document.createElement("img");
      b.type = "button"; b.setAttribute("aria-label", `Image ${k + 1} of ${items.length}: ${it.alt}`);
      t.src = it.src; t.alt = ""; t.loading = "lazy"; t.width = t.height = 64;
      b.appendChild(t);
      b.addEventListener("click", () => show(k));
      thumbs.appendChild(b);
    });
    show(0);
    embed(s, first.alt);
    $(".spot-meta").textContent = q(".stamp-meta").textContent;
    $("#spot-title").textContent = q(".stamp-title").textContent;
    $(".spot-year").textContent = s.dataset.year || "";   // the year shows in the spotlight only, not on the stamp
    $(".spot-text").textContent = q(".stamp-info").textContent;
    const link = $(".spot-link");
    link.hidden = !s.dataset.link;
    if (s.dataset.link) { link.href = s.dataset.link; link.textContent = s.dataset.linkLabel; }
    $(".spot-count").textContent = `${index + 1} / ${stamps.length}`;
    $(".spot-body").scrollTop = 0;   // a new piece starts at its title, even if the last story was scrolled
  };
  const open = (i, from) => {
    clearTimeout(closing);
    opener = from;
    fill(i);
    if (!spot.open) spot.showModal();
    document.documentElement.classList.add("spot-open");
    card.classList.remove("is-closing");
    void card.offsetWidth;                       // so the open transition starts from the resting scale
    card.classList.add("is-open");
    spot.classList.add("is-open");
  };
  const close = () => {
    card.classList.remove("is-open");
    card.classList.add("is-closing");
    spot.classList.remove("is-open");
    clearEmbed();
    closing = setTimeout(() => {
      card.classList.remove("is-closing");
      $(".spot-art video").pause();
      spot.close();
      document.documentElement.classList.remove("spot-open");
      if (opener) opener.focus({ preventScroll: true });
    }, closeMs);
  };
  spot.addEventListener("cancel", (e) => { e.preventDefault(); close(); });                 // Escape
  spot.addEventListener("click", (e) => { if (e.target === spot || e.target.classList.contains("spot-shade")) close(); });
  $(".spot-close").addEventListener("click", close);
  // Two pairs of arrows: beside the count, and (wide screens) either side of the card. CSS shows one pair.
  spot.querySelectorAll(".spot-prev").forEach((b) => b.addEventListener("click", () => fill(index - 1)));
  spot.querySelectorAll(".spot-next").forEach((b) => b.addEventListener("click", () => fill(index + 1)));
  spot.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") fill(index - 1); else if (e.key === "ArrowRight") fill(index + 1); });
  stamps.forEach((s, i) => {
    s.addEventListener("click", () => open(i, s));
    s.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i, s); } });
  });
}

// Art wheel: the stamps sit on the rim of a big wheel whose centre is far below the section, so the one at the
// front is upright and its neighbours lean away and drop, as cards do on hugeinc.com. Drag it, use the arrows, or
// press a neighbour to bring it round; press the front one to open its story. The four stamps are repeated once
// so the wheel has no end. Every stamp is shown as the full render.
{
  const wheel = document.querySelector(".wheel");
  const list = wheel && wheel.querySelector(".stamps");
  if (wheel && list) {
    const real = [...list.children], N = real.length, STEP = 24, M = N * 2;
    const cards = real.slice();
    real.forEach((o, i) => {
      const c = o.cloneNode(true);
      c.removeAttribute("tabindex"); c.removeAttribute("role"); c.removeAttribute("aria-haspopup"); c.removeAttribute("aria-label");
      c.setAttribute("aria-hidden", "true");
      c.classList.remove("clear");
      c.dataset.of = String(i);
      list.appendChild(c);
      initStamp(c);
      cards.push(c);
    });
    wheel.classList.add("live");
    let turn = 0, goal = 0, vel = 0, raf = 0, last = 0, drag = null, moved = false, letThrough = false;
    const off = (j) => { let d = j - turn; return d - M * Math.round(d / M); };
    const place = () => {
      cards.forEach((el, j) => {
        const d = off(j), far = Math.abs(d) > 3.2;
        el.style.transform = `rotate(${(d * STEP).toFixed(3)}deg)`;
        el.style.opacity = far ? "0" : "";
        el.style.pointerEvents = far ? "none" : "";
        el.style.zIndex = String(10 - Math.round(Math.abs(d)));
        const front = Math.abs(d) < 0.5;
        if (front !== el.isFront) { el.isFront = front; el.markFront(front); }
      });
    };
    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      if (!drag) {
        turn += (goal - turn) * (reduced ? 1 : 1 - Math.exp(-dt * 7));
        if (Math.abs(goal - turn) < 0.0015) turn = goal;
      }
      place();
      if (drag || turn !== goal) raf = requestAnimationFrame(frame);
    };
    const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const to = (g) => { goal = Math.round(g); run(); };
    // The wheel also moves on by itself, one stamp every two seconds, while it is on screen and left alone. Anything
    // the visitor does (pointing at it, dragging, the arrows, the keyboard, an open story) holds it still, and it
    // waits a few seconds after they stop. It never moves on its own with reduced motion.
    const EVERY = 2000, AFTER = 3000;
    let onScreen = false, over = false, quietUntil = 0;
    const rest = () => { quietUntil = performance.now() + AFTER; };
    const nudge = (by) => { rest(); to(goal + by); };
    if (!reduced) setInterval(() => {
      const spotEl = document.querySelector(".spot");
      if (!onScreen || document.hidden || over || drag || performance.now() < quietUntil) return;
      if ((spotEl && spotEl.open) || wheel.querySelector(":focus-visible")) return;
      to(goal + 1);
    }, EVERY);
    if ("IntersectionObserver" in window) new IntersectionObserver((en) => { onScreen = en[en.length - 1].isIntersecting; }, { threshold: 0.3 }).observe(wheel);
    else onScreen = true;
    // How many pixels of drag move the wheel on by one stamp: the distance between two stamps on the rim.
    const pitch = () => { const cs = getComputedStyle(wheel); return (parseFloat(cs.getPropertyValue("--s")) || real[0].offsetWidth) * 1.12; };

    wheel.addEventListener("pointerdown", (e) => {
      if (e.button || e.target.closest("button")) return;
      drag = { x: e.clientX, turn, id: e.pointerId, lastX: e.clientX, lastT: performance.now(), v: 0 };
      moved = false;
    });
    wheel.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) > 6) { moved = true; wheel.setPointerCapture(e.pointerId); wheel.classList.add("grabbing"); }
      if (!moved) return;
      const now = performance.now(), p = pitch();
      drag.v = (-(e.clientX - drag.lastX) / p) / Math.max(0.008, (now - drag.lastT) / 1000);
      drag.lastX = e.clientX; drag.lastT = now;
      turn = drag.turn - dx / p;
      run();
    });
    const drop = (e) => {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      const v = performance.now() - drag.lastT > 120 ? 0 : drag.v;
      drag = null;
      wheel.classList.remove("grabbing");
      if (moved) { rest(); to(turn + Math.max(-2, Math.min(2, v * 0.22))); }   // a flick carries it on a stamp or two
    };
    wheel.addEventListener("pointerup", drop);
    wheel.addEventListener("pointercancel", drop);
    // A press on a stamp that is not at the front brings it round; only the front one opens.
    wheel.addEventListener("click", (e) => {
      if (letThrough) return;
      const card = e.target.closest(".stamp");
      if (!card) {                       // the open part of the wheel: step one stamp towards the side that was pressed
        if (!moved && !e.target.closest("button")) { const r = wheel.getBoundingClientRect(); nudge(e.clientX < r.left + r.width / 2 ? -1 : 1); }
        moved = false; return;
      }
      if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; return; }   // the click that ends a drag
      const d = off(cards.indexOf(card));
      if (Math.abs(d) >= 0.5) { e.stopPropagation(); rest(); to(turn + d); return; }
      if (card.dataset.of) {            // a repeat: open the real stamp it stands for
        e.stopPropagation();
        letThrough = true; real[+card.dataset.of].click(); letThrough = false;
      }
    }, true);
    // Keyboard: tabbing to a stamp brings it to the front; the arrow keys turn the wheel.
    real.forEach((o, i) => o.addEventListener("focus", () => { if (!drag) { rest(); to(turn + off(i)); } }));
    wheel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.stopPropagation(); nudge(-1); } else if (e.key === "ArrowRight") { e.stopPropagation(); nudge(1); }
    });
    const prev = wheel.parentNode.querySelector(".wheel-prev"), next = wheel.parentNode.querySelector(".wheel-next");
    if (prev) prev.addEventListener("click", () => nudge(-1));
    if (next) next.addEventListener("click", () => nudge(1));
    // With a mouse the cursor over the wheel is a round badge that says what a press there will do: an arrow to the
    // left on the left half, to the right on the right half, and the word "View" over the front stamp, which opens.
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const tip = document.createElement("div");
      tip.className = "wheel-cursor"; tip.setAttribute("aria-hidden", "true");
      tip.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>View</span>';
      document.body.appendChild(tip);
      let tx = 0, ty = 0, tq = 0;
      const put = () => { tq = 0; tip.style.transform = `translate(${tx}px, ${ty}px)`; };
      const point = (e) => {
        if (e.pointerType !== "mouse") return;
        over = true;
        tx = e.clientX; ty = e.clientY;
        const card = e.target.closest && e.target.closest(".stamp"), r = wheel.getBoundingClientRect();
        const front = card && Math.abs(off(cards.indexOf(card))) < 0.5;
        tip.dataset.way = front ? "open" : e.clientX < r.left + r.width / 2 ? "prev" : "next";
        wheel.classList.add("pointed"); tip.classList.add("on");
        if (!tq) tq = requestAnimationFrame(put);
      };
      wheel.addEventListener("pointermove", point);
      wheel.addEventListener("pointerenter", point);
      wheel.addEventListener("pointerleave", (e) => { if (e.pointerType !== "mouse") return; over = false; rest(); tip.classList.remove("on"); wheel.classList.remove("pointed"); });
      window.addEventListener("scroll", () => tip.classList.remove("on"), { passive: true });   // the page moved under a still cursor
    }
    // A sideways swipe on a trackpad turns it too; up and down still scrolls the page.
    let wheelAcc = 0, wheelT = 0;
    wheel.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.2) return;
      e.preventDefault();
      const now = performance.now();
      if (now - wheelT > 250) wheelAcc = 0;
      wheelT = now; wheelAcc += e.deltaX;
      if (Math.abs(wheelAcc) > 70) { to(goal + Math.sign(wheelAcc)); wheelAcc = 0; wheelT = now + 350; }
    }, { passive: false });
    // The first time it comes into view it turns in from one stamp away, which shows that it turns.
    if (!reduced && "IntersectionObserver" in window) {
      turn = -1.4; place();
      const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { io.disconnect(); to(0); } }, { threshold: 0.35 });
      io.observe(wheel);
    } else place();
  }
}

// The preview's project cards: who it was for, the role, the year and the tags run round the card's rim, the way
// lettering runs round the edge of a stamp or along the edge of a strip of film. Two lines of lettering on opposite
// corners: the role and the client are centred on the bottom left corner and bend round it; the year ends the top
// edge, and the tags turn the top right corner and go down the right edge. The same
// words stay in the card for screen readers and for a page without scripts; the drawn copy is hidden from both.
if (document.body.classList.contains("folio") && stack && "ResizeObserver" in window) {
  const NS = "http://www.w3.org/2000/svg", make = (tag, attrs) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); return el; };
  const rims = [];
  [...stack.children].forEach((card, n) => {
    const eb = card.querySelector(".eyebrow"), tg = card.querySelector(".tags");
    if (!eb) return;
    const [client, role, year] = eb.textContent.split(" · ").map((s) => s.trim());
    const flag = tg && tg.querySelector(".wip-tag"), when = year || (flag ? flag.textContent.trim() : "");   // a piece still in progress says so where the year would be
    const tags = tg ? [...tg.childNodes].filter((c) => c !== flag).map((c) => c.textContent).join("").trim() : "";
    const svg = make("svg", { class: "case-rim", "aria-hidden": "true", focusable: "false" }), path = make("path", { id: `rim-${n}`, fill: "none" }), under = make("path", { id: `rim-b-${n}`, fill: "none" });
    svg.appendChild(path); svg.appendChild(under);
    // before the dot, the dot, after it: [text, class]
    const line = (id, anchor, before, after) => {
      const t = make("text", { "text-anchor": anchor }), tp = make("textPath", { href: `#${id}` });
      [before, [before[0] && after[0] ? " · " : "", ""], after].forEach(([words, cls]) => { const s = make("tspan", cls ? { class: cls } : {}); s.textContent = words; tp.appendChild(s); });
      t.appendChild(tp); svg.appendChild(t); return { t, tp };
    };
    const one = line(`rim-b-${n}`, "middle", [role || "", ""], [client || "", "rim-who"]), two = line(`rim-${n}`, "start", [when, ""], [tags, ""]);
    const lead = when ? when.length + 1.5 : 0;   // characters up to the middle of the dot after the year
    card.appendChild(svg);
    eb.classList.add("rim-said");
    if (tg) (tg.parentElement.children.length === 1 ? tg.parentElement : tg).classList.add("rim-said");
    card.classList.add("rimmed");
    const draw = () => {
      const W = card.clientWidth, H = card.clientHeight, r = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 28;
      const small = W < 560, B = small ? 17 : 20, R = small ? 18 : 26;   // the baseline's distance from the edge, and the bend it takes at a corner
      svg.setAttribute("width", W); svg.setAttribute("height", H);
      path.setAttribute("d", `M${B} ${H - r}L${B} ${B + R}A${R} ${R} 0 0 1 ${B + R} ${B}L${W - B - R} ${B}A${R} ${R} 0 0 1 ${W - B} ${B + R}L${W - B} ${H - 10}`);
      const left = H - r - B - R, arc = Math.PI / 2 * R, top = W - 2 * B - 2 * R;
      // The other line turns the bottom left corner: down the left edge and along the bottom, reading the right way
      // up. Here the letters stand on the outside of the bend, so their feet are near the edge and the bend is wider.
      const Bb = 12, Rb = 38;
      under.setAttribute("d", `M${Bb} ${r}L${Bb} ${H - Bb - Rb}A${Rb} ${Rb} 0 0 0 ${Bb + Rb} ${H - Bb}L${W - r} ${H - Bb}`);
      // The role and the client are centred on their corner: half on one edge, half on the other, the middle on the bend.
      one.tp.setAttribute("startOffset", H - Bb - Rb - r + Math.PI / 4 * Rb);
      // The year stays alone on the top edge: the dot after it sits on the middle of the bend and the tags go down
      // the right edge. The lettering is monospaced, so the width of one character places the dot exactly.
      // On a short card a long line of tags is set a little smaller, so its last word is not lost off the end.
      two.t.style.fontSize = "";
      const chars = two.tp.textContent.length, room = arc / 2 + H - 10 - B - R;
      let wide = chars ? two.t.getComputedTextLength() / chars : 0;
      if ((chars - lead) * wide > room) { two.t.style.fontSize = `${(11.5 * Math.max(.8, room / ((chars - lead) * wide))).toFixed(2)}px`; wide = two.t.getComputedTextLength() / chars; }
      two.tp.setAttribute("startOffset", Math.max(0, left + arc + top + arc / 2 - lead * wide));
    };
    new ResizeObserver(draw).observe(card);
    draw();
    rims.push(draw);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => rims.forEach((d) => d()));
}

// The preview page: with a mouse, the cursor is a black circle everywhere. At rest it is a small dot; where a press
// does something it grows and says what it will do, the way the art wheel's does. It only ever adds a shortcut:
// scrolling, links and the keyboard work as before.
if (document.body.classList.contains("folio") && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.body.classList.add("cur");   // the buttons the circle stands in for step aside (styles.css)
  const tip = document.createElement("div");
  tip.className = "page-cursor"; tip.dataset.state = "off"; tip.setAttribute("aria-hidden", "true");
  // One disc: empty as a dot, with an arrow, a mushroom or a word, or larger as a lens over the logos
  tip.innerHTML = '<div><svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><svg class="shroom" viewBox="0 0 24 24" width="28" height="28"><path d="M3.5 12.5c0-4.7 3.8-8.5 8.5-8.5s8.500 3.800 8.500 8.500c0 .6-.4 1-1 1h-15c-.6 0-1-.4-1-1zM9.800 13.500v4.300a2.200 2.200 0 0 0 4.400 0v-4.300" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8.600" cy="9.600" r="1.150" fill="currentColor"/><circle cx="13.400" cy="7.700" r="1.350" fill="currentColor"/><circle cx="16.500" cy="10.600" r=".9" fill="currentColor"/></svg><span></span><em></em></div>';
  document.body.appendChild(tip);
  const disc = tip.firstChild, word = tip.querySelector("span"), pane = tip.querySelector("em");
  // A dialog sits above the whole page. Shown as a popover, the circle sits up there with it, raised again each
  // time a dialog opens. Where the browser cannot do that, a dialog keeps the system cursor.
  let above = false;
  try { if (tip.showPopover) { tip.setAttribute("popover", "manual"); tip.showPopover(); above = true; } } catch (e) { tip.removeAttribute("popover"); }
  document.body.classList.add(above ? "cur-top" : "cur-flat");
  if (above) {
    const raise = () => { try { tip.hidePopover(); tip.showPopover(); } catch (e) { /* stays where it is */ } };
    document.querySelectorAll("dialog").forEach((d) => new MutationObserver(raise).observe(d, { attributes: true, attributeFilter: ["open"] }));
  }
  const heroEl = document.querySelector(".hero.grow"), slider = document.querySelector(".logo-slider");
  const again = document.querySelector(".askmark-frame .am-replay");
  const cardList = stack ? [...stack.children] : [];
  const BUSY = "a, button, summary, label, video[controls], [role=button]";
  const OFF = { state: "off" }, DOT = { state: "dot" }, LINK = { state: "link" }, MOTE = { state: "mote" };
  const foot = document.querySelector(".foot.panel"), footSlot = document.getElementById("m-foot");
  let x = 0, y = 0, queued = 0, seen = false, zone = OFF, idle = 0, touched = false;

  // The next card's own place in the page, worked out from the cards' heights because a stuck card reports where it is held.
  const toNext = (card) => {
    const i = cardList.indexOf(card), next = cardList[i + 1];
    if (!next) { const after = stack.nextElementSibling; if (after) go(after.getBoundingClientRect().top + window.scrollY - 104); return; }
    const gap = parseFloat(getComputedStyle(stack).rowGap) || 0;
    let top = stack.getBoundingClientRect().top + window.scrollY;
    for (let j = 0; j <= i; j++) top += cardList[j].offsetHeight + gap;
    go(top - (parseFloat(getComputedStyle(next).top) || 84 + (i + 1) * 14) + 2);
  };
  const says = (text, act, tap) => ({ state: "on", way: "open", word: text, act, tap });
  const opens = (a) => says(/youtube\.com|youtu\.be/.test(a.href) ? "Watch" : "Visit", () => window.open(a.href, "_blank", "noopener"), true);

  const zoneAt = (t) => {
    if (!t || !t.closest || t.closest("input, textarea, select") || (!above && t.closest("dialog"))) return OFF;   // a form field keeps its own cursor
    const artTip = document.querySelector(".wheel-cursor.on"); if (artTip && t.closest(".wheel")) return OFF;   // the art wheel shows its own
    if (t.closest(".figures dl > div")) return says("View");                                 // the number is already a link to its card
    const tile = t.closest(".tile"), site = tile && tile.querySelector("a.link[href^='http']");
    if (site) return opens(site);                                                             // the whole tile, picture and text
    if (again && t.closest(".askmark-frame")) return says("Replay", () => again.click(), true);
    // The footer, once its particles are running: the dot becomes one of them (see drift below). Links stay exact.
    if (foot && footSlot && footSlot.classList.contains("live") && foot.contains(t) && (t === footSlot || !t.closest(BUSY))) return MOTE;
    if (t.closest(BUSY)) return LINK;
    if (heroEl && heroEl.contains(t)) return heroEl.classList.contains("on-rock") ? { state: "on", way: "grow" } : DOT;   // a mushroom: a press plants one
    const card = t.closest(".stack > .case");
    if (card) {
      const a = t.closest(".case-media") && card.querySelector("a.link[href^='http']");
      return a ? opens(a) : { state: "on", way: "down", act: () => toNext(card) };
    }
    if (slider && slider.contains(t)) return slider.classList.contains("colors") ? { state: "lens" } : DOT;
    if (qrow && qrow.contains(t)) {
      const r = qrow.getBoundingClientRect(), right = x > r.left + r.width / 2;
      const btn = quotes.querySelector(right ? ".quotes-next" : ".quotes-prev");
      return btn && !btn.hidden ? { state: "on", way: right ? "next" : "prev", act: () => btn.click() } : DOT;
    }
    return DOT;
  };

  // Logos: the circle grows into a black lens, and the logos under it show through in their own colours. The lens
  // holds its own copies of the logos on screen, kept exactly over the real ones; their black parts are turned white
  // so that every logo reads on black. The row stands still while the pointer is over it, so the copies stay true.
  const lit = new Map();
  const onBlack = (img) => {
    const key = img.currentSrc || img.src;
    if (lit.has(key)) return lit.get(key);
    let url = key;
    try {
      const c = document.createElement("canvas"); c.width = img.naturalWidth; c.height = img.naturalHeight;
      const g = c.getContext("2d"); g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
      // A logo that already has light parts (white lettering on a dark plate) reads on black as it is.
      let inked = 0, light = 0;
      for (let k = 0; k < p.length; k += 4) if (p[k + 3] > 128) { inked++; if (0.2126 * p[k] + 0.7152 * p[k + 1] + 0.0722 * p[k + 2] > 217) light++; }
      if (light > inked * 0.04) { lit.set(key, key); return key; }
      // Black ink turns white, unless the brand has its own colour for a black ground (data-on-black: Huge's magenta).
      const own = /^#[0-9a-f]{6}$/i.test(img.dataset.onBlack || "") ? img.dataset.onBlack : "#ffffff";
      const [tr, tg, tb] = [1, 3, 5].map((n) => parseInt(own.slice(n, n + 2), 16));
      for (let k = 0; k < p.length; k += 4) {
        if (!p[k + 3]) continue;
        // Only black and near-black ink changes. A brand colour keeps its exact value, however deep (Novo's blue).
        const v = Math.max(p[k], p[k + 1], p[k + 2]) / 255, t = Math.min(1, Math.max(0, (0.4 - v) / 0.14));
        if (t) { p[k] += (tr - p[k]) * t; p[k + 1] += (tg - p[k + 1]) * t; p[k + 2] += (tb - p[k + 2]) * t; }
      }
      g.putImageData(d, 0, 0); url = c.toDataURL();
    } catch (e) { /* keep the file as it is */ }
    lit.set(key, url); return url;
  };
  let lensOn = false;
  const lens = (on) => {
    if (!slider || on === lensOn) return;
    lensOn = on; slider.classList.toggle("lens", on);
    pane.textContent = "";
    if (!on) return;
    for (const im of slider.querySelectorAll(".logo-track img.color")) {
      const r = im.getBoundingClientRect();
      if (!r.width || !im.naturalWidth || r.right < 0 || r.left > window.innerWidth) continue;
      const copy = new Image(); copy.alt = ""; copy.src = onBlack(im);
      copy.style.cssText = `left:${r.left.toFixed(1)}px;top:${r.top.toFixed(1)}px;width:${r.width.toFixed(1)}px;height:${r.height.toFixed(1)}px`;
      pane.appendChild(copy);
    }
  };

  const relens = () => { if (lensOn) { lens(false); lens(true); put(); } };
  if (slider) {
    slider.addEventListener("scroll", relens, { passive: true });   // reduced motion: the row scrolls by hand
    slider.addEventListener("slide", relens);                       // the row is being dragged
    slider.addEventListener("load", relens, true);                  // a colour file that arrives while the lens is open
  }
  // In the footer the dot is a mote among the pyramids' motes. It no longer sits on the pointer: it trails the hand
  // as they do, as if through liquid, circles it slowly, and the pyramids draw it towards them, more the nearer it
  // is. Leaving the footer, or reaching a link, it comes back to the pointer.
  let moting = 0, mx = 0, my = 0, sx = 0, sy = 0, mlast = 0;
  const drift = (now) => {
    const dt = Math.min(0.05, (now - mlast) / 1000), on = zone.state === "mote"; mlast = now;
    let gx = x, gy = y;
    if (on && !reduced) {
      const slow = 1 - Math.exp(-dt * 2.2); sx += (x - sx) * slow; sy += (y - sy) * slow;
      const r = footSlot.getBoundingClientRect(), dx = r.left + r.width / 2 - x, dy = r.top + r.height * 0.56 - y;
      const near = Math.max(0, 1 - Math.hypot(dx, dy) / (r.width * 1.2)), t = now / 1000, loop = 7 + 15 * near;
      gx = x * 0.4 + sx * 0.6 + dx * near * near * 0.7 + Math.sin(t * 0.9) * loop;
      gy = y * 0.4 + sy * 0.6 + dy * near * near * 0.7 + Math.cos(t * 0.75) * loop * 0.8;
    }
    const k = 1 - Math.exp(-dt * (on ? 6 : 16));
    mx += (gx - mx) * k; my += (gy - my) * k;
    if (on || Math.hypot(gx - mx, gy - my) > 0.4) { tip.style.transform = `translate(${mx.toFixed(1)}px, ${my.toFixed(1)}px)`; moting = requestAnimationFrame(drift); }
    else { moting = 0; put(); }
  };
  const put = () => { queued = 0; if (moting) return; tip.style.transform = `translate(${x}px, ${y}px)`; if (lensOn) pane.style.transform = `translate(${(-x).toFixed(1)}px, ${(-y).toFixed(1)}px)`; };
  const show = (z) => {
    zone = z;
    tip.dataset.state = z.state;
    if (z.way) tip.dataset.way = z.way;
    if (z.word) word.textContent = z.word;
    lens(z.state === "lens"); if (lensOn) put();
    if (z.state === "mote" && !moting) { mx = sx = x; my = sy = y; mlast = performance.now(); moting = requestAnimationFrame(drift); }
  };
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    if (!seen) { seen = true; document.body.classList.add("cur-on"); }   // the circle stands in for the system cursor
    x = e.clientX; y = e.clientY;
    show(zoneAt(e.target));
    if (!queued) queued = requestAnimationFrame(put);
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => show(OFF));
  // The page moved under a still pointer: back to the dot, and look again once the scrolling stops.
  window.addEventListener("scroll", () => {
    if (!seen) return;
    if (zone.state !== "dot" && zone.state !== "off") show(DOT);
    clearTimeout(idle); idle = setTimeout(() => show(zoneAt(document.elementFromPoint(x, y))), 160);
  }, { passive: true });
  if (heroEl) new MutationObserver(() => { if (seen && zone.state !== "off") { const t = document.elementFromPoint(x, y); if (t && heroEl.contains(t)) show(zoneAt(t)); } }).observe(heroEl, { attributes: true, attributeFilter: ["class"] });
  // A press makes the circle swell for a moment.
  document.addEventListener("pointerdown", (e) => {
    touched = e.pointerType !== "mouse";
    if (touched || reduced || zone.state === "off" || !disc.animate) return;
    const big = zone.state === "on" || zone.state === "lens";
    disc.animate([{ scale: 1 }, { scale: big ? 1.16 : 1.9, offset: 0.35 }, { scale: 1 }], { duration: 420, easing: "cubic-bezier(.2, .7, .2, 1)" });
  }, { passive: true });
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || String(window.getSelection()).length) return;
    if (e.target.closest && e.target.closest(BUSY) && !e.target.closest(".figures")) return;   // a real link or button does its own thing
    if (e.detail) { x = e.clientX; y = e.clientY; }
    const z = zoneAt(e.target);
    if (z.act && (!touched || z.tap)) z.act();   // a finger only gets the presses whose button stepped aside
  });
}
