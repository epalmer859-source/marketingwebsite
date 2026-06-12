const $=(s,p=document)=>p.querySelector(s);const $$=(s,p=document)=>[...p.querySelectorAll(s)];

const lifeData={
  gym:{num:'01',word:'SWEAT',tag:'TRAINING CONDITIONS',title:'Sweat, oil, friction, repeat.',body:'Training can mean heavy sweat, shared equipment, chin straps, tight clothing, and an unwillingness to wear anything greasy.',tags:['GYM-GOERS','ATHLETES','HELMETS','HEAT']},
  shaving:{num:'02',word:'SHAVE',tag:'GROOMING CONDITIONS',title:'A razor changes the equation.',body:'Frequent shaving adds mechanical stress and can overlap with visible redness, bumps, irritation, and an already acne-prone surface.',tags:['RAZORS','FRICTION','REDNESS','ROUTINE']},
  work:{num:'03',word:'GRIND',tag:'WORKING CONDITIONS',title:'Long shifts. Real exposure.',body:'Physical jobs can bring heat, sweat, work equipment, dust, helmets, and inconsistent opportunities to reset the skin.',tags:['LONG SHIFTS','HARD HATS','EQUIPMENT','OIL']},
  outdoors:{num:'04',word:'HEAT',tag:'ENVIRONMENTAL CONDITIONS',title:'Humidity tests every formula.',body:'Rich products can combine with sweat and surface oil to create visible shine, residue, discomfort, and poor routine compliance.',tags:['HUMIDITY','SUN','HATS','LOW SHINE']},
  social:{num:'05',word:'SEEN',tag:'APPEARANCE CONDITIONS',title:'Skin affects presentation.',body:'College, dating, photos, and everyday social life can make breakouts and visible shine feel impossible to ignore.',tags:['COLLEGE','DATING','PHOTOS','CONFIDENCE']}
};

const phaseData={
  one:{num:'01',chem:'2% + 3%',active:'SALICYLIC ACID + SULFUR',kicker:'CLEAR THE STARTING LINE',title:'Pore-focused cleansing without the macho burn.',description:'Oil-soluble salicylic acid supports pore exfoliation while sulfur adds oil-control, keratolytic, and acne-oriented antimicrobial support.',points:['Pore congestion','Dead-skin buildup','Surface oil + sweat','Routine-ready cleanse']},
  two:{num:'02',chem:'5%',active:'NIACINAMIDE + LIGHTWEIGHT HYDRATION',kicker:'SUPPORT WITHOUT THE SHINE',title:'Hydration designed for men who hate moisturizer.',description:'A fast-spreading, low-shine phase designed to support skin comfort and appearance without a thick, glossy, or sticky finish.',points:['Barrier support','Visible redness support','Oil-balance appearance','Matte or near-matte aim']},
  three:{num:'03',chem:'15%',active:'AZELAIC ACID',kicker:'THE FLAGSHIP LEAVE-ON',title:'One active. A wider field of support.',description:'Azelaic acid supports acne-prone conditions, visible inflammation and redness, uneven-looking tone, post-acne marks, and congestion.',points:['Acne-prone conditions','Visible redness','Post-acne marks','Overall surface clarity']}
};

