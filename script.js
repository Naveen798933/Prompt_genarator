const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let te = false, demo = 'shop';

$$('[data-brand]').forEach(e => e.textContent = SITE.brand);
$$('[data-city]').forEach(e => e.textContent = SITE.city);
$('#year').textContent = new Date().getFullYear();
$('#direct').textContent = [SITE.phone, SITE.email].filter(Boolean).join(' · ');

const demos = {
  shop:  {icon:'🛒', bg:'#0f3d2e', en:['Your Kirana Store','Fresh items at your door',['Rice & dals','Vegetables','Daily essentials'],'Order now'], te:['మీ కిరాణా షాప్','ఇంటి వద్దకే సరుకులు',['బియ్యం & పప్పులు','కూరగాయలు','నిత్యావసరాలు'],'ఆర్డర్ చేయండి']},
  food:  {icon:'🍛', bg:'#5a1e12', en:['Your Restaurant','Hot food, quick pickup',['Biryani','Meals','Tiffins'],'View menu'], te:['మీ రెస్టారెంట్','వేడి భోజనం సిద్ధం',['బిర్యానీ','భోజనం','టిఫిన్స్'],'మెనూ చూడండి']},
  salon: {icon:'💇', bg:'#4a1942', en:['Your Salon','Skip the waiting',['Haircut','Facial','Bridal'],'Book a slot'], te:['మీ సెలూన్','వేచి ఉండక్కర్లేదు',['హెయిర్ కట్','ఫేషియల్','బ్రైడల్'],'స్లాట్ బుక్ చేయండి']},
  clinic:{icon:'🩺', bg:'#0c3a5b', en:['Your Clinic','Easy appointments',['Consultation','Follow-up','Timings'],'Book visit'], te:['మీ క్లినిక్','సులభంగా అపాయింట్‌మెంట్',['కన్సల్టేషన్','ఫాలో-అప్','సమయాలు'],'విజిట్ బుక్ చేయండి']}
};
function drawDemo(){
  const d = demos[demo], [n,l,list,b] = d[te?'te':'en'];
  $('#dIcon').textContent = d.icon; $('#dName').textContent = n; $('#dLine').textContent = l; $('#dBtn').textContent = b;
  $('#dList').innerHTML = list.map(x => `<li>${x}</li>`).join('');
  $('.screen').style.setProperty('--bg2', d.bg);
}
$$('.tabs button').forEach(b => b.onclick = () => {
  demo = b.dataset.demo; $$('.tabs button').forEach(x => x.classList.toggle('on', x === b)); drawDemo();
});
drawDemo();

$$('[data-te]').forEach(e => e.dataset.en = e.innerHTML);
$$('[data-te-ph]').forEach(e => e.dataset.enPh = e.placeholder);
$('#lang').onclick = () => {
  te = !te; document.documentElement.lang = te ? 'te' : 'en';
  $$('[data-te]').forEach(e => e.innerHTML = te ? e.dataset.te : e.dataset.en);
  $$('[data-te-ph]').forEach(e => e.placeholder = te ? e.dataset.tePh : e.dataset.enPh);
  $('#lang').textContent = te ? 'English' : 'తెలుగు'; drawDemo();
};

$('#form').onsubmit = e => {
  e.preventDefault();
  const text = `Hi, I am ${$('#fName').value}. Business: ${$('#fBiz').value}. ${$('#fMsg').value}`;
  if (!SITE.whatsapp) { $('#note').textContent = 'WhatsApp number not set yet (add it in config.js).'; return; }
  window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
};

if (!still) $$('.tilt').forEach(c => {
  c.onpointermove = e => { const r = c.getBoundingClientRect();
    c.style.transform = `perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg)`; };
  c.onpointerleave = () => c.style.transform = '';
});

const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && x.target.classList.add('show')), {threshold:.1});
$$('section:not(.hero):not(#story) > *').forEach(e => { if (!e.classList.contains('tilt')) { e.classList.add('reveal'); io.observe(e); } });

// 3D rotating dot globe (no libraries)
const cv = $('#globe'), g = cv.getContext('2d'), N = 650;
const pts = Array.from({length:N}, (_,i) => { const y = 1-2*(i+.5)/N, r = Math.sqrt(1-y*y), a = i*2.39996; return [Math.cos(a)*r, y, Math.sin(a)*r]; });
let w, h, t = 0, mx = 0;
function size(){ const d = Math.min(devicePixelRatio||1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w*d; cv.height = h*d; g.setTransform(d,0,0,d,0,0); }
function frame(){
  g.clearRect(0,0,w,h);
  const R = Math.min(w,h)*.38, cx = w > 800 ? w*.73 : w*.5, cy = h*.52;
  t += .003; const a = t + mx;
  for (const [x,y,z] of pts) {
    const X = x*Math.cos(a)-z*Math.sin(a), Z = x*Math.sin(a)+z*Math.cos(a), s = 2.4/(2.4-Z);
    g.fillStyle = `hsla(${200+y*60},90%,65%,${.2+(Z+1)*.4})`;
    g.beginPath(); g.arc(cx+X*R*s, cy+y*R*s, 1.6*s, 0, 7); g.fill();
  }
  if (!still) requestAnimationFrame(frame);
}
addEventListener('resize', () => { size(); if (still) frame(); });
addEventListener('pointermove', e => mx = (e.clientX/innerWidth-.5)*.8);
size(); frame();
