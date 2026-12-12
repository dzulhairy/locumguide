const reviewed = "5 October 2026";
const categories = ["All","Respiratory","ENT","Eye","Dental","Dermatology","Paediatrics","GI","GU","O&G","Sexual health","MSK","Neurology","Endocrine","Infection","Emergency","Occupational Health"];
let activeCategory = "All";
const cases = window.LOCUM_CASES || [];
const caseTools = {
  "pharyngitis":[["prednisolone-sore-throat","Prednisolone — severe sore throat (STAT)"]],
  "influenza":[["oseltamivir","Oseltamivir"],["paracetamol","Paracetamol"]],
  "cap":[["amoxicillin-high","High-dose amoxicillin"]],
  "aeba-paediatric":[["aeba-bundle","AEBA bundle"],["prednisolone-asthma","Prednisolone"],["salbutamol-neb","Salbutamol neb"]],
  "aom":[["amoxicillin-high","High-dose amoxicillin"],["coamox14","Co-amoxiclav 14:1"],["cefuroxime","Cefuroxime"]],
  "rhinosinusitis":[["cefuroxime","Cefuroxime (child)"]],
  "pharyngitis":[["amox-gas","Amoxicillin GAS"],["azithro5","Azithromycin"]],
  "gastroenteritis":[["ors-plan-b","ORS Plan B"],["maintenance-deficit","Maintenance + deficit"]],
  "dengue":[["paracetamol","Paracetamol"]],
  "anaphylaxis":[["adrenaline","IM adrenaline"]],
  "varicella":[["acyclovir-varicella","Acyclovir"],["paracetamol","Paracetamol"]],
  "impetigo":[["cloxacillin-ssti","Cloxacillin (child)"]],
  "cellulitis":[["cloxacillin-ssti","Cloxacillin (child)"],["cephalexin","Cephalexin (child)"]],
  "dengue-paeds":[["paracetamol-dengue","Paracetamol (dengue 10 mg/kg)"],["maintenance-fluid","Maintenance fluid"]],
  "hfmd":[["paracetamol","Paracetamol"]],
  "measles":[["paracetamol","Paracetamol"],["ors-plan-b","ORS Plan B"]],
  "croup":[["dexamethasone-croup","Croup (PP5)"]],
  "febrile-seizure":[["seizure-benzo","Seizure >5 min (benzodiazepine)"],["paracetamol","Paracetamol"]],
  "preseptal-cellulitis":[["coamox14","Co-amoxiclav 14:1"],["coamox7","Co-amoxiclav 7:1"],["cephalexin","Cephalexin"]],
  "uti-paeds":[["nitrofurantoin-uti","Nitrofurantoin"],["coamox14","Co-amoxiclav 14:1"],["coamox7","Co-amoxiclav 7:1"],["cephalexin","Cephalexin"]],
  "skin-abscess":[["cephalexin","Cephalexin (child)"],["cloxacillin-ssti","Cloxacillin (child)"]],
  "bronchiolitis":[["maintenance-fluid","Maintenance fluid"]],
  "otorrhoea-child":[["amoxicillin-high","High-dose amoxicillin"],["coamox14","Co-amoxiclav 14:1"],["cefuroxime","Cefuroxime"],["paracetamol","Paracetamol"]]
};
const quickIds = ["aeba-paediatric","influenza","aom","pharyngitis","gastroenteritis","uti","dengue","dengue-paeds","hfmd","croup","conjunctivitis","gout","migraine","acs","anaphylaxis"];
const els = {
  search: document.getElementById("searchInput"), clear: document.getElementById("clearBtn"), results: document.getElementById("results"),
  chips: document.getElementById("quickChips"), categories: document.getElementById("categoryFilters"), count: document.getElementById("topicCount"),
  age: document.getElementById("ageInput"), weight: document.getElementById("weightInput"), concentration: document.getElementById("concentrationInput"),
  dehydration: document.getElementById("dehydrationInput"), doseSelect: document.getElementById("doseToolSelect"), dose: document.getElementById("dosePanel")
};
function norm(s){return (s||"").toLowerCase().trim();}
function round(n,d=2){const p=10**d; return Math.round(n*p)/p;}
function inCategory(c){return activeCategory==="All" || c.category===activeCategory || (c.tags||[]).includes(activeCategory);}
function scoreCase(c,q){
  if(!q) return 1;
  const hay=[c.title,c.category,...(c.tags||[]),...c.synonyms,...c.assessment,...c.treatment,...c.meds].join(" ").toLowerCase();
  if(norm(c.title)===q) return 100;
  if(c.synonyms.some(s=>norm(s)===q)) return 90;
  if(hay.includes(q)) return 50;
  const toks=q.split(/\s+/).filter(Boolean), hits=toks.filter(t=>hay.includes(t)).length;
  if(toks.length>1 && hits===toks.length) return 30;
  return looseSearch ? hits*5 : 0;
}
let looseSearch=false;
function section(title,items,cls="block"){
  if(!items?.length) return "";
  return `<section class="${cls}"><h3>${title}</h3><ul>${items.map(x=>`<li>${x}</li>`).join("")}</ul></section>`;
}
function fold(title,items){
  if(!items?.length) return "";
  return `<details class="block fold"><summary>${title}</summary><ul>${items.map(x=>`<li>${x}</li>`).join("")}</ul></details>`;
}
const SUSPENDED_TOOLS = [];
const SAFETY_MSG={
  "Invalid input. Check age, weight, concentration and dehydration.":"safetyInvalid",
  "Enter a valid age in years before calculating.":"safetyAge",
  "Age/weight combination requires manual verification.":"safetyAgeWeight",
  "Enter a positive concentration or leave blank.":"safetyConc",
  "Calculator temporarily suspended pending clinical validation of dose, indication or formulation. Use the current source guideline and local protocol.":"safetySuspended"
};
function safetyText(msg){ const k=SAFETY_MSG[msg]; return {h:t("safetyStop"), m:k?t(k):msg}; }
function toolButtons(c){
  const tl=caseTools[c.id]; if(!tl) return "";
  return `<div class="case-tools"><span class="small">${t("doseTool")}</span>${tl.map(([v,l])=>SUSPENDED_TOOLS.includes(v)
    ? `<button type="button" class="chip tool-link suspended" data-tool="${v}" title="${t("suspendedTitle")}">⏸ ${l} — ${t("suspendedShort")}</button>`
    : `<button type="button" class="chip tool-link" data-tool="${v}">${l} →</button>`).join("")}</div>`;
}
function markSuspendedOptions(){
  [...els.doseSelect.options].forEach(o=>{ if(!SUSPENDED_TOOLS.includes(o.value)) return;
    if(!o.dataset.base) o.dataset.base=o.textContent;
    o.textContent=`⏸ ${o.dataset.base} (${t("suspendedShort")})`; });
}
// ---- favourites & recently viewed (stored only in this browser) ----
function loadList(k){try{const v=JSON.parse(localStorage.getItem(k)||"[]");return Array.isArray(v)?v.filter(id=>cases.some(c=>c.id===id)):[];}catch(e){return [];}}
function saveList(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
let favs=loadList("lqg-fav"), recents=loadList("lqg-recent");
function toggleFav(id){favs=favs.includes(id)?favs.filter(x=>x!==id):[id,...favs];saveList("lqg-fav",favs);renderPersonal();
  document.querySelectorAll(`.star[data-id="${id}"]`).forEach(b=>{const on=favs.includes(id);b.classList.toggle("on",on);b.textContent=on?"★":"☆";b.setAttribute("aria-label",t(on?"unstar":"star"));b.setAttribute("aria-pressed",String(on));});}
function addRecent(id){recents=[id,...recents.filter(x=>x!==id)].slice(0,6);saveList("lqg-recent",recents);renderPersonal();}
function showCase(c){openCase(c.id);}
function chipFor(c){const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=c.title;b.onclick=()=>showCase(c);return b;}
function renderPersonal(){
  [["favRow","favChips",favs],["recentRow","recentChips",recents]].forEach(([row,box,list])=>{
    const r=document.getElementById(row), el=document.getElementById(box); el.innerHTML="";
    list.forEach(id=>{const c=cases.find(x=>x.id===id); if(c) el.appendChild(chipFor(c));});
    r.classList.toggle("hidden",!list.length);
  });
}
function openLightbox(im){
  let lb=document.getElementById("lightbox");
  if(!lb){lb=document.createElement("div");lb.id="lightbox";lb.className="lightbox";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");document.body.appendChild(lb);
    lb.addEventListener("click",e=>{if(e.target===lb||e.target.closest(".lb-close")) lb.classList.remove("show");});
    document.addEventListener("keydown",e=>{if(e.key==="Escape") lb.classList.remove("show");});}
  const lg=getLang();
  lb.innerHTML=`<figure><button type="button" class="lb-close" aria-label="Close">✕</button><img src="${im.src}" alt="${im.cap[lg]}"><figcaption>${im.cap[lg]}<br><span class="credit">${t("photoBy")}: <a href="${im.page}" target="_blank" rel="noopener noreferrer">${im.author}</a>, ${im.license}</span></figcaption></figure>`;
  lb.classList.add("show");
}
function gallery(c){
  const imgs=(window.CASE_IMAGES||{})[c.id]; if(!imgs||!imgs.length) return "";
  const lg=getLang(), sensitive=c.id==="genital-ulcer";
  return `<details class="block fold gallery"${sensitive?"":" open"}><summary>📷 ${t("photos")} (${imgs.length})${sensitive?` — ${t("sensitive")}`:""}</summary>
    <div class="gal-row">${imgs.map((im,i)=>`<figure class="gal-item"><button type="button" class="gal-open" data-id="${c.id}" data-i="${i}" aria-label="${t("enlarge")}"><img src="${im.src}" alt="${im.cap[lg]||im.cap.ms}" loading="lazy" width="${im.w}" height="${im.h}"></button><figcaption>${im.cap[lg]||im.cap.ms}<span class="credit">${t("photoBy")}: <a href="${im.page}" target="_blank" rel="noopener noreferrer">${im.author}</a>, ${im.license}</span></figcaption></figure>`).join("")}</div>
  </details>`;
}
function counselBlock(c){
  if(!c.counsel) return "";
  const items=c.counsel[getLang()]||c.counsel.ms;
  return `<details class="block fold counsel" open><summary>${t("counsel")}</summary><ul>${items.map(x=>`<li>${x}</li>`).join("")}</ul><button type="button" class="rx-copy counsel-copy" data-id="${c.id}">📋 ${t("copyCounsel")}</button></details>`;
}
function counselText(c){
  const items=c.counsel[getLang()]||c.counsel.ms; const tmp=document.createElement("div");
  return `${c.title}\n`+items.map(x=>{tmp.innerHTML=x;return "• "+tmp.textContent;}).join("\n");
}
function gdlBmiValue(weight,height){
  if(!Number.isFinite(weight)||!Number.isFinite(height)||weight<=0||height<=0||weight>500||height>250||height<50) return null;
  return weight/((height/100)**2);
}
function adultBmiCategory(bmi,ms=false){
  if(!Number.isFinite(bmi)||bmi<=0)return null;
  const rows=[
    [18.5,"Underweight","Kurang berat badan","Low; other clinical risks increased","Rendah; risiko masalah klinikal lain meningkat"],
    [23,"Normal","Normal","Optimal","Optimum"],
    [27.5,"Pre-obese (Overweight)","Pra-obes (Berlebihan berat badan)","Increased","Meningkat"],
    [32.5,"Obese Class I","Obes Kelas I","High","Tinggi"],
    [37.5,"Obese Class II","Obes Kelas II","Very high","Sangat tinggi"],
    [Infinity,"Obese Class III","Obes Kelas III","Extremely high","Amat tinggi"]
  ];
  const row=rows.find(r=>bmi<r[0]);
  return {label:row[ms?2:1],risk:row[ms?4:3]};
}
function gdlBmiBlock(c){
  if(c.id!=="gdl-medical-checkup") return "";
  const ms=getLang()==="ms";
  return `<section class="block" id="gdlBmi"><h3>${ms?"Kalkulator BMI — GDL / STOP-BANG":"BMI calculator — GDL / STOP-BANG"}</h3>
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">
      <label style="display:grid;gap:5px;min-width:0">${ms?"Berat (kg)":"Weight (kg)"}<input style="width:100%;box-sizing:border-box" type="number" id="gdlBmiWeight" inputmode="decimal" min="0.1" max="500" step="any" placeholder="80"></label>
      <label style="display:grid;gap:5px;min-width:0">${ms?"Tinggi (cm)":"Height (cm)"}<input style="width:100%;box-sizing:border-box" type="number" id="gdlBmiHeight" inputmode="decimal" min="50" max="250" step="any" placeholder="170"></label>
    </div>
    <p class="dose-answer" id="gdlBmiResult" role="status" aria-live="polite">BMI: — kg/m²</p>
    <p id="gdlBmiCategory" role="status" aria-live="polite" class="small">—</p>
    <p class="small"><a href="https://www.moh.gov.my/images/04-penerbitan/penerbitan-klinikal/panduan-amalan-klinikal/CPG_Management_of_Obesity_Second_Edition_2023.pdf#page=26" target="_blank" rel="noopener noreferrer">KKM CPG Obesity 2023, Table 2-1</a> · ${ms?"Dewasa >18 tahun sahaja; kategori menggunakan BMI sebelum pembundaran.":"Adults >18 years only; category uses unrounded BMI."}</p>
    <p id="gdlBmiStop" class="small">${ms?"Masukkan berat dan tinggi.":"Enter weight and height."}</p>
    <p class="small">${ms?"JPJL8A: BMI melebihi 35 kg/m² = 1 mata STOP-BANG. BMI sahaja tidak menentukan kelayakan memandu.":"JPJL8A: BMI greater than 35 kg/m² = 1 STOP-BANG point. BMI alone does not determine fitness to drive."}</p>
    <button type="button" class="rx-copy" id="gdlBmiReset">Reset</button>
  </section>`;
}
function refreshGdlBmi(){
  const w=document.getElementById("gdlBmiWeight"),h=document.getElementById("gdlBmiHeight"),out=document.getElementById("gdlBmiResult"),stop=document.getElementById("gdlBmiStop"),category=document.getElementById("gdlBmiCategory");
  if(!w||!h||!out||!stop||!category) return;
  const ms=getLang()==="ms", bmi=gdlBmiValue(w.valueAsNumber,h.valueAsNumber);
  if(bmi===null){out.textContent="BMI: — kg/m²";category.textContent="—";stop.textContent=ms?"Masukkan berat dan tinggi yang sah (kg, cm).":"Enter valid weight and height (kg, cm).";return;}
  const classification=adultBmiCategory(bmi,ms);
  category.textContent=classification.label+" | "+(ms?"Risiko komorbiditi: ":"Comorbidity risk: ")+classification.risk;
  const high=bmi>35+1e-10;
  out.textContent="BMI: "+bmi.toFixed(2)+" kg/m²";
  stop.textContent="STOP-BANG (B): "+(high?(ms?"Ya — 1 mata":"Yes — 1 point"):(ms?"Tidak — 0 mata":"No — 0 points"))+" | "+(high?"BMI > 35":"BMI ≤ 35");
}
els.results.addEventListener("input",e=>{if(e.target.id==="gdlBmiWeight"||e.target.id==="gdlBmiHeight") refreshGdlBmi();});
els.results.addEventListener("click",e=>{if(e.target.id!=="gdlBmiReset")return;document.getElementById("gdlBmiWeight").value="";document.getElementById("gdlBmiHeight").value="";refreshGdlBmi();});

function card(c){
  const on=favs.includes(c.id);
  return `<article class="case-card" data-id="${c.id}">
    <div class="case-head"><div><h2>${c.title}</h2><div class="category">${[c.category,...(c.tags||[])].join(" · ")}</div></div>
      <div class="head-side"><button type="button" class="star${on?" on":""}" data-id="${c.id}" aria-pressed="${on}" aria-label="${t(on?"unstar":"star")}">${on?"★":"☆"}</button><span class="evidence">${c.evidence}</span></div></div>
    ${section(t("redFlags"),c.redFlags,"redflags")}
    ${gallery(c)}
    ${gdlBmiBlock(c)}
    ${toolButtons(c)}
    <div class="case-body">
      ${section(t("treatment"),c.treatment)}
      <section class="block"><h3>${t("medication")}</h3>${c.meds.map(x=>`<div class="med">${x}</div>`).join("")}</section>
      ${counselBlock(c)}
      ${fold(t("assessment"),c.assessment)}
      ${fold(t("prevention"),c.prevention)}
      ${fold(t("referral"),c.referral)}
      <details class="block fold source-list"><summary>${t("sources")}</summary>${c.sources.map(([tt,u])=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${tt}</a>`).join("")}<p class="small">${t("reviewedOn")} ${c.reviewed||reviewed}. ${t("reviewNote")}</p></details>
    </div>
  </article>`;
}
// Age group per topic: A = adult, C = child, B = both (shown in both lists).
const AGE={
  "asthma-exacerbation":"A","uti":"A","dengue":"A","hypertension":"A","zoster":"A","oa-knee":"A","low-back-pain":"A",
  "uti-pregnancy":"A","vaginal-discharge":"A","urethral-discharge":"A","genital-ulcer":"A","pid":"A","mastitis":"A",
  "h-pylori-dyspepsia":"A","gout":"A","hypoglycaemia":"A","acs":"A","migraine":"A","renal-colic":"A","dysmenorrhoea":"A",
  "hyperglycaemic-crisis":"A","copd-exacerbation":"A","herpes-simplex-skin":"A","dental-abscess":"A",
  "aeba-paediatric":"C","measles":"B","dengue-paeds":"C","hfmd":"C","croup":"C","bronchiolitis":"C","febrile-seizure":"C","uti-paeds":"C","otorrhoea-child":"C","neonatal-conjunctivitis":"C","dacryocystitis":"A"
};
const ageOf=c=>c.id==="labial-adhesion"?"C":(AGE[c.id]||"B");
let openId=null;
function row(c){
  const ag=ageOf(c), badge=ag==="A"?t("adultShort"):ag==="C"?t("childShort"):t("bothShort");
  return `<button type="button" class="case-row" data-open="${c.id}"><span class="row-main"><span class="row-title">${favs.includes(c.id)?"★ ":""}${c.title}</span><span class="row-meta">${[c.category,...(c.tags||[])].filter(x=>x!=="Paediatrics").join(" · ")} · <span class="age-pill age-${ag}">${badge}</span></span></span><span class="chev" aria-hidden="true">›</span></button>`;
}
function listSection(title,items){
  if(!items.length) return "";
  return `<section class="case-list"><h3 class="list-head">${title} <span class="count-badge">${items.length}</span></h3>${items.map(row).join("")}</section>`;
}
function openCase(id,scroll=true){
  openId=id; addRecent(id); render();
  if(scroll) document.getElementById("results").scrollIntoView({behavior:"smooth",block:"start"});
}
function render(){
  const q=norm(els.search.value);
  const rank=()=>cases.filter(inCategory).map(c=>[c,scoreCase(c,q)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  looseSearch=false; let ranked=rank();
  let partial=false;
  if(!ranked.length && q){looseSearch=true; ranked=rank(); looseSearch=false; partial=ranked.length>0;}
  els.count.textContent=`${ranked.length} ${ranked.length===1?t("topic1"):t("topics")}`;
  // detail view
  const open=openId && cases.find(c=>c.id===openId);
  if(open){
    els.results.innerHTML=`<button type="button" class="back-btn" id="backToList">← ${t("backToList")}</button>${card(open)}`;
    return;
  }
  if(!ranked.length){els.results.innerHTML=`<div class="empty"><strong>${t("noTopic")}</strong><br>${t("noTopicBody")}</div>`;return;}
  // a precise search (single match) opens the card directly
  if(q && ranked.length===1 && !partial){ openId=ranked[0].id; addRecent(openId); return render(); }
  const pre=partial?`<div class="empty"><strong>${t("partial")}</strong> ${t("partialBody")}</div>`:"";
  let body;
  if(q){ body=listSection(t("results"),ranked); }
  else {
    const byTitle=[...ranked].sort((a,b)=>a.title.localeCompare(b.title));
    const adult=byTitle.filter(c=>ageOf(c)!=="C"), child=byTitle.filter(c=>ageOf(c)!=="A");
    body = activeCategory==="All" ? listSection(t("allTopics"),byTitle)
         : activeCategory==="Paediatrics" ? listSection("👶 "+t("child"),child)
         : listSection("🧑 "+t("adult"),adult)+listSection("👶 "+t("child"),child);
  }
  els.results.innerHTML=pre+body;
}
function renderCategories(){
  els.categories.innerHTML="";
  const qr=document.getElementById("quickChips"); if(qr&&qr.parentElement) qr.parentElement.classList.toggle("hidden",activeCategory!=="All");
  categories.forEach(cat=>{const b=document.createElement("button"); b.type="button"; b.className=`chip ${activeCategory===cat?"active":""}`; b.textContent=cat==="All"?(getLang()==="ms"?"Semua":"All"):cat; b.onclick=()=>{activeCategory=cat;openId=null;renderCategories();render();if(cat!=="All") els.results.scrollIntoView({behavior:"smooth",block:"start"});}; els.categories.appendChild(b);});
}
function renderQuick(){
  els.chips.innerHTML="";
  quickIds.forEach(id=>{const c=cases.find(x=>x.id===id);if(c) els.chips.appendChild(chipFor(c));});
}
// Syrup / tablet strengths stocked (confirmed against clinic stock 23 Nov 2026).
// s = mg active drug per 5 mL (amoxicillin component for co-amoxiclav). Edit here if stock changes.
const STOCK={
  paracetamol:{rx:"Paracetamol",syr:[{s:120},{s:250}],tab:[500]},
  ibuprofen:{rx:"Ibuprofen",syr:[{s:100}]},
  amoxicillin:{rx:"Amoxicillin",syr:[{s:125},{s:250}]},
  coamox7:{rx:"Co-amoxiclav",syr:[{s:200,name:"228 mg/5 mL (amox 200)",rxs:"228mg/5ml"},{s:400,name:"457 mg/5 mL (amox 400)",rxs:"457mg/5ml"}]},
  coamox14:{rx:"Co-amoxiclav ES",syr:[{s:600,name:"642.9 mg/5 mL ES (amox 600)",rxs:"642.9mg/5ml"}]},
  azithromycin:{rx:"Azithromycin",syr:[{s:200}]},
  cefuroxime:{rx:"Cefuroxime",syr:[{s:125}]},
  cephalexin:{rx:"Cephalexin",syr:[{s:125},{s:250}]},
  cloxacillin:{rx:"Cloxacillin",syr:[{s:125}]},
  acyclovir:{rx:"Acyclovir",syr:[{s:200}]},
  oseltamivir:{rx:"Oseltamivir",syr:[{s:30,name:"6 mg/mL (30 mg/5 mL) — Tamiflu suspension or compounded from 75 mg capsules",rxs:"6mg/ml"}],tab:[30,45,75],cap:true},
  prednisolone:{rx:"Prednisolone",tab:[5]}
};
function mlFmt(x){return round(x,1);}
function stepOf(ml){return ml<5?0.1:ml<10?0.2:0.5;}
function roundStep(ml,dir="near"){if(Math.abs(ml*2-Math.round(ml*2))<0.02) return round(Math.round(ml*2)/2,1);const st=stepOf(ml),f=dir==="up"?Math.ceil:dir==="down"?Math.floor:Math.round;return round(f(ml/st-1e-9*(dir==="up"?1:dir==="down"?-1:0))*st,1);}
function escAttr(x){return String(x).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");}
function copyBtn(text){return `<button type="button" class="rx-copy" data-rx="${escAttr(text)}" aria-label="${t("copyRx")}: ${escAttr(text)}">📋 ${t("copy")}</button>`;}
function syrupBlock(o){
  const st=STOCK[o.drug]; if(!st) return "";
  const rxTail=(o.rx?.code?" "+o.rx.code:"")+(o.rx?.dur?" x "+o.rx.dur:"");
  let rows="", rxAll=[];
  (st.syr||[]).forEach(v=>{
    o.rows.forEach(r=>{
      const lo=r.low*5/v.s, hi=(r.high??r.low)*5/v.s, range=r.high!=null&&Math.abs(hi-lo)>0.05;
      let prac, rxMl;
      if(range){const a=roundStep(lo,"up"),b=roundStep(hi,"down"); prac=a<=b?`${a===b?a:a+"–"+b} mL`:"—"; rxMl=a<=b?(a===b?`${a}ml`:`${a}-${b}ml`):`${mlFmt(lo)}-${mlFmt(hi)}ml`;}
      else {let m=roundStep(lo); if(o.maxMg&&m*v.s/5>o.maxMg) m=roundStep(lo,"down"); prac=Math.abs(m-lo)>0.05?`${m} mL (${round(m*v.s/5,0)} mg)`:"—"; rxMl=`${m}ml`;}
      const rxText=`Syr ${st.rx} ${v.rxs||v.s+"mg/5ml"} ${rxMl}${r.rxCode?" "+r.rxCode:rxTail}`;
      rxAll.push(rxText);
      rows+=`<tr><td>${o.rows.length>1?`<strong>${r.name}</strong><br>`:""}${v.name||v.s+" mg/5 mL"}</td><td><strong class="ml-big">${range?mlFmt(lo)+"–"+mlFmt(hi):mlFmt(lo)} mL</strong><br><span class="prac">${prac==="—"?"":t("measure")+" "+prac}</span></td><td>${""}</td></tr>`;
    });
  });
  let tabs="";
  if(st.tab) o.rows.forEach(r=>{
    const mg=r.high!=null?r.high:r.low;
    const opts=st.tab.map(x=>{const n=st.cap?Math.round(mg/x):Math.round(mg/x*2)/2; return {t:x,n,d:n*x};}).filter(x=>x.n>0&&Math.abs(x.d-mg)/mg<=0.1&&(r.high==null||x.d>=r.low-0.01));
    if(opts.length){const x=opts[0], form=st.cap?"Cap":"Tab", rxText=`${form} ${st.rx} ${x.t}mg ${x.n} ${st.cap?"cap":"tab"}${r.rxCode?" "+r.rxCode:rxTail}`;
      tabs+=`<p class="freq-line">💊 ${o.rows.length>1?r.name+": ":""}${st.cap?t("capsule"):t("tablet")} ${x.t} mg: <strong>${x.n} ${t("pcs")}</strong> (${round(x.d,1)} mg) ${""}</p>`;}
  });
  return `${rows?`<div class="table-scroll syrup-table"><table class="clinical-table" style="min-width:0"><thead><tr><th>${t("syrup")}</th><th>${t("perDose")}</th><th>Rx</th></tr></thead><tbody>${rows}</tbody></table></div>`:""}
  ${tabs}${o.freq?`<p class="freq-line">⏱ <strong>${o.freq}</strong></p>`:""}
  ${rows?`<p class="small">${t("roundNote")}${o.maxMg?t("roundMax"):""}. ${t("checkLabel")}</p>`:""}`;
}
async function copyText(text){
  try{ await navigator.clipboard.writeText(text); return true; }catch(e){
    try{ const ta=document.createElement("textarea"); ta.value=text; ta.setAttribute("readonly",""); ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta); ta.select(); const ok=document.execCommand("copy"); ta.remove(); return ok; }catch(_){ return false; }
  }
}
function liquidText(mg,conc){if(!conc||conc<=0)return ""; return ` ≈ <strong>${round(mg*5/conc,2)} mL</strong> at ${conc} mg/5 mL`;}
// GI reference tools: preserve the existing HTML and dose engine.
{
  const group=document.createElement("optgroup"); group.label="Gastrointestinal / paediatric references";
  for(const [value,label] of [["gi-hyoscine","GI — Buscopan / hyoscine butylbromide liquid (spasm)"],["gi-dimenhydrinate","GI — Dimenhydrinate syrup (motion sickness)"],["gi-lomotil","GI — Lomotil syrup (restricted reference)"],["gi-maxolon","GI — Maxolon syrup (restricted reference)"],["gi-domperidone","GI — Domperidone suspension (restricted reference)"],["gi-smecta","GI — Smecta / diosmectite 3 g sachet (acute diarrhoea)"]]){const option=document.createElement("option");option.value=value;option.textContent=label;group.appendChild(option);}
  els.doseSelect.appendChild(group);
}
function giReference(tool,age,weight,conc) {
  const ref=(url)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">FUKKM source</a> (reviewed 5 Dec 2026).`;
  const hy=ref("https://pharmacy.moh.gov.my/en/apps/fukkm?generic=hyoscine");
  const di=ref("https://pharmacy.moh.gov.my/en/apps/fukkm?page=16");
  const npraLom='<a href="https://npra.gov.my/~npraweb/easyarticles/images/users/1153/drgd_appendices/APPENDIX-18-List-of-Permitted-Prohibited-and-Restricted-Substances.pdf#page=6" target="_blank" rel="noopener noreferrer">NPRA DRGD July 2026, Appendix 18, page 6, item 17</a>';
  const di25='<a href="https://quest3plus.bpfk.gov.my/front-end/attachment/479/pharma/218031/V_32964_20200706_095923_D3.pdf" target="_blank" rel="noopener noreferrer">Dimerine PI (MAL19890411ACZ)</a> and <a href="https://quest3plus.bpfk.gov.my/front-end/attachment/341/pharma/218929/V_17115_20180417_030014_D3.pdf" target="_blank" rel="noopener noreferrer">Pridrinate PI (MAL19900148AZ)</a>.';
  const lo=ref("https://pharmacy.moh.gov.my/en/apps/fukkm?page=17");
  const me=ref("https://pharmacy.moh.gov.my/ms/apps/fukkm?page=34");
  const stop=(answer,note,caution)=>({answer:"<strong>"+answer+"</strong>",note,caution});
  if(tool==="gi-smecta"){
    const note='<a href="https://quest3plus.bpfk.gov.my/front-end/attachment/791/pharma/234512/V_112255_20251031_163203_D4.pdf" target="_blank" rel="noopener noreferrer">Malaysia Smecta Orange-Vanilla RiMUP, 23 Sep 2025 (MAL10053679X)</a>; <a href="https://www.npra.gov.my/index.php/en/component/content/article/414-english/safety-alerts-main/safety-alerts-2019/1527023-smecta-dioctahedral-smectite-not-recommended-for-use-in-children-aged-below-2-years-and-pregnant-or-breastfeeding-women.html?Itemid=1391" target="_blank" rel="noopener noreferrer">NPRA safety alert, 30 Oct 2019</a>.';
    const caution="Acute diarrhoea only; ORS is primary treatment. Avoid in pregnancy/breastfeeding, hypersensitivity, fructose intolerance, glucose-galactose malabsorption or sucrase-isomaltase deficiency (this formulation). Check constipation risk; do not take simultaneously with other oral medicines. Seek prompt assessment for bloody stool, severe pain, persistent vomiting, dehydration or deterioration. Reassess if symptoms persist; do not prolong beyond 7 days without review.";
    if(!Number.isFinite(age)||age<2||!Number.isFinite(weight)||weight<=0)return stop("Not recommended below 2 years; check age and weight. No dose generated.",note,"Potential lead exposure in young children. Use ORS and age-appropriate clinical assessment.");
    if(Number.isFinite(conc))return stop("Smecta uses 3 g per sachet, not mg/5 mL. Clear the liquid-strength field.",note,caution);
    const first=4,later=2,daysFirst=3,daysLater=4,total=first*daysFirst+later*daysLater;
    if(age<18)return {answer:"<strong>Acute diarrhoea — Smecta 3 g/sachet:</strong><br>Days 1–3: "+first+" sachets/day ("+(first*3)+" g/day).<br>Days 4–7: "+later+" sachets/day ("+(later*3)+" g/day).<br>Total if full 7-day course needed: "+total+" sachets. Spread the daily amount through the day; mix each powder sachet with about 50 mL water or suitable soft food. Not weight-based.",note,caution};
    return {answer:"<strong>Adult acute diarrhoea — Smecta 3 g/sachet:</strong> usual 3 sachets/day (9 g/day), spread through the day. The product leaflet permits doubling the daily amount initially (6 sachets/day); no automatic escalation because duration is not specified. Mix each powder sachet with about 50 mL water.",note,caution};
  }
  if(tool==="gi-lomotil") return stop("No automatic paediatric or syrup dose.",npraLom+". Diphenoxylate is not allowed in liquid oral antidiarrhoeal preparations under the Malaysian registration guidance. "+lo+" lists the tablet formulation.","Do not use routinely for childhood acute gastroenteritis; prioritise rehydration. Risk of CNS/respiratory depression and anticholinergic toxicity; avoid in invasive infectious diarrhoea.");
  if(tool==="gi-maxolon") return stop("No automatic paediatric dose for routine vomiting.",me+" Registered syrup: <a href=\"https://quest3plus.bpfk.gov.my/pmo2/detail.php?id=MAL19871901A&type=product\" target=\"_blank\" rel=\"noopener noreferrer\">SW Metoclopramide 5 mg/5 mL (MAL19871901AZ)</a>. Oral paediatric use is restricted to second-line prevention of delayed chemotherapy-induced nausea/vomiting in ages 1–18 years; consult the current oncology protocol.","Contraindicated below 1 year. Risk of acute dystonia and other extrapyramidal reactions. Use oncology protocol and product information if indicated.");
  if(tool==="gi-domperidone") return stop("No automatic paediatric dose.",lo+" Review the current registered product information for age, weight and indication restrictions.","QT prolongation/arrhythmia risk; check cardiac history, electrolyte disturbance, QT-prolonging drugs and CYP3A4 interactions. Not routine treatment for childhood gastroenteritis.");
  if(!(tool==="gi-hyoscine"||tool==="gi-dimenhydrinate"))return null;
  const isHy=tool==="gi-hyoscine", source=isHy?hy:di, expected=isHy?5:15;
  if(!isHy && conc===25){
    const safety="Only use for motion sickness after confirming the exact product and indication. Not routine treatment of childhood gastroenteritis. Check sedation, anticholinergic effects, comorbidities and drug interactions.";
    if(!Number.isFinite(age)||age<2||age>=13||!Number.isFinite(weight)||weight<=0||weight>90) return stop("Outside supported paediatric age/weight range.",di25,safety);
    if(age>=6&&age<7)return stop("Age 6: check the exact product insert before dosing.",di25+" Age bands overlap or differ between the two products; no automatic dose is generated.",safety);
    if(age<6)return {answer:"<strong>Product-specific reference, ages 2 to under 6:</strong> Dimerine or Pridrinate 25 mg/5 mL: 12.5–25 mg (2.5–5 mL) per oral dose, every 6–8 hours as needed. Conservative cap: 75 mg (15 mL) in 24 hours; no more than three 25 mg doses per 24 hours.",note:di25+" Confirm the named product; the daily cap follows Pridrinate PI, applied conservatively to this shared reference.",caution:safety};
    return {answer:"<strong>Product-specific reference, ages 7–12:</strong> Dimerine or Pridrinate 25 mg/5 mL: 25–50 mg (5–10 mL) per oral dose, every 6–8 hours as needed. Conservative cap: 150 mg (30 mL) in 24 hours; no more than three 50 mg doses per 24 hours.",note:di25+" The calculator adopts the lower FUKKM daily cap (150 mg) rather than extrapolating higher product-label limits. "+di,caution:safety};
  }
  if(!Number.isFinite(age)||age<6||age>=13||!Number.isFinite(weight)||weight<=0||weight>90) return stop("Outside supported paediatric age/weight range.",source+" This tool supports completed ages 6–12 years only.","Review age-specific product information and clinical indication. Do not extrapolate.");
  if(conc!==expected)return stop("Confirm the bottle strength: enter "+(isHy?"5":"15 or 25")+" mg/5 mL in the strength field.",source,"No volume is generated for an absent or different concentration. Verify actual product and units.");
  if(isHy) return {answer:"GI smooth-muscle spasm, ages 6–12: <strong>10 mg = 10 mL per dose orally, three times daily</strong> (1 mg/mL). Total on this regimen: 30 mg = 30 mL per 24 h.",note:hy,caution:"Exclude acute surgical abdomen and obstruction. Avoid in myasthenia gravis, megacolon, GI obstruction or narrow-angle glaucoma; assess anticholinergic risks. Not a routine treatment for unexplained abdominal pain."};
  return {answer:"Motion sickness, ages 6–12: <strong>25–50 mg orally every 6–8 hours as needed</strong> (15 mg/5 mL: approximately 8.33–16.67 mL). If measuring in 0.1 mL steps, 8.4–16.6 mL stays within the reference range. <strong>Maximum 150 mg = 50 mL in any 24 hours</strong>; 50 mg doses must not exceed three in 24 hours. Select the dose clinically.",note:di,caution:"Not a routine antiemetic for childhood gastroenteritis. Sedation, paradoxical excitation and anticholinergic effects may occur. Avoid duplicate sedating antihistamines and other CNS depressants; verify contraindications and product-specific directions."};
}
function doseTool(){
  const tool=els.doseSelect.value, ageVal=parseFloat(els.age.value), weight=parseFloat(els.weight.value), conc=parseFloat(els.concentration.value), dehydrationVal=parseFloat(els.dehydration.value);
  const age=Number.isFinite(ageVal)?ageVal:null, dehydration=Number.isFinite(dehydrationVal)?dehydrationVal:null;
  if(!tool){els.dose.classList.add("hidden");return;}
  if(!Number.isFinite(weight)||weight<=0){els.dose.innerHTML=`<h3>${t("doseResult")}</h3><p class="dose-answer">${t("enterWeight")}</p>`;els.dose.classList.remove("hidden");return;}
  // Safety audit: fail closed for invalid inputs and unresolved high-risk pathways.
  const blocked = [];
  let safetyError = "";
  if ([els.age,els.weight,els.concentration,els.dehydration].some(el=>el.validity.badInput || el.validity.rangeUnderflow || el.validity.rangeOverflow)) safetyError="Invalid input. Check age, weight, concentration and dehydration.";
  else if (age===null || age<0) safetyError="Enter a valid age in years before calculating.";
  else if (weight>150 || (age<1 && weight>15) || (age<12 && weight>90)) safetyError="Age/weight combination requires manual verification.";
  else if (els.concentration.value!=="" && (!Number.isFinite(conc)||conc<=0)) safetyError="Enter a positive concentration or leave blank.";
  else if (blocked.includes(tool)) safetyError="Calculator temporarily suspended pending clinical validation of dose, indication or formulation. Use the current source guideline and local protocol.";
  if(safetyError){const tr=(typeof safetyText==="function")?safetyText(safetyError):{h:"Safety stop",m:safetyError};els.dose.innerHTML='<h3>'+tr.h+'</h3><p class="dose-caution" role="alert">'+tr.m+'</p>';els.dose.classList.remove("hidden");return;}
  let answer="",note="",caution="",syr=null;
  let weightWarn="";
  if(weight>150) weightWarn="Weight above 150 kg — check for a typing error.";
  else if(age!==null && age<1 && weight>15) weightWarn="Weight looks high for an infant — check age (years) and weight (kg).";
  else if(age!==null && age<12 && weight>90) weightWarn="Weight looks high for this age — check entry.";
  if(tool.startsWith("gi-")){
    const result=giReference(tool,age,weight,conc);
    if(result){answer=result.answer;note=result.note;caution=result.caution;}
  } else if(tool==="paracetamol"){
    note='Weight-based oral dosing: <a href="https://www.moh.gov.my/images/04-penerbitan/penerbitan-klinikal/perkhidmatan-pembedahan/8_May_2024_-_FINAL_ARTWORK_-_PAIN_MANAGEMENT_HANDBOOK_Third_Edition_MOH_PDF_compressed.pdf#page=158" target="_blank" rel="noopener noreferrer">KKM Pain Management Handbook, Table 10.3</a>. This routine calculator applies a conservative limit of four doses per 24 hours.';
    if(age<0.25||age>=13){
      answer="No routine child syrup dose generated for this age. Confirm age-specific guidance.";
      caution="Fever ≥38°C in an infant under 3 months needs urgent assessment. Do not extrapolate this calculator to neonates or adolescents.";
    } else if(Number.isFinite(conc)&&conc!==120&&conc!==250){
      answer="This calculator supports 120 mg/5 mL or 250 mg/5 mL only. Recheck the bottle strength.";
    } else {
      const mg=Math.min(weight*15,1000);
      const strengths=Number.isFinite(conc)?[conc]:[120,250];
      answer=`<strong>${round(mg,2)} mg per dose orally</strong> (15 mg/kg by weight, max 1,000 mg per dose). Age is only a safety check.<ul>${strengths.map(s=>`<li>${s} mg/5 mL: <strong>${Math.floor((mg*5/s+1e-9)*100)/100} mL per dose</strong></li>`).join("")}</ul>Every 4–6 hours as needed. Maximum 4 doses and ${round(mg*4,2)} mg from all sources in 24 hours.`;
      caution="Confirm the bottle strength and check its age restrictions. Use an oral syringe and verify measurable rounding without exceeding the dose. Check for other paracetamol products, liver disease, malnutrition or other factors that may require a lower limit.";
    }
  } else if(tool==="paracetamol-dengue"){
    const mg=Math.min(weight*10,1000);
    answer=`${t("dengue")} — ${t("singleDose")}: <strong>${round(mg,1)} mg</strong> (10 mg/kg)${liquidText(mg,conc)}`;
    syr={drug:"paracetamol",rows:[{low:mg}],freq:t("f_pcmDengue"),maxMg:1000,rx:{code:"6-8 hourly PRN (max 3-4x/day)"}};
    note="MaHTAS CPG Dengue in Children (2nd ed.): paracetamol 10 mg/kg/dose, max 3–4 doses/24 h — dose reduced because of the theoretical risk of liver injury. Tepid sponge if still febrile.";
    caution="Do NOT give aspirin, ibuprofen/other NSAIDs or IM injections in suspected dengue.";
  } else if(tool==="dexamethasone-croup"){
    const mild=weight*0.15, modLo=weight*0.3, modHi=weight*0.6, predLo=weight*1, predHi=weight*2, adrMl=Math.min(weight*0.5,5);
    answer=`<strong>Mild (Westley ≤2):</strong> dexamethasone <strong>${round(mild,2)} mg</strong> PO/parenteral single dose (0.15 mg/kg; may repeat at 12 and 24 h)${liquidText(mild,conc)}; OR prednisolone ${round(predLo,1)}–${round(predHi,1)} mg PO single dose (1–2 mg/kg); OR nebulised budesonide 2 mg (if vomiting).<br>
      <strong>Moderate (3–7):</strong> dexamethasone <strong>${round(modLo,1)}–${round(modHi,1)} mg</strong> single dose (0.3–0.6 mg/kg) and/or nebulised budesonide 2 mg stat then 1 mg 12-hourly.<br>
      <strong>Severe (8–11) / not improving:</strong> nebulised adrenaline 1:1000 <strong>${round(adrMl,1)} mL</strong> (0.5 mL/kg, max 5 mL) + dexamethasone <strong>${round(modHi,1)} mg</strong> parenteral (0.6 mg/kg) + budesonide + oxygen.`;
    note=`MOH Paediatric Protocols 5th ed. (2025), Ch. 33 Viral Croup algorithm. The croup algorithm gives no maximum dexamethasone dose${modHi>12?"; other guidelines (e.g. RCH) cap at 12 mg — check unit policy":""}. Admit moderate/severe croup, age <6 months, poor intake or toxic appearance.`;
    caution="Drooling, toxic appearance or soft stridor in a deteriorating child: airway emergency — keep the child calm; senior/anaesthetic/ENT help.";
  } else if(tool==="seizure-benzo"){
    const mid=Math.min(weight*0.2,10), diazMax=(age!==null&&age<1)?5:10, diazLo=Math.min(weight*0.15,diazMax), diazHi=Math.min(weight*0.2,diazMax);
    let prKg=null, prTxt;
    if(age===null){prTxt="Enter age for the rectal diazepam age band.";}
    else if(age<5){prKg=[0.5,0.5];prTxt="<5 years: 0.5 mg/kg";}
    else if(age<6){prKg=[0.3,0.5];prTxt="age 5: PP5 bands are <5 y 0.5 mg/kg and 6–11 y 0.3 mg/kg";}
    else if(age<12){prKg=[0.3,0.3];prTxt="6–11 years: 0.3 mg/kg";}
    else {prKg=[0.2,0.2];prTxt="≥12 years: 0.2 mg/kg";}
    const pr=prKg?[Math.min(weight*prKg[0],10),Math.min(weight*prKg[1],10)]:null;
    const buc=[Math.min(weight*0.2,10),Math.min(weight*0.5,10)];
    const im=weight>40?10:weight>=13?5:Math.min(weight*0.2,10);
    answer=`<strong>1st line (5–10 min of seizure) — max 2 benzodiazepine doses including pre-hospital:</strong>
      <ul>
        <li><strong>IV midazolam:</strong> ${round(mid,1)} mg (0.2 mg/kg, max 10 mg) at 2 mg/min</li>
        <li><strong>IV diazepam:</strong> ${round(diazLo,1)}–${round(diazHi,1)} mg (0.15–0.2 mg/kg; max ${diazMax} mg)</li>
        <li><strong>Rectal diazepam:</strong> ${pr?`${round(pr[0],1)}${pr[1]!==pr[0]?`–${round(pr[1],1)}`:""} mg`:"—"} (${prTxt}; max 10 mg)</li>
        <li><strong>Buccal midazolam:</strong> ${round(buc[0],1)}–${round(buc[1],1)} mg (0.2–0.5 mg/kg, max 10 mg)</li>
        <li><strong>Intranasal midazolam:</strong> ${round(Math.min(weight*0.2,10),1)} mg (0.2 mg/kg, max 10 mg)</li>
        <li><strong>IM midazolam:</strong> ${round(im,1)} mg (${weight>40?">40 kg: 10 mg":weight>=13?"13–40 kg: 5 mg":"0.2 mg/kg"})</li>
      </ul>
      <strong>2nd line (still seizing 5 min after 2nd benzodiazepine) — choose ONE:</strong>
      <ul>
        <li>IV phenytoin <strong>${round(Math.min(weight*20,1250),0)} mg</strong> (20 mg/kg, max 1.25 g) over 20–30 min with cardiac monitoring</li>
        <li>IV levetiracetam <strong>${round(weight*40,0)} mg</strong> (40 mg/kg) over 5–10 min</li>
        <li>IV phenobarbitone <strong>${round(Math.min(weight*20,1000),0)} mg</strong> (20 mg/kg, max 1 g) over 20–30 min</li>
        <li>IV sodium valproate <strong>${round(Math.min(weight*20,1250),0)} mg</strong> (20 mg/kg, max 1.25 g) over 5–10 min</li>
      </ul>`;
    note="MOH Paediatric Protocols 5th ed. (2025), Ch. 48 Convulsive Status Epilepticus algorithm and Table 1. An individual emergency plan takes precedence; pre-hospital benzodiazepine doses count. Check glucose and electrolytes.";
    caution="Avoid valproate if inborn error of metabolism or liver dysfunction is suspected; avoid phenytoin in Dravet syndrome; do not give phenytoin too fast (bradycardia/asystole). Refractory (30–60 min): PICU, midazolam infusion, intubation.";
  } else if(tool==="ibuprofen"){
    if(weight<7){ answer="<strong>Not recommended below 7 kg</strong> (FUKKM). Use paracetamol instead."; note="FUKKM: ibuprofen 5–10 mg/kg/dose; not recommended for children <7 kg."; caution="Avoid in suspected dengue, dehydration or renal impairment."; }
    else {
    const low=Math.min(weight*5,400),high=Math.min(weight*10,400); answer=`Reference range: <strong>${round(low,1)}–${round(high,1)} mg per dose</strong>${conc?` ≈ ${round(low*5/conc,2)}–${round(high*5/conc,2)} mL at ${conc} mg/5 mL`:""} every 6–8 hours.`;
    syr={drug:"ibuprofen",rows:[{low,high}],freq:t("f_ibu"),maxMg:400,rx:{code:"TDS PRN"}};
    note="FUKKM: 5–10 mg/kg/dose; not recommended for children <7 kg. Use the lowest effective dose for the shortest duration.";
    caution="Avoid/seek advice in dehydration, renal impairment, GI bleeding risk, NSAID-sensitive asthma or suspected dengue. FUKKM does not indicate ibuprofen for fever due to infection. Calculator caps at 400 mg/dose.";
    }
  } else if(tool==="oseltamivir"){
    // Infants <1 year stay blocked: infant regimen still differs across guidance (clinical-validation-register.json).
    if(age<1){ answer=`<strong>${t("oselInfantBlock")}</strong>`; note="NAG: <9 months 3 mg/kg BD, 9–11 months 3.5 mg/kg BD; Tamiflu label: 2 weeks–<1 year 3 mg/kg BD. Infant dosing awaits clinical reconciliation — use the current source guideline."; caution="Use an oral syringe that measures small volumes accurately."; }
    else {
    const mg = weight<=15 ? 30 : weight<=23 ? 45 : weight<=40 ? 60 : 75;
    const ml = mg/6;
    // Tamiflu label Table 3/4: total volume of 6 mg/mL suspension for a 5-day BD treatment course, capsules, water, vehicle.
    const COMP = {30:[75,6,5,69],45:[100,8,7,91],60:[125,10,8,115],75:[150,12,10,137]};
    const [vol,caps,water,veh]=COMP[mg];
    answer=`Treatment (age ≥1 year, weight band): <strong>${mg} mg PO twice daily for 5 days</strong> = <strong>${round(ml,1)} mL</strong> of 6 mg/mL suspension per dose.${mg===75?`<br>${t("oselCapsule")}`:""}
      <div class="compound-box"><strong>🧪 ${t("oselCompoundTitle")}</strong>
      <table class="clinical-table" style="min-width:0"><tbody>
        <tr><td>${t("oselTotal")}</td><td><strong>${vol} mL</strong></td></tr>
        <tr><td>${t("oselCaps")}</td><td><strong>${caps}</strong> (${caps*75} mg)</td></tr>
        <tr><td>${t("oselWater")}</td><td><strong>${water} mL</strong></td></tr>
        <tr><td>Syrup Simplex (66.7% w/w sucrose)</td><td><strong>${veh} mL</strong></td></tr>
        <tr><td>${t("oselFinal")}</td><td><strong>6 mg/mL</strong></td></tr>
      </tbody></table>
      <ol class="small">${t("oselSteps")}</ol>
      <p class="small">${t("oselVehicleNote")}</p><p class="small"><strong>Vehicle reference: US FDA Tamiflu emergency compounding (6 mg/mL).</strong> Simple syrup is a listed vehicle. KCK Syrup Simplex contains methyl and propyl parabens; product-specific compatibility and beyond-use date are not established here. Use only a locally approved compounding formula; do not substitute this vehicle into the Malaysian sodium-benzoate formula or use the syrup container expiry as the compounded medicine expiry.</p></div>`;
    syr={drug:"oseltamivir",rows:[{low:mg}],freq:t("f_bd5"),rx:{code:"BD",dur:"5/7"}};
    note="Weight bands (age ≥1 year): ≤15 kg 30 mg; 15.1–23 kg 45 mg; 23.1–40 kg 60 mg; >40 kg 75 mg — twice daily for 5 days (Malaysia NAG; Tamiflu prescribing information Table 1). Emergency preparation from 75 mg capsules: Tamiflu prescribing information section 2.5, Tables 3–4 (final 6 mg/mL; volume includes overage).";
    caution="Use the compounded suspension only when the commercial oral suspension is unavailable. Renal dose adjustment may be required. Label 'Shake well before use'; discard any remainder after the course.";
    }
  } else if(tool==="adrenaline"){
    const mg=Math.min(weight*0.01,0.5); answer=`IM adrenaline 1 mg/mL (1:1000): <strong>${round(mg,2)} mg = ${round(mg,2)} mL</strong> into the outer mid-thigh.${age!==null?`<br>PP5 pre-hospital age-band dose: <strong>${age<6?"150 mcg (0.15 mL)":age<=12?"300 mcg (0.3 mL)":"500 mcg (0.5 mL)"}</strong>.`:""}`;
    note="PP5 Ch. 116: in hospital 10 mcg/kg (0.01 mL/kg of 1:1000), repeat after 5 min if no improvement; pre-hospital <6 y 150 mcg, 6–12 y 300 mcg, >12 y 500 mcg. Maximum 0.5 mg per dose.";
    caution="For suspected anaphylaxis only. Do not delay adrenaline for antihistamines or IV access.";
  } else if(tool==="amoxicillin-label125"){
    const band = age>=18 ? [250,500] : weight===6 ? null : weight===8 ? null : weight<6 ? [25,50] : weight<8 ? [50,100] : weight<=20 ? [weight*6.7,weight*13.3] : [250,500];
    const range=(lo,hi)=>`<strong>${round(lo,1)}–${round(hi,1)} mg/dose (${round(lo/25,2)}–${round(hi/25,2)} mL/dose)</strong>`;
    if(age<0.25){
      answer="Infant under 3 months: individual age-specific dosing and clinical assessment required; do not apply the bottle's 8-hourly schedule automatically.";
    } else if(Number.isFinite(conc)&&conc!==125){
      answer="This reference is fixed to 125 mg/5 mL. Correct the concentration or leave the optional strength field blank.";
    } else if(band===null){
      answer=weight===6 ? `At exactly 6 kg the printed bands overlap: up to 6 kg: ${range(25,50)}; 6–8 kg: ${range(50,100)}.` : `At exactly 8 kg the printed bands overlap: 6–8 kg: ${range(50,100)}; 8–20 kg: ${range(weight*6.7,weight*13.3)}.`;
      answer+=" Confirm the appropriate band and indication with the product insert/prescriber; no automatic selection.";
    } else {
      answer=range(band[0],band[1])+" every 8 hours (TDS) — manufacturer label reference only; not the NAG AOM/CAP or GAS regimen.";
    }
    note="Source: clinician-supplied photograph of Xepa bottle label (10 Dec 2026), strength 125 mg/5 mL as identified by clinician. Printed label: up to 6 kg 25–50 mg; 6–8 kg 50–100 mg; 8–20 kg 6.7–13.3 mg/kg/dose; above 20 kg and adults 250–500 mg, 8 hourly. Shake well before each dose. After reconstitution store in a cool, dry place below 25°C; use within 5 days. This is the storage period, not a fixed treatment duration.";
    caution="Product-label arithmetic only; not an indication-specific prescription. Verify actual bottle strength and full PI, age, allergy, renal function, bacterial diagnosis, dose and duration. For AOM/CAP or GAS use the appropriate diagnosis-linked regimen rather than this lower label range. Do not use in penicillin hypersensitivity. No prescription copying.";
  } else if(tool==="amoxicillin-high"){
    note='KKM NAG: <a href="https://sites.google.com/moh.gov.my/nag/contents/section-b-paediatrics/b9-otorhinolaryngology-infections" target="_blank" rel="noopener noreferrer">B9 (AOM)</a> and <a href="https://sites.google.com/moh.gov.my/nag/contents/section-b-paediatrics/b10-respiratory-infections" target="_blank" rel="noopener noreferrer">B10 (outpatient CAP)</a>. High-dose oral amoxicillin, when indicated: 80–90 mg/kg/day in 2 or 3 divided doses, max 1 g/dose. CAP max 3 g/day; verify duration, dose and diagnosis in the relevant pathway.';
    if(age<0.5||age>=18){
      answer="No automatic AOM/CAP dose for this age. Review the age-specific guideline.";
      caution="Suspected AOM in an infant under 6 months needs same-day assessment. For CAP at age 3–5 months, review NAG B10 and assess individually.";
    } else if(Number.isFinite(conc)&&conc!==125&&conc!==250){
      answer="Verify the bottle: supported strengths are plain amoxicillin 125 or 250 mg per 5 mL.";
    } else {
      const tds=Math.min(weight*30,1000), bd=Math.min(weight*45,1000);
      const strengths=Number.isFinite(conc)?[conc]:[125,250];
      const schedule=(mg,label)=>`<li><strong>${label}: ${round(mg,2)} mg/dose</strong> (${strengths.map(s=>`${Math.floor((mg*5/s+1e-9)*100)/100} mL at ${s} mg/5 mL`).join("; ")})</li>`;
      answer=`High-dose weight-based reference (90 mg/kg/day before caps). <strong>Choose one schedule only.</strong><ul>${schedule(tds,"TDS / every 8 hours")}${schedule(bd,"BD / every 12 hours")}</ul>`;
      caution="Do not use the TDS volume on a BD schedule or vice versa. Confirm indication, actual bottle strength, penicillin allergy and renal function. These are not GAS pharyngitis doses.";
    }
  } else if(tool==="coamox14"){
    // NAG: 80–90 mg/kg/day amoxicillin component in 2 doses. Max 3 g/day for AOM (C2, B9); 2 g/day for UTI (B13) and preseptal cellulitis (B7).
    const aom=Math.min(weight*90,3000)/2, other=Math.min(weight*90,2000)/2;
    answer=`14:1 formulation, 90 mg/kg/day amoxicillin component, every 12 hours:<br>• <strong>AOM (max 3 g/day): ${round(aom,1)} mg per dose</strong>${liquidText(aom,conc)}<br>• <strong>UTI / preseptal cellulitis (max 2 g/day): ${round(other,1)} mg per dose</strong>${liquidText(other,conc)}`;
    syr={drug:"coamox14",rows:aom===other?[{low:aom}]:[{name:"AOM (max 3 g/day)",low:aom,rxCode:"BD"},{name:"UTI / preseptal (max 2 g/day)",low:other,rxCode:"BD"}],freq:t("f_bd"),rx:{code:"BD"}};
    note="Malaysia NAG 2024: amoxicillin/clavulanate 14:1 80–90 mg/kg/day (amoxicillin component) PO in 2 divided doses — max 3 g/day for AOM (C2, B9); max 2 g/day for paediatric UTI (B13) and preseptal cellulitis (B7). Duration per diagnosis (AOM <2 y 7–10 days, ≥2 y 5–7 days; lower UTI 3–5 days; pyelonephritis 7–10 days).";
    caution="Enter the AMOXICILLIN COMPONENT in mg/5 mL, not the combined amoxicillin+clavulanate total. Confirm the exact formulation and indication.";
  } else if(tool==="azithro5"){
    const d1=Math.min(weight*10,500), d25=Math.min(weight*5,250);
    answer=`Day 1: <strong>${round(d1,1)} mg once daily</strong>${liquidText(d1,conc)}. Days 2–5: <strong>${round(d25,1)} mg once daily</strong>${liquidText(d25,conc)}.`;
    syr={drug:"azithromycin",rows:[{name:t("day1"),low:d1,rxCode:"OD day 1"},{name:t("day25"),low:d25,rxCode:"OD day 2-5"}],freq:t("f_od5")};
    note="Malaysia NAG 5-day regimen: 10 mg/kg on Day 1 (max 500 mg), then 5 mg/kg once daily on Days 2–5 (max 250 mg/day) for specific indications.";
    caution="Do not use azithromycin as a default antibiotic for uncomplicated URTI. Confirm indication and allergy context.";
  } else if(tool==="cefuroxime"){
    const daily=Math.min(weight*30,1000), mg=daily/2;
    answer=`Reference dose: <strong>${round(mg,1)} mg per dose</strong>${liquidText(mg,conc)} every 12 hours.`;
    syr={drug:"cefuroxime",rows:[{low:mg}],freq:t("f_bd"),rx:{code:"BD"}};
    note="Malaysia NAG: cefuroxime 30 mg/kg/day PO in 2 divided doses, max 1 g/day, for selected paediatric AOM/rhinosinusitis pathways.";
    caution="Use only for the relevant diagnosis and allergy pathway; severe immediate beta-lactam allergy requires separate review.";
  } else if(tool==="cephalexin"){
    const low=Math.min(weight*25,2000)/2, high=Math.min(weight*50,2000)/2;
    answer=`Reference range: <strong>${round(low,1)}–${round(high,1)} mg per dose</strong>${conc?` ≈ ${round(low*5/conc,2)}–${round(high*5/conc,2)} mL at ${conc} mg/5 mL`:""} every 12 hours.`;
    syr={drug:"cephalexin",rows:[{low,high}],freq:t("f_bd"),rx:{code:"BD"}};
    note="Malaysia NAG: cephalexin 25–50 mg/kg/day PO in 2 divided doses, max 2 g/day, for selected paediatric UTI/SSTI pathways.";
    caution="Select the exact dose and duration from the diagnosis-specific pathway; febrile/complicated UTI or severe SSTI needs separate assessment.";
  } else if(tool==="augmentin228"){
    if(age!==null && age<2/12){
      answer="<strong>Do not calculate from this tool for age under 2 months.</strong>";
      note="NAG 2024 does not give an oral 7:1 regimen for infants under 2 months; e.g. NAG B13 treats infection at 0–2 months with IV ampicillin + gentamicin.";
      caution="Use an age-appropriate neonatal/young-infant regimen and refer.";
    } else if(weight>40){
      answer="<strong>Weight exceeds the paediatric product-information table range.</strong>";
      note="Augmentin 228 mg/5 mL contains 200 mg amoxicillin + 28.5 mg clavulanate per 5 mL (7:1).";
      caution="Review the adult/adolescent regimen rather than extrapolating this paediatric calculator.";
    } else {
      const nagLow=weight*40/2, nagHigh=weight*50/2;
      const mlLow=nagLow*5/200, mlHigh=nagHigh*5/200;
      answer=`<strong>NAG 7:1 selected-pathway range:</strong> ${round(nagLow,1)}–${round(nagHigh,1)} mg amoxicillin component per dose = <strong>${round(mlLow,2)}–${round(mlHigh,2)} mL BD</strong> of Augmentin 228 mg/5 mL.`;
      note="This product is 200 mg amoxicillin + 28.5 mg clavulanate per 5 mL (7:1). NAG 2024: 7:1 formulation 40–50 mg/kg/day (amoxicillin component) PO in 2 divided doses (B7, B13; max 2 g/day — at ≤40 kg the upper value is ≤1 g per dose).";
      caution="Use the diagnosis-specific NAG pathway. Maximum amoxicillin/day differs by indication (for example AOM vs UTI/SSTI). Give at the start of a meal; avoid in significant beta-lactam allergy and review renal function.";
    }
  } else if(tool==="coamox7"){
    const lowDaily=Math.min(weight*40,2000), highDaily=Math.min(weight*50,2000), low=lowDaily/2, high=highDaily/2;
    answer=`7:1 formulation: <strong>${round(low,1)}–${round(high,1)} mg amoxicillin component per dose</strong>${conc?` ≈ ${round(low*5/conc,2)}–${round(high*5/conc,2)} mL at ${conc} mg amoxicillin/5 mL`:""} every 12 hours.`;
    syr={drug:"coamox7",rows:[{low,high}],freq:t("f_bd"),rx:{code:"BD"}};
    note="Malaysia NAG: 40–50 mg/kg/day of the amoxicillin component in 2 divided doses for selected 7:1 paediatric pathways; this calculator applies a 2 g/day amoxicillin cap.";
    caution="Some indications such as AOM use a different maximum and may favor 14:1 high-dose formulation. Confirm the formulation ratio, diagnosis and duration.";
  } else if(tool==="amox-gas"){
    const total=Math.min(weight*50,1000), bid=total/2;
    answer=`GAS pharyngitis: <strong>${round(total,1)} mg once daily</strong>${liquidText(total,conc)} OR <strong>${round(bid,1)} mg twice daily</strong>${liquidText(bid,conc)} for 10 days.`;
    syr={drug:"amoxicillin",rows:[{name:t("onceDaily"),low:total,rxCode:"OD x 10/7"},{name:t("orTwiceDaily"),low:bid,rxCode:"BD x 10/7"}],freq:t("f_10d"),maxMg:1000};
    note="Malaysia NAG: amoxicillin 50 mg/kg/day in 1 or 2 divided doses, max 1 g/day, total duration 10 days for GAS tonsillitis/pharyngitis.";
    caution="Use only when bacterial/GAS pharyngitis is sufficiently likely or confirmed; most sore throats are viral.";
  } else if(tool==="nitrofurantoin-uti"){
    const sr=Math.min(weight*2,100), ir=Math.min(weight*1,100);
    answer=`Paediatric lower UTI: sustained-release <strong>${round(sr,1)} mg q12h</strong>; immediate-release <strong>${round(ir,1)} mg q6h</strong>.`;
    note="Malaysia NAG: SR 2 mg/kg/dose q12h or immediate-release 1 mg/kg/dose q6h, max 100 mg/dose; typical lower-UTI duration 3–5 days.";
    caution="Not for febrile UTI/pyelonephritis. Verify formulation, age, renal function and swallowing suitability. FUKKM lists nitrofurantoin 100 mg tablet only — no syrup.";
  } else if(tool==="cloxacillin-ssti"){
    if(weight>=25){
      answer="For a child ≥25 kg, the NAG mild-SSTI pathway uses the adult oral reference: <strong>500 mg every 6 hours</strong>.";
    } else {
      const low=Math.min(weight*50/4,500), high=Math.min(weight*100/4,500), impHigh=Math.min(weight*100/4,250);
      answer=`Child <25 kg (abscess/cellulitis): <strong>${round(low,1)}–${round(high,1)} mg per dose q6h</strong> (max 2 g/day)${conc?` ≈ ${round(low*5/conc,2)}–${round(high*5/conc,2)} mL at ${conc} mg/5 mL`:""}.<br>Generalised impetigo: max 1 g/day → <strong>${Math.min(low,impHigh)>=impHigh?round(impHigh,1):round(Math.min(low,impHigh),1)+"–"+round(impHigh,1)} mg per dose q6h</strong>.`;
      syr={drug:"cloxacillin",rows:[{low,high}],freq:t("f_qid"),maxMg:500,rx:{code:"QID"}};
    }
    note="Malaysia NAG: cloxacillin 50–100 mg/kg/day PO in 4 divided doses for selected mild paediatric cellulitis/abscess; doses are specified for children <25 kg, then adult dosing is used.";
    caution="Abscess source control is central when indicated. Severe/systemic infection needs escalation and a different regimen.";
  } else if(tool==="acyclovir-varicella"){
    note='Sources: <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f352a641-988e-4878-8016-2b69cd6ee548" target="_blank" rel="noopener noreferrer">Acyclovir prescribing information</a>; <a href="https://www.cdc.gov/chickenpox/hcp/clinical-guidance/index.html" target="_blank" rel="noopener noreferrer">CDC varicella guidance</a>; <a href="https://www.medicines.org.uk/emc/product/11674/smpc" target="_blank" rel="noopener noreferrer">Example 800 mg dispersible product SmPC</a>. Reviewed 11 Dec 2026.';
    caution="Only when oral antiviral is clinically indicated, ideally within 24 hours of rash onset. Not routine for healthy children with typical uncomplicated chickenpox. Verify renal function, hydration, severity and exact product. Severe disease or immunocompromise requires urgent specialist assessment.";
    if(age<2||age>=18){
      answer="<strong>Outside this paediatric reference (age 2–17 years).</strong> Use age-specific clinical guidance; no dose generated.";
    }else if(Number.isFinite(conc)&&conc!==200){
      answer="<strong>Confirm commercial suspension 200 mg/5 mL or clear the concentration field.</strong> No volume generated for a different strength.";
    }else{
      const mg=Math.min(weight*20,800), ml=mg/40;
      answer=`Varicella treatment reference: <strong>${round(mg,1)} mg PO QID for 5 days</strong> (20 mg/kg/dose, maximum 800 mg/dose). Commercial 200 mg/5 mL suspension: <strong>${round(ml,2)} mL per dose</strong>; theoretical course volume ${round(ml*20,2)} mL before dispensing allowance.
      <div class="dose-caution"><strong>Only 800 mg tablets available?</strong><br>Do not prepare a multi-dose bottle from tablets and water. Some dispersible products permit dispersing the whole dose in at least 50 mL water. This does not establish uniformity for withdrawing a partial dose. If the required dose is less than 800 mg, use commercial suspension or a pharmacist-validated compounding / product-specific fractional dispersion protocol. Do not give a partial volume of an unvalidated mixture or automatically round to half/whole tablets. For a confirmed full 800 mg dose, follow the exact product directions and consume the entire dispersion immediately.</div>
      <p class="small"><strong>Arithmetic example only — not administration instructions:</strong> 23 kg gives 460 mg/dose. If a validated preparation were exactly 800 mg in a final volume of 50 mL (16 mg/mL), the theoretical volume would be 28.75 mL. No verified 800 mg/50 mL partial-dose procedure is established here.</p>
      <p class="small"><strong>Arahan penjaga (suspension 200 mg/5 mL):</strong> Goncang botol, sukat dos yang disahkan dengan oral syringe, beri 4 kali sehari selama 5 hari. Pastikan anak minum secukupnya. Jangan gunakan bancuhan tablet separa tanpa pengesahan ahli farmasi.</p>`;
      syr={drug:"acyclovir",rows:[{low:mg}],freq:t("f_qid5"),maxMg:800,rx:{code:"QID",dur:"5/7"}};
    }
  } else if(tool==="aeba-bundle"){
    const salbWeight=Math.min(weight*0.15,5);
    const salbBand=age===null?null:(age<=5?2.5:5);
    const mdi=age===null?"Enter age for MDI age-band dose.":(age<=6?"4–6 puffs via spacer":"8–10 puffs via spacer");
    const iprat=age===null?"Enter age for ipratropium age-band dose.":(age<6?"125–250 mcg nebulised":"250–500 mcg nebulised");
    let predCap=null, predCapText="Enter age for age-specific prednisolone maximum.";
    if(age!==null){
      if(age<2){predCap=10;predCapText="max 10 mg/day (<2 y)";}
      else if(age<6){predCap=20;predCapText="max 20 mg/day (2–5 y)";}
      else if(age<12){predCap=40;predCapText="age-specific max 30–40 mg/day (6–11 y)";}
      else {predCap=50;predCapText="age-specific max 40–50 mg/day (≥12 y)";}
    }
    const predLow=predCap===null?weight:Math.min(weight,predCap), predHigh=predCap===null?weight*2:Math.min(weight*2,predCap);
    const hydLow=Math.min(weight*4,100), hydHigh=Math.min(weight*5,100);
    const mgso4=Math.min(weight*50,2000), mgso4ml=mgso4/500;
    answer=`<strong>AEBA quick-dose bundle</strong>
      <ul>
        <li><strong>Salbutamol MDI + spacer:</strong> ${mdi}; may repeat q20 min ×3 in the first hour.</li>
        <li><strong>Salbutamol neb:</strong> 0.15 mg/kg = ${round(salbWeight,2)} mg (max 5 mg)${salbBand!==null?`; protocol age-band ${salbBand} mg`:""}. If 5 mg/mL concentrate: ${round(salbWeight/5,2)} mL drug + ${round(2.5-salbWeight/5,2)} mL sterile NS 0.9% to final 2.5 mL (salbutamol alone, suitable device only). Ready-to-use nebules generally undiluted; account for ipratropium separately.</li>
        <li><strong>Ipratropium neb (severe):</strong> ${iprat}; q20 min ×3 in first hour.</li>
        <li><strong>Prednisolone PO:</strong> ${round(predLow,1)}–${round(predHigh,1)} mg/day (1–2 mg/kg/day; ${predCapText}).</li>
        <li><strong>Hydrocortisone IV:</strong> ${round(hydLow,1)}–${round(hydHigh,1)} mg/dose q6h (4–5 mg/kg/dose; max 100 mg).</li>
        <li><strong>MgSO₄ 50% IV:</strong> ${round(mgso4,0)} mg = ${round(mgso4ml,2)} mL over 20 min (50 mg/kg, max 2 g).</li>
        <li><strong>Budesonide neb adjunct:</strong> 0.5 mg/dose ×3 within first hour in severe/life-threatening AEBA; max 2 mg/day.</li>
      </ul>`;
    note="MOH/MPA Paediatric Protocols 5th ed. Use pMDI + spacer preferentially in mild–moderate AEBA; oxygen-driven nebulisation + ipratropium is used in severe/life-threatening AEBA. Give systemic corticosteroid early.";
    caution="This bundle does not replace severity assessment. Oxygen if SpO₂ <94%, target 94–98%. Life-threatening signs or failure to improve require immediate ED/PICU-level escalation.";
  } else if(tool==="hydrocortisone-iv-asthma"){
    const low=Math.min(weight*4,100), high=Math.min(weight*5,100);
    answer=`Hydrocortisone IV: <strong>${round(low,1)}–${round(high,1)} mg per dose every 6 hours</strong> (4–5 mg/kg/dose; max 100 mg/dose).`;
    note="MOH/MPA Paediatric Protocols 5th ed.: IV corticosteroid is indicated when the child is vomiting/unable to tolerate oral therapy or has severe/life-threatening AEBA.";
    caution="Oral and IV systemic corticosteroids have similar efficacy when oral medication can be tolerated; oral route is preferred when appropriate.";
  } else if(tool==="ipratropium-neb-asthma"){
    const dose=age===null?"Enter age to select dose.":(age<6?"125–250 mcg":"250–500 mcg");
    answer=`Ipratropium nebuliser: <strong>${dose}</strong>. In severe AEBA, may administer every 20 minutes ×3 in the first hour.`;
    note="Frequent ipratropium with SABA may continue for up to the second hour in severe attacks, then should be spaced to q4–6h or discontinued according to response.";
    caution="Ipratropium is an add-on to SABA in severe/life-threatening AEBA, not a substitute for salbutamol.";
  } else if(tool==="magnesium-iv-asthma"){
    const mg=Math.min(weight*50,2000), ml=mg/500;
    answer=`Magnesium sulphate 50%: <strong>${round(mg,0)} mg = ${round(ml,2)} mL IV over 20 minutes</strong> (50 mg/kg, max 2 g).`;
    note="MOH/MPA Paediatric Protocols 5th ed.: IV MgSO₄ is an adjunct/second-line option for severe or life-threatening AEBA not responding adequately to first-line inhaled therapy.";
    caution="Monitor blood pressure and cardiorespiratory status. PP5 gives 50 mg/kg (0.1 mL/kg of 50%) without a stated maximum; this calculator applies a 2 g safety cap — verify local unit policy for larger children.";
  } else if(tool==="budesonide-neb-asthma"){
    answer="<strong>Budesonide nebulised 0.5 mg/dose ×3 doses within the first hour</strong>; maximum total daily dose 2 mg.";
    note="MOH/MPA Paediatric Protocols 5th ed.: may be mixed with SABA/SAMA and considered in severe/life-threatening AEBA.";
    caution="Nebulised budesonide is an adjunct; it does not replace systemic corticosteroid in severe/life-threatening AEBA.";
  } else if(tool==="prednisolone-sore-throat"){
    const mg=Math.min(weight,50);
    answer=`<strong>${round(mg,2)} mg PO STAT — one dose only.</strong>${[3,5,15].includes(conc)?liquidText(mg,conc):""}<br>Reference volumes (confirm actual bottle strength):<br>${[3,5,15].map(c=>`${c} mg/5 mL: <strong>${round(mg*5/c,2)} mL</strong>`).join("<br>")}`;
    note='RCH Sore throat: prednisolone 1 mg/kg (maximum 50 mg) orally once for severe pain despite simple analgesia. <a href="https://www.rch.org.au/clinicalguide/guideline_index/sore_throat/" target="_blank" rel="noopener noreferrer">Source guideline</a>.';
    caution="Not routine for uncomplicated tonsillitis/pharyngitis. Exclude airway red flags, quinsy/deep neck infection and contraindications first. Verify concentration and suitability of volume; large syrup volumes may warrant a more concentrated formulation. Do not repeat routinely or prescribe a 3–5 day course. Steroid does not replace analgesia, hydration or indicated antibiotics.";
    if(age<5) caution+=" Age below 5 years: limited evidence; individualized assessment required, especially in infants. Calculated volume is a reference only, not a recommendation to administer.";
    if(age>=18) caution+=" Adult patient: paediatric RCH regimen displayed for arithmetic reference only; confirm indication and adult regimen independently.";
  } else if(tool==="prednisolone-asthma"){
    let cap=null, capText="Enter age to apply the age-specific maximum.";
    if(age!==null){ 
      if(age<2){cap=10;capText="max 10 mg/day (<2 years)";}
      else if(age<6){cap=20;capText="max 20 mg/day (2–5 years)";}
      else if(age<12){cap=40;capText="age-specific maximum 30–40 mg/day (6–11 years)";}
      else {cap=50;capText="age-specific maximum 40–50 mg/day (≥12 years)";}
    }
    const low=cap===null?weight:Math.min(weight,cap), high=cap===null?weight*2:Math.min(weight*2,cap);
    answer=`Acute asthma: <strong>${round(low,1)}–${round(high,1)} mg/day</strong>${conc?` ≈ ${round(low*5/conc,2)}–${round(high*5/conc,2)} mL/day at ${conc} mg/5 mL`:""} (${capText}).`;
    syr={drug:"prednisolone",rows:[{name:t("lowDose"),low},{name:t("highDose"),low:high}],freq:t("f_pred"),rx:{code:"OD",dur:"3-5/7"}};
    note="MOH/MPA Paediatric Protocols 5th ed.: prednisolone 1–2 mg/kg/day; usually 3–5 days in children and 5–7 days in adolescents ≥12 years. Weaning is unnecessary unless systemic steroid exceeds 14 days.";
    caution="Give systemic corticosteroid early in AEBA. Use IV hydrocortisone if vomiting/unable to tolerate PO or in severe/life-threatening exacerbation.";
  } else if(tool==="salbutamol-neb"){
    const mg=Math.min(weight*0.15,5), band=age===null?"Enter age for the protocol age-band reference.":(age<=5?"Age-band reference: 2.5 mg/dose for age ≤5 years.":"Age-band reference: 5 mg/dose for age >5 years.");
    answer=`Weight-based reference: <strong>${round(mg,2)} mg/dose</strong>. If using 5 mg/mL concentrate: <strong>${round(mg/5,2)} mL drug + ${round(2.5-mg/5,2)} mL sterile NS 0.9%</strong> to final 2.5 mL (salbutamol alone; check device fill volume). Ready-to-use nebules generally undiluted. ${band}`;
    note="MOH Paediatric Protocols 5th ed.: nebulised salbutamol 0.15 mg/kg; ≤5 years 2.5 mg/dose and >5 years 5 mg/dose.";
    caution="Acute asthma requires severity assessment and escalation when indicated. The generic mg/5 mL field is not used for this calculator. Verify formulation, device fill volume and local protocol. Do not use the salbutamol-only dilution for combined ipratropium nebulisation.";
  } else if(tool==="ors-plan-b"){
    const total=weight*75, hourly=total/4;
    answer=`Plan B ORS: <strong>${round(total,0)} mL over 4 hours</strong> (about <strong>${round(hourly,0)} mL/hour</strong> if evenly distributed).`;
    note="MOH Paediatric Protocols 5th ed.: for some dehydration, approximate ORS volume over the first 4 hours = weight (kg) × 75 mL, followed by reassessment.";
    caution="Shock/severe dehydration requires a different resuscitation pathway.";
  } else if(tool==="maintenance-fluid"){
    let daily;
    if(weight<=10) daily=weight*100;
    else if(weight<=20) daily=1000+(weight-10)*50;
    else daily=1500+(weight-20)*20;
    answer=`Holliday–Segar maintenance: <strong>${round(daily,0)} mL/24 h</strong> ≈ <strong>${round(daily/24,1)} mL/h</strong>.`;
    note="MOH Paediatric Protocols: 100 mL/kg for the first 10 kg, 50 mL/kg for the next 10 kg, then 20 mL/kg for each kg above 20.";
    caution="This estimates maintenance for a generally well child. Clinical states such as cardiac/renal disease, CNS disease, sepsis, bronchiolitis, DKA or electrolyte disorders may require restriction or a different fluid plan.";
  } else if(tool==="maintenance-deficit"){
    let daily;
    if(weight<=10) daily=weight*100;
    else if(weight<=20) daily=1000+(weight-10)*50;
    else daily=1500+(weight-20)*20;
    if(dehydration===null || dehydration<=0){
      answer=`Maintenance: <strong>${round(daily,0)} mL/24 h</strong> ≈ <strong>${round(daily/24,1)} mL/h</strong>. Enter dehydration % to calculate deficit.`;
      note="Deficit (mL) = dehydration fraction × weight (kg) × 1000.";
      caution="Do not use a calculated deficit alone to manage shock or severe dehydration.";
    } else {
      const deficit=dehydration/100*weight*1000;
      const combined=daily+deficit;
      answer=`Maintenance <strong>${round(daily,0)} mL/24 h</strong> + estimated ${round(dehydration,1)}% deficit <strong>${round(deficit,0)} mL</strong> = <strong>${round(combined,0)} mL</strong> before ongoing losses, if the deficit were replaced over 24 h.`;
      note=`Illustrative 24-h average: ${round(combined/24,1)} mL/h. MOH Paediatric Protocols notes that the actual deficit replacement period depends on the condition and ongoing reassessment.`;
      caution="Shock requires immediate resuscitation first. Hypernatraemia, DKA, meningitis and other special states need slower/specific correction; replace ongoing losses separately.";
    }
  }
  const label=els.doseSelect.options[els.doseSelect.selectedIndex].text;
  els.dose.innerHTML=`<h3>${t("doseResult")} — ${label}</h3>${weightWarn?`<p class="dose-warn">⚠️ ${weightWarn}</p>`:""}<div class="dose-answer">${answer}${syr?syrupBlock(syr):""}<p class="small">Reference only — verify exact dose, formulation, indication and patient factors. Prescription copying disabled pending validation.</p></div><p class="small">${note}</p><p class="dose-caution">${caution}</p>`; els.dose.classList.remove("hidden");
}
els.search.addEventListener("input",()=>{openId=null; if(els.search.value.trim() && activeCategory!=="All"){activeCategory="All";renderCategories();} render();});
els.clear.addEventListener("click",()=>{els.search.value="";activeCategory="All";openId=null;renderCategories();render();els.search.focus();});
[els.age,els.weight,els.concentration,els.dehydration].forEach(el=>el.addEventListener("input",doseTool));
els.dose.addEventListener("click",async e=>{
  const b=e.target.closest(".rx-copy"); if(!b) return;
  const ok=await copyText(b.dataset.rx);
  const old=b.innerHTML; b.innerHTML=ok?`✓ ${t("copied")}`:t("copyFail"); b.classList.add("done");
  setTimeout(()=>{b.innerHTML=old;b.classList.remove("done");},1600);
});
els.doseSelect.addEventListener("change",()=>{els.concentration.value="";doseTool();});
const doseToggle=document.getElementById("doseToggle"), dosePanelWrap=document.getElementById("doseTools");
function setDoseOpen(open,scroll=true){
  dosePanelWrap.classList.toggle("hidden",!open);
  doseToggle.setAttribute("aria-expanded",String(open));
  doseToggle.textContent=t(open?"doseBtnClose":"doseBtn");
  if(open&&scroll){dosePanelWrap.scrollIntoView({behavior:"smooth",block:"start"});setTimeout(()=>els.doseSelect.focus({preventScroll:true}),350);}
}
doseToggle.addEventListener("click",()=>setDoseOpen(dosePanelWrap.classList.contains("hidden")));
els.results.addEventListener("click",e=>{
  const b=e.target.closest(".tool-link"); if(!b) return;
  setDoseOpen(true,false);
  els.doseSelect.value=b.dataset.tool; els.concentration.value=""; doseTool();
  document.getElementById("doseTools").scrollIntoView({behavior:"smooth",block:"start"});
  if(!els.weight.value) setTimeout(()=>els.weight.focus({preventScroll:true}),400);
});
// card interactions: favourite star + record as recently viewed
els.results.addEventListener("click",e=>{
  const rw=e.target.closest(".case-row"); if(rw){openCase(rw.dataset.open);return;}
  const go=e.target.closest(".gal-open"); if(go){const im=(window.CASE_IMAGES[go.dataset.id]||[])[+go.dataset.i]; if(im) openLightbox(im); return;}
  if(e.target.closest("#backToList")){const id=openId; openId=null; render(); const el=els.results.querySelector(`[data-open="${id}"]`); if(el) el.scrollIntoView({block:"center"}); else document.getElementById("results").scrollIntoView({block:"start"}); return;}
  const st=e.target.closest(".star"); if(st){toggleFav(st.dataset.id);return;}
  const cc=e.target.closest(".counsel-copy"); if(cc){const c=cases.find(x=>x.id===cc.dataset.id); if(c){copyText(counselText(c)).then(ok=>{const old=cc.innerHTML;cc.innerHTML=ok?`✓ ${t("copied")}`:t("copyFail");cc.classList.add("done");setTimeout(()=>{cc.innerHTML=old;cc.classList.remove("done");},1600);});} return;}
  const cd=e.target.closest(".case-card"); if(cd && !e.target.closest("a")) addRecent(cd.dataset.id);
});
// scores & CrCl panel
const scoreToggle=document.getElementById("scoreToggle"), scoreWrap=document.getElementById("scoreTools");
function setScoreOpen(open){
  scoreWrap.classList.toggle("hidden",!open); scoreToggle.setAttribute("aria-expanded",String(open));
  scoreToggle.textContent=t(open?"toolsBtnClose":"toolsBtn");
  if(open){ if(window.renderScores) renderScores(scoreWrap); scoreWrap.scrollIntoView({behavior:"smooth",block:"start"}); }
}
scoreToggle.addEventListener("click",()=>setScoreOpen(scoreWrap.classList.contains("hidden")));
const normToggle=document.getElementById("normToggle"), normWrap=document.getElementById("normTools");
function setNormOpen(open){
  normWrap.classList.toggle("hidden",!open); normToggle.setAttribute("aria-expanded",String(open));
  normToggle.textContent=t(open?"normBtnClose":"normBtn");
  if(open){ if(window.renderNormals) renderNormals(normWrap); normWrap.scrollIntoView({behavior:"smooth",block:"start"}); }
}
normToggle.addEventListener("click",()=>setNormOpen(normWrap.classList.contains("hidden")));
scoreWrap.addEventListener("click",e=>{const b=e.target.closest(".tool-link"); if(!b) return; setDoseOpen(true,false); els.doseSelect.value=b.dataset.tool; els.concentration.value=""; doseTool(); dosePanelWrap.scrollIntoView({behavior:"smooth",block:"start"});});
// language
const langBtn=document.getElementById("langToggle");
function syncLangUi(){
  applyI18n(); langBtn.textContent=t("langBtn"); markSuspendedOptions();
  document.getElementById("versionBadge").textContent=`v3.0 safety review · ${cases.length} ${t("topics")} · NAG 23 Nov 2026`;
  doseToggle.textContent=t(dosePanelWrap.classList.contains("hidden")?"doseBtn":"doseBtnClose");
  scoreToggle.textContent=t(scoreWrap.classList.contains("hidden")?"toolsBtn":"toolsBtnClose");
  normToggle.textContent=t(normWrap.classList.contains("hidden")?"normBtn":"normBtnClose");
}
langBtn.addEventListener("click",()=>setLang(getLang()==="ms"?"en":"ms"));
document.addEventListener("langchange",()=>{syncLangUi();renderCategories();render();doseTool();if(!scoreWrap.classList.contains("hidden")&&window.renderScores) renderScores(scoreWrap);if(!normWrap.classList.contains("hidden")&&window.renderNormals) renderNormals(normWrap);});
syncLangUi();renderCategories();renderQuick();renderPersonal();render();doseTool();
