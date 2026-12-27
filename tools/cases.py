#!/usr/bin/env python3
"""Case-study pages for the portfolio: one template, one content list, and the check that keeps blanks off the site.

Run from the repository root:

    python3 tools/cases.py          build the case pages, rewrite PLACEHOLDERS.md, then run the check
    python3 tools/cases.py check    only run the check (it exits with 1 if it fails)

How a page moves from draft to published
- Anything still missing is written in the content below as  [[FILL: what is needed | example of the answer]].
  A blank that starts with "(optional)" does not hold a page back.
- A case with a required blank, with "draft": True, or with a "hold" note (work that needs clearance), is written to drafts/<slug>.html. Nothing on the site links
  there, and the page says it is a draft.
- A case with no required blank and "draft": False is written to work/<slug>.html. Blocks whose only content is an
  optional blank are left out.
- The check follows every link from the home page (index.html) and from the page that will replace it (next.html).
  It fails if a page it can reach holds a blank or sits in drafts/.
"""
import html, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STAMP = "20261227g"                      # version stamp for styles.css; keep it in step with the pages
HOME = "../next.html"                    # the page the case pages return to
FILL = re.compile(r"\[\[FILL:\s*(.*?)\s*(?:\|\s*(.*?)\s*)?\]\]", re.S)

def F(what, example, optional=False):
    return "[[FILL: %s%s | %s]]" % ("(optional) " if optional else "", what, example)

DECISION_SHAPE = "what you decided; why; how you validated it; what you rejected; what changed"