const sellData={
  angles:`<div class="tool-grid">
    ${card('ANGLE 01','The active lifestyle gap','“Most skincare was not designed around a guy sweating under a helmet in humid weather. ASCEND was.”')}
    ${card('ANGLE 02','The moisturizer objection','“If you hate shiny, heavy moisturizer, Phase II was designed around exactly that problem.”')}
    ${card('ANGLE 03','The complete stack','“Four purposeful actives are distributed across three jobs: cleanse, hydrate, treat.”')}
    ${card('ANGLE 04','Acne-first specialization','“This is not a grooming brand with a face wash. The entire system starts with male acne.”')}
    ${card('ANGLE 05','The azelaic acid story','“15% azelaic acid gives ASCEND a serious flagship treatment story beyond familiar one-active systems.”')}
    ${card('ANGLE 06','Premium but fair','“Purposeful concentrations and a premium experience without pricing purely for maximum margin.”')}
  </div>`,
  scripts:`<div class="tool-grid">
    ${card('15-SECOND HOOK','For the gym guy','“Your skincare should survive your lifestyle. ASCEND is a three-phase acne system built around sweat, oil, friction, heat, and men who refuse to wear greasy products.”',true)}
    ${card('30-SECOND EXPLAINER','For the ingredient buyer','“ASCEND separates four core actives across three specific jobs: 2% salicylic acid plus 3% sulfur to cleanse, 5% niacinamide with lightweight hydration to support, and 15% azelaic acid to treat.”',true)}
    ${card('PERSONAL STORY','For creator content','“I kept seeing acne products made for everybody and routines that felt heavy or complicated. ASCEND stood out because it was designed around how active men actually live.”',true)}
    ${card('CTA','Simple close','“If sweat, oil, shaving, or greasy skincare keeps wrecking your routine, take a look at the ASCEND three-phase system.”',true)}
  </div>`,
  objections:`<div class="tool-grid">
    ${card('“WHY THREE PRODUCTS?”','Different jobs, less confusion','Each phase has one clear role: cleanse, hydrate and support, then treat. The system avoids asking one formula to do everything.')}
    ${card('“IS IT ONLY FOR TEENS?”','No. It is lifestyle-specific.','The core audience includes teenagers and college guys, but also athletes, workers, shavers, and adult men with oily or acne-prone skin.')}
    ${card('“WHY NOT BENZOYL PEROXIDE?”','Preference, not fear.','Benzoyl peroxide is established and effective for many users. ASCEND offers a broader active strategy for customers seeking a different routine.')}
    ${card('“WILL IT CURE MY ACNE?”','Never promise that.','No product can guarantee perfect skin or address every underlying cause. Keep the promise focused on seriousness, specialization, and purposeful design.')}
    ${card('“WHY PAY PREMIUM?”','Meaningful ingredients + total system','The value story is active concentration, formulation difficulty, sensory design, premium presentation, and a complete routine at a fair premium position.')}
  </div>`,
  claims:`<div class="claim-columns"><div class="claim-column yes"><h3>Use this language</h3><ul><li>Built specifically for modern men</li><li>Designed around sweat, oil, shaving, friction, heat, and humidity</li><li>Supports clearer-looking skin</li><li>Supports visible redness and post-acne marks</li><li>15% azelaic acid flagship treatment</li><li>Lightweight, low-shine design objective</li><li>Four core actives across three phases</li></ul></div><div class="claim-column no"><h3>Never publish this</h3><ul><li>Guaranteed to eliminate or cure acne</li><li>Prescription grade, FDA approved, or clinically proven without support</li><li>Guaranteed to work for every customer</li><li>All competitors are ineffective or intentionally overcharge</li><li>The first or only product without documented market research</li></ul></div></div>`,
  content:`<div class="content-builder"><div class="builder-controls"><p class="eyebrow">Build a content angle</p><label for="persona">Audience</label><select id="persona"><option value="gym">Gym-goer</option><option value="college">College guy</option><option value="shaver">Frequent shaver</option><option value="worker">Outdoor worker</option></select><label for="format">Format</label><select id="format"><option value="reel">15-second reel</option><option value="story">Story sequence</option><option value="caption">Caption</option></select><label for="focus">Focus</label><select id="focus"><option value="system">Three-phase system</option><option value="shine">Low-shine hydration</option><option value="azelaic">15% azelaic acid</option></select><button class="button primary" id="build-content" type="button">Generate angle →</button></div><div class="builder-preview"><p class="eyebrow">Draft preview</p><h3 id="draft-title">Your workout ends. The sweat doesn’t.</h3><p id="draft-body">Show the post-training reality, then introduce a routine designed around sweat, oil, and friction. Close on the three jobs: cleanse, hydrate, treat.</p><button class="button ghost copy-draft" type="button">Copy draft</button></div></div>`
};

function card(label,title,text,copy=false){return `<article class="tool-card"><span class="tool-label">${label}</span>${copy?`<button class="copy-btn" data-copy="${escapeAttr(text)}">COPY</button>`:''}<h3>${title}</h3><p>${text}</p></article>`}
function escapeAttr(s){return s.replaceAll('&','&amp;').replaceAll('"','&quot;')}
function setSell(key){$('#sell-workbench').innerHTML=sellData[key];bindCopies();if(key==='content')bindBuilder()}
function showToast(msg='Copied to clipboard'){$('#toast').textContent=msg;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),1800)}
function copyText(text){navigator.clipboard?.writeText(text).then(()=>showToast()).catch(()=>showToast('Select and copy the text'))}
function bindCopies(){$$('.copy-btn').forEach(b=>b.onclick=()=>copyText(b.dataset.copy));$('.copy-draft')?.addEventListener('click',()=>copyText(`${$('#draft-title').textContent}\n\n${$('#draft-body').textContent}`))}
function bindBuilder(){const options={gym:'Your workout ends. The sweat doesn’t.',college:'A serious routine that still fits between classes.',shaver:'If your razor and your breakouts keep meeting, start here.',worker:'Your skin works the same long shift you do.'};$('#build-content').onclick=()=>{const p=$('#persona').value,f=$('#format').value,x=$('#focus').value;$('#draft-title').textContent=options[p];const focus={system:'Introduce the three clear jobs: cleanse, hydrate, treat.',shine:'Lead with the frustration of thick, glossy moisturizer and the aim for lightweight, low-shine hydration.',azelaic:'Make 15% azelaic acid the hero, with accurate support language for visible redness, post-acne marks, and acne-prone skin.'}[x];$('#draft-body').textContent=`Create a ${f.replace('reel','reel').replace('story','story sequence')} from a real ${p} moment. ${focus} Close with: “Build a routine around your real life.”`;bindCopies()}}

