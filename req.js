const $ = s => document.querySelector(s);
const KEY = 'req_collector_v1';
let D = {}, step = 0, tab = 0;
const PHOTOS = []; // memory lo matrame
const CKEY = 'req_clients_v1';
let C = {};
try { C = JSON.parse(localStorage.getItem(CKEY)) || {}; } catch {}
try { D = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch {} };
document.querySelectorAll('[data-brand]').forEach(e => e.textContent = SITE.brand);

// [key, question, kind, hint/options]
const STEPS = [
 ['Business', [['type','Business type','type'],['name','Business name *'],['city','City / area *'],['whatsapp','WhatsApp number','text','91XXXXXXXXXX'],['phone','Phone to show']]],
 ['Goals', [['goal','Main goal','select',['Get orders','Get appointments / enquiries','Build trust and visibility','Show catalogue']],['audience','Who are the customers?','text','Ex: families, students, office staff'],['problem','What problem do you face now?','area'],['usp','Why should customers choose you?','area','Only true facts'],['compete','Websites you like','area','Links or names, and what you like']]],
 ['Content', [['tagline','Tagline'],['items','Items / services with price *','area','One per line. Ex: Chicken Biryani - 220'],['offer','Current offer'],['timings','Timings'],['address','Address','area']]],
 ['Deep dive', []],
 ['Style', [['skin','Design style','select',['Classic','Dark luxe','Bold pop']],['pics','Real photos (up to 6, for the demo)','photos'],['mood','Mood','text','Leave empty for our suggestion'],['primary','Main colour','color',0],['background','Background colour','color',1],['accent','Button colour','color',2],['lang','Languages','select',['English + Telugu','English','Telugu']],['photos','Photos available?','select',['Client will give real photos','Need a photo shoot','Use placeholders for now']],['logo','Logo available?','select',['Yes','No, design a text logo']]]],
 ['Features', [['features','Choose features','checks'],['extra','Anything else?','area'],['budget','Budget range','text'],['deadline','Needed by','text']]]
];

function render(){
  let [title, fields] = STEPS[step];
  if (title === 'Deep dive') fields = askFor(D.type || 'restaurant').map((q,i) => ['ask'+i, q, 'area']);
  const t = TYPES[D.type] || TYPES.restaurant;
  D.type ||= 'restaurant';
  $('#stepName').textContent = `Step ${step+1} of ${STEPS.length}: ${title}`;
  $('#bar').style.width = (step+1)/STEPS.length*100 + '%';
  $('#f').innerHTML = fields.map(([k,q,kind='text',h]) => {
    const v = esc(D[k] ?? '');
    if (kind === 'checks') return `<b>${q}</b><div class="checks">${t.features.map(x => `<label><input type="checkbox" value="${esc(x)}" ${(D.features||t.features.slice(0,3)).includes(x)?'checked':''}>${esc(x)}</label>`).join('')}</div>`;
    let el;
    if (kind === 'photos') return `<label>${q}<input type="file" id="pics" accept="image/*" multiple><small>${PHOTOS.length} added</small></label>`;
    if (kind === 'area') el = `<textarea name="${k}" rows="${k==='items'?6:2}" placeholder="${h||''}">${v}</textarea>`;
    else if (kind === 'type') el = `<select name="type">${Object.entries(TYPES).map(([id,x]) => `<option value="${id}" ${id===D.type?'selected':''}>${x.label}</option>`).join('')}</select>`;
    else if (kind === 'select') el = `<select name="${k}">${h.map(o => `<option ${o===D[k]?'selected':''}>${o}</option>`).join('')}</select>`;
    else if (kind === 'color') el = `<input type="color" name="${k}" value="${esc(D[k] || t.colors[h])}">`;
    else el = `<input name="${k}" value="${v}" placeholder="${h||''}">`;
    return `<label>${q}${el}</label>`;
  }).join('');
  if (title === 'Content') $('#f').insertAdjacentHTML('beforeend','<small id="priceNote"></small>');
  health();
  $('#back').hidden = step === 0;
  $('#next').textContent = step === STEPS.length-1 ? 'Generate' : 'Next';
}
function collect(){
  $('#f').querySelectorAll('[name]').forEach(e => {
    if (e.type === 'color' && !D[e.name] && e.value === e.defaultValue) return;
    D[e.name] = e.value.trim();
  });
  if ($('.checks')) D.features = [...document.querySelectorAll('.checks input:checked')].map(e => e.value);
  save();
}
$('#f').addEventListener('change', e => {
  if (e.target.name === 'type') { collect(); ['features','primary','background','accent','ask0','ask1','ask2'].forEach(k => delete D[k]); save(); render(); }
});
$('#f').onsubmit = e => e.preventDefault();