CASES = [
    {
        "slug": "componetizer", "draft": True,
        "eyebrow": "Novo Platform · Lead Product Designer · 2026",
        "title": "The Componetizer took design cycles from a month to a week",
        "tags": "Figma plugin · Claude skill · Design system",
        "summary": "A Figma plugin I built that works with a Claude skill. It turns any screen from the production web app, or any Figma screen, into a frame with the design system fully applied, without changing how it looks.",
        "overview": [
            ("Problem", "Screens pasted in from code, imported from another tool, built in a hurry or inherited from an older design system look fine but are off-system underneath. Fixing one by hand takes hundreds of small edits, so it does not get done."),
            ("My role", "I designed and built the plugin and the skill behind it."),
            ("Team and timeline", F("team and timeline", '"built on my own over 6 weeks, tested with 3 designers"')),
            ("Platforms", "Figma, through its official plugin API. It works in any file that has the design system library enabled."),
            ("Outcome", "Design cycles went from a month to a week."),
        ],
        "cover": '<div class="cp-cover case-media bleed" style="--frame:#ffffff"><img src="../assets/componetizer.webp" alt="Componetizer plugin panel next to a Figma frame being audited against the design system" width="1200" height="957" /></div>',
        "sections": [
            ("Context", "Design systems only pay off for the files that use them",
             ["Every design team ships two kinds of Figma files. Some are on-system: every text layer uses a shared style, every colour is a bound variable, every button and input is a real component.",
              "The rest look the same but are built from hard-coded hex values, detached components, arbitrary font sizes and styles from older versions of the system. They cannot be themed or audited, they break when the system updates, and they slow down handoff to engineering.",
              "Bringing one back is tedious, invisible work: rebind this text style, swap that button, re-point this colour, on every frame. So the debt grows."]),
            ("table", "It reads every layer and brings it onto the current system",
             {"label": "What it does", "head": ["Layer", "What the Componetizer does"], "rows": [
                 ["Text", "Binds each text layer to the matching shared text style, by size and weight."],
                 ["Colour", "Rebinds every raw hex fill, stroke and text colour to the right colour variable."],
                 ["Buttons", "Swaps raw or legacy button frames for real button components, keeping the label, icons, state, size and width."],
                 ["Inputs and forms", "Replaces hand-drawn fields with the system's text fields, amount fields, text areas, selectors, checkboxes and radios."],
                 ["Icons", "Swaps raw or legacy glyphs for the library's icons, keeping colour and size."],
                 ["Dividers", "Replaces stray 1 px rectangles with the divider component."],
                 ["Corner radius", "Binds raw radii to the radius scale."],
                 ["Structure", "Renames auto-named layers by role and repairs broken layout scaffolding."]],
              "notes": ["It can start from the product itself: it screenshots any screen from the production web app and turns it into a Figma frame with the design system fully applied.",
                        "It sorts every layer by where it came from (raw, an older design system or the current one) and remaps the older ones forward."]}),
            ("decisions", None, [
                {"title": "Visual parity is the first rule", "rows": [
                    ("Why", "A tool that fixes a file by quietly changing how it looks will not be trusted, and nobody will run it."),
                    ("How it is checked", "It takes a screenshot before and after and makes sure the screen looks the same once the design system is applied."),
                    ("What I rejected", "Forcing a near match, inventing a value, and editing copy."),
                    ("What changed", "If a swap would change anything visible, it does not swap. It binds styles and tokens in place and flags the element for a person. Tokenized in place counts as finished.")]},
                {"title": "Every edit happens inside Figma, through the official plugin API", "rows": [
                    ("Why", "Edits are native, as if a fast and thorough designer made them. No code is touched and no files are exported."),
                    ("How it works", "It imports styles, variables and components by their published library key, so it works in any file with the library enabled, not in one project only."),
                    ("What I rejected", F("the approaches you ruled out", '"a standalone plugin with fixed rules, or exporting frames to code and back"', optional=True))]},
                {"title": "Work in phases and finish with an audit", "rows": [
                    ("Why", "So nothing happens blind, and so it never says done before the file is."),
                    ("How it works", "One phase at a time: text, colour, surfaces, components, icons, dividers, with a screenshot check after each."),
                    ("What changed", "It ends by reporting the numbers: text styles bound, colours bound, raw fills remaining, raw buttons remaining, unflagged raw icons, and whether the screenshots match. Anything left for a person to decide is listed.")]},
            ]),
            ("AI in the workflow", None,
             ["The Componetizer is a Figma plugin that works with a custom Claude skill. Claude drives Figma through the plugin API, one phase at a time.",
              F("which AI tools you used to build it, and what you wrote or corrected by hand", '"Claude Code wrote the first pass of the matching rules. I rewrote the parity check and the icon mapping by hand."')]),
            ("Constraints and trade-offs", "What it does not do",
             ["It does not generate designs. It conforms screens that already exist.",
              "It does not redesign. It will not improve a layout or rewrite copy.",
              "It is only as good as the design system it points at. If a style or component does not exist in the library, it flags the gap instead of faking it, which also shows where the system has holes."]),
            ("results", "Design cycles went from a month to a week",
             {"figures": [("1 mo → 1 wk", "design cycle"), ("36", "screens conformed in one session"), ("~1,600", "text layers restyled and recoloured"), ("129", "legacy icons swapped")],
              "notes": ["The three counts come from one recent run, with no manual edits and visual parity confirmed by screenshot.",
                        F("how the month-to-week change was measured", '"which projects, and how long each took before and after"')]}),
            ("What I learned", None, [F("a limitation, or something that did not work, and what you would change", '"two or three sentences in your own words"')]),
            ("Credits", None, [F("who else worked on it or tested it, by role", '"Tested with 3 product designers. Library keys from the design system team."', optional=True)]),
            ("Proof", None,
             [F("a before and after pair of one conformed screen, and the audit report from a run", '"two screenshots side by side plus the list of numbers it printed"'),
              F("a short recording of a run, or a public link", '"a 40-second screen recording"', optional=True)]),
        ],
    },
    {
        "slug": "ai-assistant", "draft": True,
        "hold": "It describes unreleased Novo work. It stays a draft until Novo clears the details, even when every blank is filled.",
        "eyebrow": "Novo Platform · Lead Product Designer · 2026",
        "title": "Novo's AI assistant, rebuilt as one product on one UI kit (in progress)",
        "tags": "In progress · Conversational AI · UI kit · Claude Code",
        "summary": "The next version of Novo's in-app AI assistant, in progress, and the UI kit I built for it on top of the Novo design system.",
        "overview": [
            ("Problem", "Novo's AI assistant was effectively two products. Each chat element was built once for web and once for Android, with no shared kit, so the two were kept in step by hand."),
            ("My role", "Design owner, responsible for the project. I built the kit, and the code prototype with Claude Code."),
            ("Team", "A developer partner who reviewed the kit for handoff, the people who own support escalation, the engineers building the AutoPay flows and a reviewer for disputes. " + F("team size and job titles", '"me, 1 design engineer, 2 Android engineers, 1 support lead"', optional=True)),
            ("Timeline", "Prototype: 22 October to 3 November 2026. Kit checked 1:1 as a Claude artifact by 6 November. In-chat services: 17 to 24 November. " + F("when the Figma kit was started and the total duration", '"started in September, 10 weeks in all"', optional=True)),
            ("Platforms", "Desktop web (React) and Android (Compose Multiplatform)."),
            ("Outcome", "A web and an Android prototype built from one kit. The assistant has not launched yet."),
        ],
        "cover": "",
        "sections": [
            ("figures", "Chat components, each in every state it can take",
             {"figs": [
                 {"src": "../assets/kit/start-screen.webp", "w": 565, "h": 1028, "alt": "Assistant start screen with a greeting, three suggested questions, a summary of today's updates and an ongoing support card", "caption": "The start screen on web, built from kit components by a single spec."},
                 {"src": "../assets/kit/message-types.webp", "w": 892, "h": 1175, "alt": "Six assistant messages showing plain text, a markdown table, links, choice chips and a dropdown", "caption": "What an assistant message can hold: text, tables, links, chips and a dropdown."},
                 {"src": "../assets/kit/dispute-tracker.webp", "w": 1065, "h": 634, "wide": True, "alt": "Dispute tracker card in five states: in progress, ready, under review, accepted and denied", "caption": "The dispute tracker in its five states."},
                 {"src": "../assets/kit/autopay-card.webp", "w": 1268, "h": 268, "wide": True, "alt": "AutoPay authorization card in three states: review, completed and rejected", "caption": "The AutoPay authorization card: review, completed and rejected."}],
              "notes": ["These are rendered from the kit itself, as it lives in a Claude artifact. Every name and amount is sample data."]}),
            ("Context", "The assistant was two products, kept in step by hand",
             ["Pills, bubbles, badges, history rows and the composer were each built per platform. Nothing was shared, so the two versions drifted apart.",
              "On Android the assistant was an \"Ask AI\" tab with its own logo, blue chips, a boxed input under a long disclaimer and a three-dot typing indicator. On desktop the greeting used a typeface the design system does not allow.",
              "The assistant opened on an empty prompt, and support conversations lived outside it with no unread signal.",
              "This mattered most to customers in their first 90 days, and to the designers and engineers keeping two platforms aligned.",
              F("how slow or costly this was before", '"a new chat component took N days per platform"', optional=True)]),
            ("Architecture", "A separate kit on top of the design system, in four layers of tokens",
             ["The kit is its own library. It sits on top of the Novo design system, reuses its variables and primitives, and adds only what chat needs.",
              "Tokens come in four layers: primitives (colour ramps and opacity tints), the design system's semantic roles, each design system component's own variables, and the chatbot's own tokens. That is 572 Figma variables in one light theme.",
              "The kit's readme lists 46 chat-specific components in 9 groups, 25 primitives inherited from the design system and 23 icons.",
              F("how many designers and engineers use the kit", '"N designers and N engineers"', optional=True)]),
            ("decisions", None, [
                {"title": "One kit on top of the Novo design system, with no parallel custom components", "rows": [
                    ("Why", "So desktop and mobile read as one product, and to stop building each element once per platform."),
                    ("How I validated it", "Both prototypes were built from the kit, with 60 web and 99 Android unit tests passing, and a 1:1 check of all 11 kit pages. " + F("any validation with users", '"N customers tried the prototype"', optional=True)),
                    ("What I rejected", "Custom versions of components the design system already has, the off-system greeting typeface, three-dot typing, and the design system's tag for status (a status badge instead)."),
                    ("What changed", "The same menu on both platforms, a rebuilt Android experience, and a list of seven open decisions where the kit and the code disagree.")]},
                {"title": "The kit mirrored as a Claude artifact, with one JSON spec that builds the same screen in React and in Figma", "rows": [
                    ("Why", "One source of truth for developers, and screens that can be composed in both places."),
                    ("How I validated it", "A test screen built from the spec matched the artifact's render, a 16-artboard conversation test was built in both, and rebuilding the bundle gave a byte-identical result."),
                    ("What I rejected", "Patching one-off values by hand, and working around kit bugs instead of reporting them."),
                    ("What changed", "The check found a stale type scale, and about 45 components were re-authored. Testing also surfaced the 8 px and 16 px message spacing rules and a \"picked\" state for chips.")]},
                {"title": "In-chat services (AutoPay, disputes, support) as one flow system, not one pattern per flow", "rows": [
                    ("Why", "One integrated experience whatever starts it. One main agent hands off to sub-agents, with one open flow per chat."),
                    ("How I validated it", "A table of rules by moment (trigger, enter, in the flow, side question, return, finish, close), with screens per service in Figma, checked against constraints from the credit cards and customer support teams. " + F("any testing with users", '"N usability sessions on the AutoPay flow"', optional=True)),
                    ("What I rejected", "A percentage or status for AutoPay, \"paused\" language, implying a live agent on escalation, and chatbot-first support. The team also decided against tabbed chats."),
                    ("What changed", "An event line that says the assistant is answering, \"support request\" naming, and one fixed banner component applied across 14 screens.")]},
            ]),
            ("AI in the workflow", "Claude built from the kit, and I directed and corrected it",
             ["Claude Code built the web and Android prototypes against the kit and a mock backend.",
              "Claude, connected to Figma, built screens and boards from real kit instances, extracted specs from the kit's pages and removed a stray padding from 111 mobile screens.",
              "Claude artifacts hold the kit as a React bundle with its tokens and a screen composer. The review deck and the one-pager were made the same way.",
              "A generator script produced four candidates for the thinking animation. One is in the prototype.",
              "By hand: I built the trigger, enter and entry-point sections myself, drafted the de-escalation components, and corrected the agent bubble styling, the status component and the support model. Publishing the kit library stays with me.",
              F("what you changed by hand in the code", '"I rewrote the composer spacing and the history list by hand"', optional=True)]),
            ("Constraints and trade-offs", None,
             ["Trust: escalation does not always reach a person, so the copy cannot imply a live agent. AutoPay consent needs a checkbox before agreeing. The composer carries a hint not to share sensitive information.",
              "Engineering: the prototype runs on a mock backend. There is no way to regenerate an answer yet, so \"Try again\" shows the question twice.",
              "Time: disputes and AutoPay come first, with graceful transitions later.",
              "Given up for now: summary cards, support cards and attachments on mobile, an AutoPay status, and tabbed chats."]),
            ("results", "Not launched yet, so there are no results to show",
             {"figures": [],
              "notes": ["The web and Android prototypes were built between 22 October and 3 November 2026.",
                        "The assistant has not launched and nothing is instrumented yet, so there are no usage numbers to show.",
                        F("results after launch", '"adoption, questions answered, support contacts avoided"', optional=True)]}),
            ("What I learned", None,
             ["The Claude artifact drifted from the Figma kit until a 1:1 check caught it.",
              "Extraction from Figma missed hidden layers and nested overrides, and the dropdown had to be authored by hand.",
              "Several components hardcode their content instead of exposing properties.",
              "Two sessions once ran the same migration at the same time and had to be reconciled.",
              F("what you would change, in your own words", '"one or two sentences"')]),
            ("Credits", None, ["Design: me, with Claude Code.", F("colleagues to credit by name and role, if they agree", '"Handoff review: A (design engineer). Escalation rules: B (support lead)."', optional=True)]),
            ("Proof", None,
             ["Four views of the kit are shown above.",
              F("full screens from the Figma playground, exported as images", '"three or four PNG exports: a conversation on web, the same on Android, an AutoPay flow"', optional=True),
              F("a demo recording or a public link", '"a 40-second recording of a screen being built from the spec"', optional=True)]),
        ],
    },
    {
        "slug": "first-time-experience", "draft": True,
        "eyebrow": "Novo Platform · Senior Product Designer · 2024",
        "title": "A redesigned first 30 days lifted activation by 50%",
        "tags": "Days 0 to 30 · Research · A/B testing · Web and mobile",
        "summary": "The redesign of a new Novo customer's first 30 days on web and native mobile.",
        "overview": [
            ("Problem", F("the problem and the baseline", '"activation was X% and most drop-off happened at step Y"')),
            ("My role", "I led the redesign."),
            ("Team and timeline", F("team and timeline", '"1 PM, 4 engineers, 1 data analyst, me as the only designer, 6 months"')),
            ("Platforms", "Web and native mobile."),
            ("Outcome", "Activation rate up 50% in the first month."),
        ],
        "cover": '<div class="cp-cover case-media bleed" style="--frame:#ffffff"><video class="loop" poster="../assets/onboarding.webp" muted loop playsinline preload="none" controls width="800" height="500" aria-label="Novo login and welcome flow on phone and laptop"><source src="../assets/onboarding.webm" type="video/webm" /><source src="../assets/onboarding.mp4" type="video/mp4" /></video></div>',
        "sections": [
            ("Context", "Four moments make up the first 30 days",
             ["The redesign covered signup, post-application, first login and onboarding.",
              "I mapped the journey, validated it with user interviews and usability tests, and proved it with A/B tests.",
              F("research scale", '"N interviews, N usability sessions"')]),
            ("decisions", None, [
                F("decision 1", DECISION_SHAPE), F("decision 2", DECISION_SHAPE), F("decision 3", DECISION_SHAPE)]),
            ("Constraints and trade-offs", None,
             [F("compliance or KYB constraints that shaped the flow", '"what could not move because of identity checks, and what you gave up"')]),
            ("results", "Customers who saw the Launchpad did more on their first login",
             {"figures": [("+50%", "activation rate in the first month")],
              "table": {"caption": "Launchpad rollout test at first login, 20 May to 14 June 2024.",
                        "head": ["Measure", "With Launchpad", "Control", "Lift"],
                        "rows": [["$1,000 funding rate", "16%", "10%", "+58%"], ["Reserves attach rate", "33%", "21%", "+57%"],
                                 ["Dashboard banner click rate", "49%", "34%", "+44%"], ["At least one integration connected", "22%", "16%", "+35%"],
                                 ["$50 funding rate", "41%", "31%", "+33%"], ["Plaid connections", "59%", "53%", "+11%"]],
                        "foot": "All six are statistically significant. Invoices attach rate moved from 8% to 11% and was not."},
              "notes": [F("how activation is defined and how the +50% was measured", '"activation = first deposit within 30 days; cohort before and after, N accounts"'),
                        F("a second metric", '"time to first deposit, support tickets"', optional=True)]}),
            ("What I learned", None, [F("what you learned or would change, including a limitation", '"two or three sentences"', optional=True)]),
            ("Credits", None, [F("credits: who else worked on it and which part was yours", '"PM, engineers and data partner by role. I owned research, flows and UI."', optional=True)]),
            ("Proof", "It is live",
             ['<a class="link" href="https://onboarding.novo.co/signup" target="_blank" rel="noopener">See the signup flow</a>',
              F("before and after screens cleared for public use", '"signup before and after, first login before and after"')]),
        ],
    },
    {
        "slug": "logitech-g", "draft": True,
        "eyebrow": "Logitech G · Senior UX/UI Designer · 2023",
        "title": "Logitech G audio mixer: from zero to a live product in five months",
        "tags": "0 to 1 · Interaction design · User testing",
        "summary": "The 0 to 1 design of Logitech G's audio mixing platform.",
        "overview": [
            ("Problem", F("the problem", '"streamers juggled three apps to route game, chat and music audio"')),
            ("My role", "Sole dedicated designer, through BairesDev."),
            ("Team", "A Scrum team with developers and a product manager."),
            ("Timeline", "February to July 2023."),
            ("Platforms", F("platforms", '"Windows desktop app"', optional=True)),
            ("Outcome", "A live product, patent pending."),
        ],
        "cover": '<div class="cp-cover case-media bleed" style="--frame:#1e1e1e"><img src="../assets/logitech.webp" alt="Audio mixing interface routing Spotify and game audio to outputs" width="1050" height="950" /></div>',
        "sections": [
            ("Context", "A new product, designed from zero",
             ["I ran user interviews and designed the flows, wireframes and prototypes, then tested them for usability, all within five months."]),
            ("decisions", None, [
                F("decision 1", DECISION_SHAPE), F("decision 2", DECISION_SHAPE), F("decision 3", DECISION_SHAPE)]),
            ("What testing changed", None, [F("what usability testing changed", '"testers missed the routing lines, so outputs moved to the right edge"')]),
            ("results", "It shipped, and the beta was praised for ease of use",
             {"figures": [("Live", "product, patent pending")],
              "notes": ["The beta was praised by creators and gamers for its ease of use.",
                        F("a usage or adoption figure you are allowed to share", '"N beta users in the first month"', optional=True)]}),
            ("What I learned", None, [F("what you learned or would change, including a limitation", '"two or three sentences"', optional=True)]),
            ("Proof", "An independent review",
             ['<a class="link" href="https://www.youtube.com/watch?v=t7MX7a36OUE&t=279s" target="_blank" rel="noopener">Watch the review</a>']),
        ],
    },
]

