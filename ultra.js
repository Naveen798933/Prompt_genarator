// Ultra prompt: the AI plans, builds, scores itself and fixes before answering.
// [visitor's situation, doubts to answer on the page]
const JOURNEY = {
 restaurant:['Hungry and deciding in under a minute, usually on a phone','Is it tasty? What does it cost? Is it open now? How far is it?'],
 grocery:['Wants to reorder household items without a long walk or queue','Is it in stock? What is the delivery charge and time? How do I pay?'],
 salon:['Planning around a free slot or an occasion','Price? How long will it take? Is it clean? Who will do it?'],
 clinic:['Worried about their own or a family member\'s health','Is the right doctor available? When? How do I reach there quickly?'],
 coaching:['A parent or student comparing two or three institutes','Who teaches? What are fees and timings? Can I try a class?'],
 other:['Comparing a few local options on a phone','Can they do what I need? What will it cost? Can I trust them?']
};
function ultra(d){
  const t = TYPES[d.type], [p,b,a] = colors(d), [who,doubts] = JOURNEY[d.type] || JOURNEY.other;
  return `<role>
You are both the creative director and the senior front-end engineer for this project. The owner will judge it on their own phone, and their customers will use it to decide whether to contact them.
</role>

<client_brief>
${facts(d)}
</client_brief>

<visitor>
Situation: ${who}.
Doubts the page must answer, in this order: ${doubts}
Primary action: "${t.cta}". Keep it reachable with one thumb on every screen.
</visitor>

<design_direction>
Mood: ${d.mood || t.mood}. Style: ${d.skin || 'Classic'}.
Colours: primary ${p}, background ${b}, accent ${a}. Adjust shades only as needed for WCAG AA contrast.
The design must come from this business (its products, place and language). Test: if the name could be swapped for any other business and the page still made sense, redesign it.
Avoid template habits: centred gradient hero, three identical icon cards, emoji as artwork, filler slogans, animation on everything.
</design_direction>

<signature_moment>
${t.signature}. Specify its empty, active, full and error states. It must work by touch and keyboard, and the page must stay useful if it fails.
</signature_moment>

<sections>
${t.sections.map((s,i) => `${i+1}. ${s}`).join('\n')}
For each: state which visitor doubt it answers, its layout at 360px and 1440px, and its one action. Remove a section that answers nothing.
</sections>

<features>
${feats(d).map(f => '- '+f).join('\n')}
</features>

<copywriting>
Short, specific, spoken-style lines in ${d.lang || 'English + Telugu'}. Telugu must read as natural speech, not word-for-word translation. No "welcome to our website".
</copywriting>

<engineering>
HTML, CSS and vanilla JavaScript, static hosting on Vercel, no build step. All business content in data.js. Initial load under 1 MB excluding photos, images compressed and lazy-loaded, no layout shift. Handle long item names, missing prices, missing photos and JavaScript errors.
</engineering>

<honesty>
Use only facts from the brief. No invented reviews, ratings, awards, numbers or prices. ${AVOID[d.type] ? 'Also avoid: ' + AVOID[d.type] + '.' : ''} Mark every placeholder visibly.
</honesty>

<process>
Work in this order and show each step:
1. List missing facts. Ask at most 5 questions that would change the design; if unanswered, state your assumptions and continue.
2. Sketch 3 different directions in 3 lines each. Pick one and say why.
3. Build complete files with no omitted parts.
4. Score your own work from 1 to 10 on: clarity in 5 seconds, originality, mobile ease, signature moment, readability, speed, honesty.
5. Fix every score below 9, then score again. Report anything you could not test instead of claiming it passes.
</process>

<done_when>
- A first-time visitor can find price, location and "${t.cta}" without help
- No horizontal page scroll at 360px; all touch targets at least 44px
- Every button and link does something real
- Reduced-motion and keyboard users can do everything
</done_when>`;
}