const or = (v, f='Not specified: ask the client before assuming') => v || f;
const colors = d => { const t = TYPES[d.type]; return [d.primary||t.colors[0], d.background||t.colors[1], d.accent||t.colors[2]]; };
const feats = d => d.features || TYPES[d.type].features.slice(0,3);
const facts = d => `Business: ${or(d.name)} (${TYPES[d.type].label}), ${or(d.city)}
Main goal: ${or(d.goal,'Get orders')}
Customers: ${or(d.audience)}
Current problem: ${or(d.problem)}
Why choose them: ${or(d.usp)}
Tagline: ${or(d.tagline,'Write 3 options and let the client pick')}
Offer: ${or(d.offer,'None. Do not invent one')}
Timings: ${or(d.timings)}
Address: ${or(d.address)}
Phone: ${or(d.phone)}
WhatsApp: ${or(d.whatsapp)}
Languages: ${or(d.lang,'English + Telugu')}
Photos: ${or(d.photos,'Client will give real photos')}
Logo: ${or(d.logo,'Yes')}
References liked: ${or(d.compete,'None given')}
Extra requests: ${or(d.extra,'None')}

Discovery answers:
${askFor(d.type).map((q,i) => `- ${q} ${or(d['ask'+i])}`).join('\n')}
Design style chosen: ${or(d.skin,'Classic')}

Items / services:
${parseItems(d.items).map(x => `- ${x.n}${x.p ? ' : ₹'+x.p : ''}`).join('\n') || '- Not provided'}`;