# ---------------------------------------------------------------- rendering
def blanks(text):
    return [(m.group(1), m.group(2) or "") for m in FILL.finditer(text)]

def is_optional(what):
    return what.lower().startswith("(optional)")

def only_optional_blank(text):
    found = blanks(text)
    return bool(found) and all(is_optional(w) for w, _ in found) and not FILL.sub("", text).strip()

def para(text, draft):
    """One paragraph. Blanks are shown as they are written, highlighted; links pass through."""
    if text.lstrip().startswith("<a "):
        return "<p>%s</p>" % text
    if not draft:                         # a published page never shows an optional blank
        text = FILL.sub(lambda m: "" if is_optional(m.group(1)) else m.group(0), text).strip()
        if not text: return ""
    out, last = "", 0
    for m in FILL.finditer(text):
        out += html.escape(text[last:m.start()], quote=False) + '<mark class="fill">%s</mark>' % html.escape(m.group(0), quote=False)
        last = m.end()
    return "<p>%s</p>" % (out + html.escape(text[last:], quote=False))

def section(label, head, body, draft, n):
    if label == "decisions":
        def card(i, b):
            if isinstance(b, str): return '<li><span class="cp-label">Decision %d</span>%s</li>' % (i + 1, para(b, draft))
            rows = "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (html.escape(k), para(v, draft)[3:-4]) for k, v in b["rows"])
            return '<li><span class="cp-label">Decision %d</span><h3>%s</h3><dl class="cp-why">%s</dl></li>' % (i + 1, html.escape(b["title"]), rows)
        cards = "".join(card(i, b) for i, b in enumerate(body))
        return '<section class="cp-sec" aria-labelledby="s%d"><p class="cp-label">Key decisions</p><h2 id="s%d">Three decisions that shaped it</h2><ol class="cp-decisions">%s</ol></section>' % (n, n, cards)
    if label == "results":
        figs = "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (html.escape(a), html.escape(b)) for a, b in body["figures"])
        t, table = body.get("table"), ""
        if t:
            table = '<div class="cp-table-wrap"><table class="cp-table"><caption>%s</caption><thead><tr>%s</tr></thead><tbody>%s</tbody></table><p class="cp-note">%s</p></div>' % (
                html.escape(t["caption"]), "".join("<th>%s</th>" % html.escape(h) for h in t["head"]),
                "".join("<tr>%s</tr>" % "".join("<td>%s</td>" % html.escape(c) for c in r) for r in t["rows"]), html.escape(t["foot"]))
        notes = "".join(para(x, draft) for x in body.get("notes", []))
        figs = '<dl class="cp-results">%s</dl>' % figs if figs else ""
        return '<section class="cp-sec" aria-labelledby="s%d"><p class="cp-label">Results</p><h2 id="s%d">%s</h2>%s%s%s</section>' % (n, n, html.escape(head), figs, table, notes)
    if label == "table":
        rows = "".join("<tr>%s</tr>" % "".join("<td>%s</td>" % html.escape(c) for c in r) for r in body["rows"])
        notes = "".join(para(x, draft) for x in body.get("notes", []))
        return '<section class="cp-sec" aria-labelledby="s%d"><p class="cp-label">%s</p><h2 id="s%d">%s</h2><div class="cp-table-wrap"><table class="cp-table text"><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>%s</section>' % (
            n, html.escape(body["label"]), n, html.escape(head), "".join("<th>%s</th>" % html.escape(h) for h in body["head"]), rows, notes)
    if label == "figures":
        figs = "".join('<figure%s><img src="%s" alt="%s" width="%d" height="%d" loading="lazy" /><figcaption>%s</figcaption></figure>' % (
            ' class="wide"' if f.get("wide") else "", f["src"], html.escape(f["alt"], quote=True), f["w"], f["h"], html.escape(f["caption"])) for f in body["figs"])
        notes = "".join(para(x, draft) for x in body.get("notes", []))
        return '<section class="cp-sec" aria-labelledby="s%d"><p class="cp-label">The kit</p><h2 id="s%d">%s</h2><div class="cp-figs">%s</div>%s</section>' % (n, n, html.escape(head), figs, notes)
    inner = "".join(para(x, draft) for x in body)
    if not inner:
        return ""
    title = '<h2 id="s%d">%s</h2>' % (n, html.escape(head)) if head else '<h2 id="s%d" class="plain">%s</h2>' % (n, html.escape(label))
    lab = '<p class="cp-label">%s</p>' % html.escape(label) if head else ""
    return '<section class="cp-sec" aria-labelledby="s%d">%s%s%s</section>' % (n, lab, title, inner)

