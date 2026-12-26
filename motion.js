// Scroll story, animated illustrations, progress bar. Real photos vachaka SCENES badulu <img> pettavachu.
const svg = (label, body) => `<svg viewBox="0 0 320 260" role="img" aria-label="${label}">${body}</svg>`;
const phone = inner => `<rect x="95" y="18" width="130" height="224" rx="22" fill="#1b2340" stroke="#4b5890" stroke-width="3"/><rect x="104" y="32" width="112" height="196" rx="12" fill="#f4f6ff"/>${inner}`;
const bar = (x,y,w,c,d=0) => `<rect class="grow" style="animation-delay:${d}s" x="${x}" y="${y}" width="${w}" height="12" rx="6" fill="${c}"/>`;
const SCENES = [
 svg('A customer searching on a map', `<g stroke="#2c3768" stroke-width="10" fill="none"><path d="M0 70H320M0 180H320M80 0V260M230 0V260"/></g><path class="dash" d="M40 220Q110 190 100 130T220 80" stroke="#22d3ee" stroke-width="5" fill="none" stroke-dasharray="10 9"/><g class="bob"><path d="M220 30c-22 0-36 16-36 34 0 26 36 56 36 56s36-30 36-56c0-18-14-34-36-34z" fill="#fb7185"/><circle cx="220" cy="64" r="13" fill="#fff"/></g><circle class="ping" cx="40" cy="220" r="14" fill="#22d3ee"/><circle cx="40" cy="220" r="9" fill="#fff"/>`),
 svg('Your shop website on a phone', phone(`<rect x="112" y="40" width="96" height="58" rx="8" fill="#8b5cf6"/><path d="M118 56h84l-6-12h-72z" fill="#fbbf24"/><rect x="132" y="64" width="56" height="34" fill="#fff"/><rect x="152" y="74" width="16" height="24" fill="#8b5cf6"/>${bar(112,110,96,'#1b2340',0)}${bar(112,130,70,'#a7b0d0',.15)}<g class="pop"><rect x="112" y="154" width="44" height="40" rx="8" fill="#fde68a"/><rect x="164" y="154" width="44" height="40" rx="8" fill="#a5f3fc"/></g>${bar(122,204,76,'#22c55e',.4)}`)+`<g class="bob"><circle cx="52" cy="90" r="24" fill="#fbbf24"/><text x="52" y="99" font-size="26" text-anchor="middle">★</text></g>`),
 svg('An order arriving as a chat message', phone(`<rect x="104" y="32" width="112" height="30" fill="#128c4b"/><g class="msg"><rect x="128" y="76" width="80" height="44" rx="10" fill="#d9fdd3"/>${bar(136,86,60,'#3f6b4b')}${bar(136,104,38,'#7aa386')}</g><g class="msg" style="animation-delay:.9s"><rect x="112" y="134" width="74" height="32" rx="10" fill="#fff" stroke="#d5d9ea"/>${bar(120,144,54,'#8a92b5')}</g><g class="msg" style="animation-delay:1.8s"><circle cx="190" cy="196" r="17" fill="#22c55e"/><path d="M182 196l6 6 11-13" stroke="#fff" stroke-width="4" fill="none"/></g>`)+`<g class="bob"><circle cx="262" cy="70" r="26" fill="#fb7185"/><text x="262" y="79" font-size="26" text-anchor="middle" fill="#fff">1</text></g>`),
 svg('A sales chart growing on a screen', `<rect x="36" y="34" width="248" height="168" rx="14" fill="#111830" stroke="#4b5890" stroke-width="3"/><path d="M128 232h64l-10-30h-44z" fill="#4b5890"/>${[50,80,66,108,132].map((h,i)=>`<rect class="rise" style="animation-delay:${i*.15}s" x="${62+i*42}" y="${180-h}" width="28" height="${h}" rx="6" fill="${i%2?'#8b5cf6':'#22d3ee'}"/>`).join('')}<path class="dash" d="M70 120L116 92L158 102L200 70L244 50" stroke="#fbbf24" stroke-width="4" fill="none" stroke-dasharray="10 9"/>`)
];
const art = document.querySelector('#art'), steps = [...document.querySelectorAll('.scene')];
let shown = -1;
function show(i){ if (i === shown) return; shown = i; art.innerHTML = SCENES[i]; steps.forEach((s,k) => s.classList.toggle('on', k === i)); }
function onScroll(){
  const max = document.documentElement.scrollHeight - innerHeight;
  document.querySelector('#progress').style.scale = `${max ? scrollY/max : 0} 1`;
  // the step closest to the reading line wins
  const line = innerHeight * .7;
  let best = 0, gap = Infinity;
  steps.forEach((s,i) => { const r = s.getBoundingClientRect(), d = Math.abs((r.top + r.bottom)/2 - line); if (d < gap) { gap = d; best = i; } });
  show(best);
}
addEventListener('scroll', onScroll, {passive:true});
addEventListener('resize', onScroll);
onScroll();