function master(d){
  const t = TYPES[d.type], [p,b,a] = colors(d);
  return `# ROLE
You are a senior creative developer and UX designer who builds award-level, fast, mobile-first websites for Indian local businesses.

# CLIENT BRIEF
${facts(d)}

# OBJECTIVE
Every screen must move a visitor towards: "${t.cta}". A first-time visitor on a mid-range Android phone should understand what this business offers and where it is within 5 seconds.

# DESIGN DIRECTION
Mood: ${d.mood || t.mood}. Original design made for this business, not a generic template.
Colours: primary ${p}, background ${b}, accent ${a}. Check text contrast (WCAG AA).
Type: one expressive display font for headings, one very readable body font, both with Telugu support if needed.
Spacing: 8px scale, generous whitespace, one radius system, soft layered shadows.

# SIGNATURE INTERACTION
${t.signature}. This is the memorable moment: build it first and make it work by touch and keyboard.

# SECTIONS, IN ORDER
${t.sections.map((s,i) => `${i+1}. ${s}: give it a clear heading, real content from the brief, one primary action, and its own entrance motion.`).join('\n')}

# LOCAL SEO
Use naturally, without stuffing: "${TYPES[d.type].label} in ${d.city||'[city]'}", "${d.name||'[name]'} ${d.city||''}", and the main items above.

# AVOID
${AVOID[d.type] || 'Claims that cannot be proved, and stock images presented as the real shop'}

# FEATURES
${feats(d).map(f => '- '+f).join('\n') || '- WhatsApp enquiry'}

# MOTION
Purposeful only. Animate transform and opacity. 200-600ms. Respect prefers-reduced-motion.

# TECH
HTML, CSS and vanilla JavaScript (GSAP allowed). No backend. Keep content in one data.js file so the owner's details are easy to edit. Static hosting on Netlify.

# QUALITY BAR
- Works from 360px wide with no horizontal page scroll
- Images lazy-loaded with width and height set
- Semantic HTML, alt text, visible focus, 44px touch targets
- Title, meta description, Open Graph and LocalBusiness structured data using only facts above
- Loads fast on 4G

# HONESTY RULES
Never invent reviews, ratings, awards, years, customer counts or prices. Show a labelled placeholder and list it at the end.

# DELIVERABLES
1. First: a short plan (layout, type, colours, signature interaction) and any questions.
2. Then: complete files, no "add rest here" comments.
3. Finally: test notes, a list of missing content, and steps to deploy.`;
}
const phases = d => { const t = TYPES[d.type]; return `PROMPT 1 - DESIGN
Using the brief I pasted, propose 3 clearly different design directions (layout, colours, fonts, hero idea). Do not write code yet.

PROMPT 2 - BUILD
Build direction [number]. Start with the hero and this: ${t.signature}. Give complete runnable files.

PROMPT 3 - POLISH
Act as a strict design critic. List the 10 weakest things on mobile and desktop, then fix them without removing features.

PROMPT 4 - QA
Test every button, form and link; check 360px, 768px and 1440px, keyboard use, contrast and speed. Fix what fails and show what you checked.

PROMPT 5 - HANDOVER
Write a simple owner guide (Telugu + English): how to change prices, photos, timings, and how to publish.`; };
function sheet(d){
  const miss = [['name','Business name'],['city','City'],['items','Items and prices'],['whatsapp','WhatsApp number'],['address','Address'],['timings','Timings'],['usp','Why choose you']].filter(([k]) => !d[k]).map(x => '- '+x[1]);
  return `REQUIREMENTS SHEET (please confirm)

${facts(d)}

Features:
${feats(d).map(f => '- '+f).join('\n')}

Budget: ${or(d.budget,'To be discussed')}
Needed by: ${or(d.deadline,'To be discussed')}

Still needed from you:
${miss.join('\n') || '- Nothing. Please confirm the above.'}`;
}
function quote(d){
  const r = SITE.rates || {}, f = feats(d), rs = n => n ? '₹' + n.toLocaleString('en-IN') : '₹ ______';
  return `QUOTATION (draft)
From: ${SITE.brand}
To: ${or(d.name,'______')}, ${d.city||''}
Date: ${new Date().toLocaleDateString('en-IN')}

Website design and setup: ${rs(r.base)}
${f.map(x => '- '+x+': '+rs(r.perFeature)).join('\n')}
Total: ${rs(r.base && r.perFeature ? r.base + r.perFeature*f.length : 0)}
Yearly care: ${rs(r.yearlyCare)}

Domain and paid services are billed as actuals.
Delivery: ${or(d.deadline,'______')}
Advance: ______   Balance on launch: ______`;
}
const CHECKS = [['name','business name'],['city','city'],['items','items and prices'],['whatsapp','valid WhatsApp number'],['audience','customers'],['usp','why choose you'],['timings','timings'],['address','address'],['ask0','discovery answers'],['problem','current problem']];
function health(){
  const miss = CHECKS.filter(([k]) => k === 'whatsapp' ? !validWa(D[k]) : !D[k]).map(x => x[1]);
  $('#score').textContent = `Brief quality: ${Math.round((1 - miss.length/CHECKS.length)*100)}%` + (miss.length ? ' · add ' + miss.slice(0,3).join(', ') : ' · ready');
  const note = $('#priceNote');
  if (note) { const x = parseItems(D.items), n = x.filter(i => !i.p).length; note.textContent = x.length ? `${x.length} items read, ${n} without price` : ''; }
}
function clientList(){
  $('#clients').innerHTML = '<option value="">Saved clients</option>' + Object.keys(C).map(n => `<option>${esc(n)}</option>`).join('');
}
function messages(d){
  const n = d.name || '______', me = SITE.owner;
  return `1) FIRST MESSAGE (English)
Hello, I am ${me}, I build websites for businesses in ${d.city || SITE.city}. I made a sample design for ${n}. May I show it to you? If you are not interested, just tell me and I will not message again.

2) మొదటి మెసేజ్ (తెలుగు)
నమస్తే, నా పేరు ${me}. నేను లోకల్ వ్యాపారాలకు వెబ్‌సైట్లు తయారు చేస్తాను. ${n} కోసం ఒక నమూనా డిజైన్ చేశాను. మీకు చూపించవచ్చా? ఆసక్తి లేకపోతే చెప్పండి, మళ్ళీ మెసేజ్ చేయను.

3) FOLLOW-UP (after 3 days, once)
Hello, just checking whether you had a chance to see the sample for ${n}. I can change anything you like.

4) DETAILS REQUEST
Thank you! Please send: menu or price list, 6 clear photos, logo if any, timings, address and WhatsApp number.

5) BEFORE LAUNCH
Please check all names, prices, timings and the phone number, and reply OK to publish.`;
}
const TABS = [['Master prompt',master,'master-prompt.txt'],['5 step prompts',phases,'step-prompts.txt'],['Client sheet',sheet,'requirements.txt'],['Demo website',buildDemo,'demo-website.html'],['Quote',quote,'quotation.txt'],['Messages',messages,'messages.txt'],['Ultra prompt',d => ultra(d),'ultra-prompt.txt']];
let current = '';
// link chivara #client pedithe client ki sheet, demo matrame
const CLIENT = location.hash === '#client';
if (CLIENT) { tab = 2; ['#clients','#keep','#import','#score'].forEach(x => $(x).hidden = true); }
function show(){
  current = TABS[tab][1](D);
  $('#tabs').innerHTML = TABS.map((x,i) => CLIENT && ![2,3].includes(i) ? '' : `<button type="button" class="chip ${i===tab?'on':''}" data-i="${i}">${x[0]}</button>`).join('');
  const isDemo = TABS[tab][1] === buildDemo;
  $('#text').hidden = isDemo; $('#demo').hidden = !isDemo;
  if (isDemo) $('#demo').srcdoc = current; else $('#text').textContent = current;
}
$('#tabs').onclick = e => { if (e.target.dataset.i) { tab = +e.target.dataset.i; show(); } };
$('#next').onclick = () => {
  collect();
  const need = [['name','business name'],['city','city'],['items','items / services']].find(([k]) => !D[k] && STEPS[step][1].some(f => f[0] === k));
  if (need) { $('#msg').textContent = 'Please enter ' + need[1] + '.'; return; }
  $('#msg').textContent = '';
  if (step < STEPS.length-1) { step++; render(); window.scrollTo(0,0); }
  else { $('#out').hidden = false; if (!CLIENT) tab = 6; show(); $('#out').scrollIntoView(); }
};
$('#back').onclick = () => { collect(); step--; $('#msg').textContent = ''; render(); };
function download(name, body){
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], {type:'text/plain;charset=utf-8'}));
  a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