$$('.lifestyle-tabs button').forEach(btn=>btn.addEventListener('click',()=>{const d=lifeData[btn.dataset.life];$$('.lifestyle-tabs button').forEach(x=>{x.classList.toggle('active',x===btn);x.setAttribute('aria-selected',x===btn)});$('.life-number').textContent=d.num;$('#life-word').textContent=d.word;$('#life-tag').textContent=d.tag;$('#life-title').textContent=d.title;$('#life-body').textContent=d.body;$('#life-tags').innerHTML=d.tags.map(t=>`<span>${t}</span>`).join('')}));

$$('.phase-tabs button').forEach(btn=>btn.addEventListener('click',()=>{const d=phaseData[btn.dataset.phase];$$('.phase-tabs button').forEach(x=>{x.classList.toggle('active',x===btn);x.setAttribute('aria-selected',x===btn)});$('#phase-num').textContent=d.num;$('#phase-chem').textContent=d.chem;$('#phase-active').textContent=d.active;$('#phase-kicker').textContent=d.kicker;$('#phase-title').textContent=d.title;$('#phase-description').textContent=d.description;$('#phase-points').innerHTML=d.points.map(x=>`<span>${x}</span>`).join('')}));

$$('.active-card').forEach(card=>card.addEventListener('click',()=>{$$('.active-card').forEach(c=>c.classList.remove('selected'));card.classList.add('selected');$('#active-tooltip').textContent=card.dataset.active}));

$$('.compare-toggle button').forEach(btn=>btn.addEventListener('click',()=>{$$('.compare-toggle button').forEach(x=>x.classList.toggle('active',x===btn));$('#compare-copy').innerHTML=btn.dataset.compare==='ascend'?'<strong>15% azelaic acid goes beyond the breakout.</strong><p>ASCEND supports acne-prone conditions alongside visible redness, inflammation, congestion, uneven-looking tone, and post-acne marks, without the fabric-bleaching issue associated with benzoyl peroxide.</p>':'<strong>A familiar, established acne active.</strong><p>Benzoyl peroxide offers strong antimicrobial action and fast results for some users. Some users also experience dryness, peeling, irritation, redness, stinging, and bleached fabrics. ASCEND chose a different flagship strategy.</p>'}));

$('.accordion-trigger').addEventListener('click',e=>{const open=$('.accordion-content').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',open);$('b',e.currentTarget).textContent=open?'−':'+'});
$$('.sell-tabs button').forEach(btn=>btn.addEventListener('click',()=>{$$('.sell-tabs button').forEach(x=>x.classList.toggle('active',x===btn));setSell(btn.dataset.sell)}));setSell('angles');

$('#two-minute').addEventListener('click',()=>{$('#two-minute-panel').classList.add('open');$('#two-minute-panel').setAttribute('aria-hidden','false')});$('.panel-close').addEventListener('click',()=>{$('#two-minute-panel').classList.remove('open');$('#two-minute-panel').setAttribute('aria-hidden','true')});$$('#two-minute-panel a').forEach(a=>a.addEventListener('click',()=>$('#two-minute-panel').classList.remove('open')));

$('.menu-toggle').addEventListener('click',e=>{const open=$('.nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',open)});$$('.nav a').forEach(a=>a.addEventListener('click',()=>$('.nav').classList.remove('open')));

const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});$$('.reveal').forEach(el=>revealObserver.observe(el));
const sections=$$('.section'),navLinks=$$('.nav a');
const guideObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const idx=sections.indexOf(e.target),total=sections.length;navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${e.target.id}`));$('#progress-number').textContent=`${String(idx+1).padStart(2,'0')} / ${String(total).padStart(2,'0')}`;$('#progress-fill').style.height=`${((idx+1)/total)*100}%`}}),{rootMargin:'-25% 0px -65% 0px',threshold:0});sections.forEach(s=>guideObserver.observe(s));