def page(c, draft, total, required, nxt):
    over = "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (html.escape(k), para(v, draft)[3:-4]) for k, v in c["overview"] if draft or not only_optional_blank(v))
    secs = "".join(section(l, h, b, draft, i) for i, (l, h, b) in enumerate(c["sections"]))
    bar = '<p class="draft-bar" role="note"><b>Draft.</b> Nothing on the site links to this page. %d blank%s left, %d required. Each one is highlighted below.%s</p>' % (total, "" if total == 1 else "s", required, " " + html.escape(c["hold"]) if c.get("hold") else "") if draft else ""
    desc = html.escape(c["summary"], quote=True)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <title>{html.escape(c["title"])} · Mayck Cuellar</title>
  <meta name="robots" content="noindex" />
  <meta name="description" content="{desc}" />
  <meta name="theme-color" content="#f5ebe3" />
  <meta name="author" content="Mayck Cuellar" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%2322304d'/%3E%3Cpath d='M10 43L21 21L32 43ZM32 43L43 21L54 43Z' fill='%23fff'/%3E%3C/svg%3E" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..700&family=Geist:wght@400..700&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" rel="stylesheet" />
  <!-- Written by tools/cases.py. Change the content there, not here. -->
  <link rel="stylesheet" href="../styles.css?v={STAMP}" />