$('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText(current); $('#msg').textContent = 'Copied.'; }
  catch { $('#msg').textContent = 'Copy blocked. Use Download instead.'; }
};
$('#dl').onclick = () => download(TABS[tab][2], current);
$('#json').onclick = () => download((D.name||'client').replace(/[^\p{L}\p{N}]+/gu,'-')+'.json', JSON.stringify(D,null,2));
// only the filled details, so the message stays short enough for email apps
function summary(d){
  const rows = [['Business','name'],['Type','type'],['City','city'],['WhatsApp','whatsapp'],['Phone','phone'],['Goal','goal'],['Customers','audience'],['Problem','problem'],['Why choose us','usp'],['Liked websites','compete'],['Tagline','tagline'],['Items','items'],['Offer','offer'],['Timings','timings'],['Address','address'],['Style','skin'],['Languages','lang'],['Photos','photos'],['Logo','logo'],['Extra','extra'],['Budget','budget'],['Needed by','deadline']]
    .filter(([,k]) => d[k]).map(([q,k]) => `${q}: ${k === 'type' ? TYPES[d.type].label : d[k]}`);
  askFor(d.type).forEach((q,i) => { if (d['ask'+i]) rows.push(`${q} ${d['ask'+i]}`); });
  return `Hello ${SITE.owner}, here are my website requirements.\n\n${rows.join('\n')}\nFeatures: ${feats(d).join(', ')}`;
}
['send','mail'].forEach(id => $('#'+id).onclick = () =>
  sendDetails(id === 'send' ? 'wa' : 'mail', `Website requirements: ${D.name || 'new client'}`, summary(D), $('#msg')));
$('#reset').onclick = () => {
  if ($('#reset').textContent !== 'Tap again to clear') { $('#reset').textContent = 'Tap again to clear'; return; }
  D = {}; PHOTOS.length = 0; save(); step = 0; $('#out').hidden = true; $('#reset').textContent = 'New client'; render();
};
$('#import').onclick = () => $('#file').click();
$('#file').onchange = async e => {
  try {
    const x = JSON.parse(await e.target.files[0].text()), clean = {};
    for (const [k,v] of Object.entries(x)) if (typeof v === 'string') clean[k] = v;
    if (Array.isArray(x.features)) clean.features = x.features.filter(f => typeof f === 'string');
    if (!Object.hasOwn(TYPES, clean.type)) clean.type = 'restaurant';
    D = clean; PHOTOS.length = 0; save(); step = 0; $('#out').hidden = true; render(); $('#msg').textContent = 'Client file loaded.';
  } catch { $('#msg').textContent = 'That file could not be read.'; }
  e.target.value = '';
};
if (D.type && !Object.hasOwn(TYPES, D.type)) D.type = 'restaurant';
render();

$('#f').addEventListener('input', () => { collect(); health(); });
$('#f').addEventListener('change', async e => {
  if (e.target.id !== 'pics') return;
  PHOTOS.length = 0; let bad = 0;
  for (const file of [...e.target.files].slice(0,6)) {
    try {
      const im = await createImageBitmap(file), k = Math.min(1, 900/Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = im.width*k; c.height = im.height*k; c.getContext('2d').drawImage(im,0,0,c.width,c.height);
      PHOTOS.push(c.toDataURL('image/jpeg',.8));
    } catch { bad++; }
  }
  render(); $('#msg').textContent = bad ? bad + ' photo(s) could not be read.' : '';
});
$('#keep').onclick = () => {
  collect(); if (!D.name) { $('#msg').textContent = 'Enter the business name first.'; return; }
  C[D.name + (D.city ? ' · ' + D.city : '')] = {...D};
  try { localStorage.setItem(CKEY, JSON.stringify(C)); $('#msg').textContent = 'Saved on this device.'; } catch { $('#msg').textContent = 'Could not save here. Use Save client file.'; }
  clientList();
};
$('#clients').onchange = e => {
  if (!C[e.target.value]) return;
  D = {...C[e.target.value]}; PHOTOS.length = 0; save(); step = 0; $('#out').hidden = true; render();
};
clientList();
