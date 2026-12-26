// Requirements nunchi single-file demo website tayaru chestundi.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const parseItems = t => String(t||'').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
  // price only when there is a separator, a rupee sign or "/-", so "iPhone 15" stays a name
  const m = l.match(/^(.*?)(?:\s*[-–:|=]\s*(?:₹|rs\.?)?|\s*(?:₹|\brs\.?))\s*([\d,]+)\s*(?:\/-)?$/i) || l.match(/^(.*?)\s+([\d,]+)\s*\/-$/);
  return m && m[1].trim() ? {n:m[1].trim(), p:+m[2].replace(/,/g,'')} : {n:l, p:0};
});
const waNumber = v => { const n = String(v||'').replace(/\D/g,'').replace(/^0+/,''); return n.length === 10 ? '91'+n : n; };
const validWa = v => /^91[6-9]\d{9}$/.test(waNumber(v));
const SKINS = {
  'Classic':'',
  'Dark luxe':'body{background:#0e0c0b;color:#f6efe4}.item{border-color:#ffffff26;background:#ffffff0a}h1,h2{font-family:Georgia,serif;text-transform:none}',
  'Bold pop':'.item,#bill{border:3px solid #111;box-shadow:6px 6px 0 #111;border-radius:8px}.btn{border-radius:8px;border:3px solid #111}h1{letter-spacing:-.03em;font-weight:900}'
};
const ink = hex => { const [r,g,b] = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)); return (r*299+g*587+b*114)/1000 > 140 ? '#15120f' : '#ffffff'; };