</head>
<body class="case-page{' draft' if draft else ''}">
  <a class="skip" href="#case">Skip to the case study</a>
  <header class="top">
    <div class="island">
      <a class="mark" href="{HOME}" aria-label="Mayck Cuellar, home"><svg class="logo" viewBox="0 0 44 20" aria-hidden="true" focusable="false"><path d="M0 20L11 0L22 20ZM22 20L33 0L44 20Z"/></svg></a>
      <nav aria-label="Primary">
        <a href="{HOME}#work" aria-current="true">Work</a>
        <a href="{HOME}#experience">Experience</a>
        <a href="{HOME}#art">Art</a>
        <a href="{HOME}#ask">Ask</a>
      </nav>
    </div>
    <a class="pill hi" href="https://www.linkedin.com/in/mayck69/" target="_blank" rel="noopener">Say hi</a>
  </header>

  <main id="case">
    {bar}
    <a class="link back" href="{HOME}#work">All selected work</a>
    <header class="cp-head">
      <p class="eyebrow">{html.escape(c["eyebrow"])}</p>
      <h1 class="cp-title">{html.escape(c["title"])}</h1>
      <p class="meta"><span class="tags">{html.escape(c["tags"])}</span></p>
    </header>
    <dl class="cp-over">{over}</dl>
    {c["cover"]}
    {secs}
    <nav class="cp-next" aria-label="More work">
      <a class="link back" href="{HOME}#work">All selected work</a>
      <a class="cp-next-link" href="{nxt["slug"]}.html"><span>Next</span><b>{html.escape(nxt["short"])}</b></a>
    </nav>
  </main>
  <footer class="cp-foot"><p class="fine">© 2026 Designed and built by Mayck Cuellar.</p></footer>
