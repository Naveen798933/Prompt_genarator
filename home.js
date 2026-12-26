const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const anim = !still && window.gsap && window.ScrollTrigger;
let te = false, ctx;

$$('[data-brand]').forEach(e => e.textContent = SITE.brand);
$$('[data-city]').forEach(e => e.textContent = SITE.city);
$('#year').textContent = new Date().getFullYear();
$('#direct').textContent = [SITE.phone, SITE.email].filter(Boolean).join(' · ');
$('.band.a p').textContent = 'WEBSITES ✦ ONLINE ORDERS ✦ BILLING ✦ BOOKING ✦ '.repeat(4);
$('.band.b p').textContent = 'కిరాణా ✦ రెస్టారెంట్ ✦ సెలూన్ ✦ క్లినిక్ ✦ కోచింగ్ ✦ '.repeat(4);

$$('[data-te]').forEach(e => e.dataset.en = e.textContent);
$$('[data-te-ph]').forEach(e => e.dataset.enPh = e.placeholder);
// "*word*" = gradient highlight. Words are wrapped so they can slide in.
function split(el, text){
  let hl = false; el.textContent = '';
  text.split(' ').forEach(word => {
    const open = word.startsWith('*'), close = /\*[.,]?$/.test(word);
    if (open) hl = true;
    const o = document.createElement('span'), i = document.createElement('span');
    o.className = hl ? 'w hl' : 'w'; i.textContent = word.replace(/\*/g,''); o.append(i); el.append(o, ' ');
    if (close) hl = false;
  });
}

function animate(){
  if (!anim) return;
  ctx?.revert();
  ctx = gsap.context(() => {
    gsap.from('.hero h1 .w>span', {yPercent:110, duration:.9, ease:'power4.out', stagger:.07, delay:.15});
    gsap.from('.hero .pill,.hero .lead,.hero .cta', {y:40, opacity:0, duration:.8, stagger:.12, delay:.35});
    gsap.from('.browser', {y:120, opacity:0, rotateY:-45, duration:1.2, ease:'power3.out', delay:.3});
    gsap.from('.float', {scale:0, duration:.6, ease:'back.out(2)', stagger:.2, delay:1});
    gsap.to('.stage', {y:-90, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
    gsap.fromTo('.band.a p', {xPercent:0}, {xPercent:-30, ease:'none', scrollTrigger:{trigger:'.bands', start:'top bottom', end:'bottom top', scrub:.5}});
    gsap.fromTo('.band.b p', {xPercent:-30}, {xPercent:0, ease:'none', scrollTrigger:{trigger:'.bands', start:'top bottom', end:'bottom top', scrub:.5}});
    gsap.from('.statement .w', {opacity:.1, stagger:.1, ease:'none', scrollTrigger:{trigger:'.statement', start:'top 75%', end:'bottom 70%', scrub:true}});
    const rail = $('.rail'), dist = () => Math.max(0, rail.scrollWidth - rail.parentElement.clientWidth * .88);
    gsap.to(rail, {x:() => -dist(), ease:'none', scrollTrigger:{trigger:'#work', start:'top top', end:() => '+=' + dist()*1.2, pin:true, scrub:.6, invalidateOnRefresh:true, anticipatePin:1}});
    $$('h2[data-split]').forEach(h => gsap.from(h.querySelectorAll('.w>span'), {yPercent:110, duration:.8, ease:'power4.out', stagger:.08, scrollTrigger:{trigger:h, start:'top 85%'}}));
    $$('.stack article').forEach((c,i,all) => { if (i < all.length-1) gsap.to(c, {scale:.9, ease:'none', scrollTrigger:{trigger:all[i+1], start:'top 85%', end:'top 20%', scrub:true}}); });
    gsap.from('.track>i', {scaleY:0, ease:'none', scrollTrigger:{trigger:'.track', start:'top 70%', end:'bottom 60%', scrub:true}});
    $$('.step').forEach(s => gsap.from(s, {x:60, opacity:0, duration:.6, scrollTrigger:{trigger:s, start:'top 80%'}}));
    gsap.from('.panel', {scale:.85, borderRadius:120, ease:'none', scrollTrigger:{trigger:'#contact', start:'top bottom', end:'top 30%', scrub:true}});
    gsap.from('.giant', {letterSpacing:'.3em', opacity:0, ease:'none', scrollTrigger:{trigger:'footer', start:'top bottom', end:'bottom bottom', scrub:true}});
  });
  // pinned section changes page height, so later triggers must be measured again
  ScrollTrigger.sort(); ScrollTrigger.refresh();
}

function language(){
  $$('[data-te]').forEach(e => { const t = te ? e.dataset.te : e.dataset.en; e.hasAttribute('data-split') ? split(e,t) : e.textContent = t; });
  $$('[data-te-ph]').forEach(e => e.placeholder = te ? e.dataset.tePh : e.dataset.enPh);
  // textContent of split headings loses the * markers, so keep the originals
  document.documentElement.lang = te ? 'te' : 'en';
  $('#lang').textContent = te ? 'English' : 'తెలుగు';
}
$$('[data-split]').forEach(e => e.dataset.en = e.textContent);
if (anim) gsap.registerPlugin(ScrollTrigger);
language(); animate();
$('#lang').onclick = () => { ctx?.revert(); te = !te; language(); animate(); };

addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max ? scrollY/max : 0})`;
}, {passive:true});

if (!still && matchMedia('(pointer:fine)').matches) {
  addEventListener('pointermove', e => { const g = $('#glow'); g.style.opacity = 1; g.style.translate = `${e.clientX}px ${e.clientY}px`; });
  $$('.magnet').forEach(b => {
    b.onpointermove = e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX-r.left-r.width/2)*.2}px ${(e.clientY-r.top-r.height/2)*.3}px`; };
    b.onpointerleave = () => b.style.translate = '';
  });
}
$('#form').onsubmit = e => {
  e.preventDefault();
  const text = `Hi, I am ${$('#fName').value}. Business: ${$('#fBiz').value}. ${$('#fMsg').value}`;
  if (!SITE.whatsapp) { $('#note').textContent = 'WhatsApp number not set yet (add it in config.js).'; return; }
  window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
};