// [English, Telugu]
const TXT = {menu:['Choose what you like','మీకు నచ్చినవి ఎంచుకోండి'],sel:['Your selection','మీ ఎంపిక'],none:['Nothing added yet','ఇంకా ఏమీ ఎంచుకోలేదు'],picked:['selected','ఎంచుకున్నారు'],add:['+ Add','+ జోడించండి'],ask:['Ask price','ధర అడగండి'],why:['Why us','మమ్మల్నే ఎందుకు'],visit:['Visit us','మా చిరునామా'],gal:['Gallery','ఫోటోలు'],send:['Send on WhatsApp','WhatsApp లో పంపండి']};
function buildDemo(d){
  const mode = d.lang || 'English + Telugu';
  const L = k => mode === 'English' ? TXT[k][0] : mode === 'Telugu' ? TXT[k][1] : TXT[k][1]+' · '+TXT[k][0];
  const pics = (typeof PHOTOS !== 'undefined' ? PHOTOS : []);
  const gallery = pics.length ? `<section><h2>${L('gal')}</h2><div class="strips">${pics.map((u,i) => `<button class="${i?'':'open'}" style="background-image:url(${u})" aria-label="Photo ${i+1}"></button>`).join('')}</div></section>` : '';
  const t = TYPES[d.type] || TYPES.other;
  const [pri,bg,acc] = [d.primary,d.background,d.accent].map((c,i) => /^#[0-9a-f]{6}$/i.test(c) ? c : t.colors[i]);
  const items = parseItems(d.items), name = d.name || 'Your Business';
  const data = JSON.stringify({items, wa:validWa(d.whatsapp)?waNumber(d.whatsapp):'', name, none:L('none'), picked:L('picked')}).replace(/</g,'\\u003c');
  const cards = items.length ? items.map((x,i) => `<button class="item" data-i="${i}"><i>${esc(x.n.charAt(0))}</i><b>${esc(x.n)}</b><span>${x.p?'₹'+x.p:L('ask')}</span><em>${L('add')}</em></button>`).join('') : '<p>Add items in req_Collector to see them here.</p>';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(name)}</title><style>
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}body{font:16px/1.6 system-ui,'Noto Sans Telugu',sans-serif;background:${bg};color:${ink(bg)};padding-bottom:50px;overflow-x:hidden}
.hero{background:${pri};color:${ink(pri)};padding:60px 22px;text-align:center}h1{font-size:clamp(2.2rem,9vw,4.5rem);line-height:1.1;text-transform:uppercase}
.plate{width:220px;height:220px;margin:28px auto;border-radius:50%;border:10px solid ${acc};background:conic-gradient(${acc} 0 25%,${bg} 0 50%,${acc} 0 75%,${bg} 0);animation:spin 24s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.btn{display:inline-block;border:0;border-radius:99px;padding:13px 28px;background:${acc};color:${ink(acc)};font:700 1rem system-ui;text-decoration:none;cursor:pointer}
section{padding:46px 18px;max-width:1000px;margin:auto}h2{font-size:1.9rem;margin-bottom:18px;text-align:center}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.item{display:grid;gap:6px;justify-items:center;padding:16px;border-radius:18px;border:2px solid ${pri}33;background:transparent;color:inherit;font:inherit;cursor:pointer;transition:transform .2s}.item:hover{transform:translateY(-5px)}
.item i{width:70px;height:70px;border-radius:50%;display:grid;place-items:center;background:${pri};color:${ink(pri)};font:700 1.8rem system-ui}.item em{font-style:normal;font-weight:700}
#bill{background:${pri};color:${ink(pri)};border-radius:22px;padding:22px;text-align:center}#bill li{list-style:none;display:flex;justify-content:space-between;border-bottom:1px dashed ${ink(pri)}55;padding:6px 0}#bill li button{background:none;border:0;color:inherit;cursor:pointer}
.info{text-align:center;white-space:pre-line}.tick{position:fixed;bottom:0;left:0;right:0;background:${acc};color:${ink(acc)};overflow:hidden;white-space:nowrap;padding:8px}.tick span{display:inline-block;padding-left:100%;animation:run 18s linear infinite;font-weight:700}@keyframes run{to{transform:translateX(-100%)}}
.strips{display:flex;gap:8px;height:320px}.strips button{flex:1;border:0;border-radius:16px;background:center/cover;transition:flex .4s;cursor:pointer}.strips button.open{flex:5}
${SKINS[d.skin]||''}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.tick span{padding:0}}
</style></head><body>
<header class="hero"><p>${esc(d.city)}</p><h1>${esc(name)}</h1><p>${esc(d.tagline || t.label)}</p><div class="plate" aria-hidden="true"></div><a class="btn" href="#menu">${esc(t.cta)}</a></header>
<section id="menu"><h2>${L('menu')}</h2><div class="grid">${cards}</div></section>
<section><div id="bill"><h2>${L('sel')}</h2><ul id="list"></ul><h3 id="total">${L('none')}</h3><br><button class="btn" id="go">${L('send')}</button><p id="note"></p></div></section>
${gallery}
${d.usp ? `<section class="info"><h2>${L('why')}</h2><p>${esc(d.usp)}</p></section>` : ''}
<section class="info"><h2>${L('visit')}</h2><p>${esc([d.address,d.timings,d.phone].filter(Boolean).join('\n') || 'Address and timings go here')}</p></section>
<div class="tick"><span>${esc([name,d.timings,d.offer].filter(Boolean).join('  •  '))}</span></div>
<script>const D=${data},S=[];const q=s=>document.querySelector(s);
function draw(){q('#list').textContent='';let sum=0;S.forEach((i,k)=>{const x=D.items[i];sum+=x.p;const li=document.createElement('li'),a=document.createElement('span'),b=document.createElement('button');a.textContent=x.n+(x.p?' ₹'+x.p:'');b.textContent='✕';b.onclick=()=>{S.splice(k,1);draw()};li.append(a,b);q('#list').append(li)});q('#total').textContent=S.length?S.length+' '+D.picked+' · ₹'+sum:D.none}
document.querySelectorAll('.item').forEach(b=>b.onclick=()=>{S.push(+b.dataset.i);draw()});
document.querySelectorAll('.strips button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.strips button').forEach(x=>x.classList.toggle('open',x===b))});
q('#go').onclick=()=>{if(!D.wa){q('#note').textContent='WhatsApp number not added yet.';return}window.open('https://wa.me/'+D.wa+'?text='+encodeURIComponent('Hi '+D.name+': '+S.map(i=>D.items[i].n).join(', ')),'_blank','noopener')};
<\/script></body></html>`;
}