</body>
</html>
'''

def text_of(c):
    parts = [v for _, v in c["overview"]]
    for _, _, b in c["sections"]:
        for x in (b if isinstance(b, list) else b.get("notes", [])):
            parts += [x] if isinstance(x, str) else [v for _, v in x["rows"]]
    return "\n".join(parts)

SHORT = {"componetizer": "Design System Componetizer", "ai-assistant": "Novo AI assistant", "first-time-experience": "First-time experience", "logitech-g": "Logitech G audio mixer"}

def cap(s):
    return s[:1].upper() + s[1:]

def build():
    lines = ["# Placeholders", "",
             "Everything still missing from the case pages, by page. Written by `tools/cases.py`; do not edit by hand.",
             "Send the answers in any form. A page is published once all its required items are filled.", ""]
    for d in ("drafts", "work"):
        os.makedirs(os.path.join(ROOT, d), exist_ok=True)
        for f in os.listdir(os.path.join(ROOT, d)):
            if f.endswith(".html"): os.remove(os.path.join(ROOT, d, f))
    state = {}
    for c in CASES:
        found = blanks(text_of(c)); req = [b for b in found if not is_optional(b[0])]
        state[c["slug"]] = c["draft"] or bool(req) or bool(c.get("hold"))
    for i, c in enumerate(CASES):
        found = blanks(text_of(c)); req = [b for b in found if not is_optional(b[0])]
        draft = state[c["slug"]]
        same = [x for x in CASES if state[x["slug"]] == draft and x is not c] or [c]
        nxt = same[(same.index(CASES[(i + 1) % len(CASES)]) if CASES[(i + 1) % len(CASES)] in same else 0)]
        out = os.path.join(ROOT, "drafts" if draft else "work", c["slug"] + ".html")
        open(out, "w").write(page(c, draft, len(found), len(req), {"slug": nxt["slug"], "short": SHORT[nxt["slug"]]}))
        where = ("drafts/%s.html (draft, not linked)" if draft else "work/%s.html (published)") % c["slug"]
        lines += ["## %s" % SHORT[c["slug"]], "", "Page: `%s`. %d required, %d optional." % (where, len(req), len(found) - len(req)), ""] + (["On hold: " + c["hold"], ""] if c.get("hold") else [])
        for kind, items in (("Required", req), ("Optional", [b for b in found if is_optional(b[0])])):
            if items:
                lines += ["**%s**" % kind, ""] + ["- %s. Shape of the answer: %s" % (cap(w.replace("(optional) ", "").strip()), e) for w, e in items] + [""]
        print("%-24s %s  blanks: %d (%d required)" % (c["slug"], "draft    " if draft else "published", len(found), len(req)))
    open(os.path.join(ROOT, "PLACEHOLDERS.md"), "w").write("\n".join(lines).rstrip() + "\n")

# ---------------------------------------------------------------- the check
LINK = re.compile(r'(?:href|src)="([^"#?]+\.html)(?:[#?][^"]*)?"')

def check():
    seen, queue, bad = set(), ["index.html", "next.html"], []
    while queue:
        rel = os.path.normpath(queue.pop())
        if rel in seen or rel.startswith(".."): continue
        seen.add(rel)
        path = os.path.join(ROOT, rel)
        if not os.path.exists(path):
            bad.append("%s is linked but does not exist" % rel); continue
        text = open(path, encoding="utf-8").read()
        if rel.split(os.sep)[0] == "drafts": bad.append("%s is a draft and the site links to it" % rel)
        if "[[FILL:" in text: bad.append("%s holds %d blank(s)" % (rel, text.count("[[FILL:")))
        for m in LINK.finditer(text):
            if not re.match(r"[a-z]+:", m.group(1)): queue.append(os.path.join(os.path.dirname(rel), m.group(1)))
    for extra in ("llms.txt", "sitemap.xml"):
        p = os.path.join(ROOT, extra)
        if os.path.exists(p) and ("[[FILL:" in open(p).read() or "drafts/" in open(p).read()): bad.append("%s mentions a blank or a draft" % extra)
    print("check: %d page(s) reachable from the home page: %s" % (len(seen), ", ".join(sorted(seen))))
    for b in bad: print("  FAIL", b)
    print("check:", "failed" if bad else "passed, no blank or draft is reachable")
    return not bad

if __name__ == "__main__":
    if sys.argv[1:2] != ["check"]: build()
    sys.exit(0 if check() else 1)
