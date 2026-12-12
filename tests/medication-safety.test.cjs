const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const src=fs.readFileSync('app.js','utf8');
const register=require('../clinical-validation-register.json');
test('all calculator branches are inventoried',()=>assert.deepEqual([...new Set([...src.matchAll(/tool==="([^"]+)"/g)].map(x=>x[1]))].sort(),register.calculators.map(x=>x.id).sort()));
test('no unreviewed tool marked clinically validated',()=>{for(const x of register.calculators)assert.equal(x.status,'pending_validation')});
test('all suspended calculators remain blocked',()=>{const m=src.match(/const blocked = (\[[^\n]*\]);/);assert.ok(m);const blocked=JSON.parse(m[1]);for(const x of register.calculators.filter(x=>x.availability==='suspended'))assert.ok(blocked.includes(x.id));});
test('actual safety guard rejects invalid inputs and suspended tools',()=>{const guard=src.slice(src.indexOf('  const blocked ='),src.indexOf('  let answer="",note=""'));assert.ok(guard.includes('safetyError'));const run=(age,weight,conc,tool)=>{const el=(value)=>({value,validity:{}});const dose={innerHTML:'',classList:{remove(){}}};const result=vm.runInNewContext('(function(){'+guard+';return "allowed";})()', {age,weight,conc,tool,els:{age:el(age),weight:el(weight),concentration:el(conc),dehydration:el(''),dose}});return result;};assert.equal(run(null,15,'','paracetamol'),undefined);assert.equal(run(4,151,'','paracetamol'),undefined);assert.equal(run(4,15,0,'paracetamol'),undefined);for(const x of register.calculators.filter(x=>x.availability==='suspended'))assert.equal(run(4,15,'',x.id),undefined);assert.equal(run(4,15,'','paracetamol'),'allowed');});


test('dose-specific arithmetic boundaries in actual calculator branches (not clinical approval)',()=>{
 const evaluate=(id,body,weight)=>{const start=src.indexOf('if(tool==="'+id+'"){');assert.ok(start>=0);const next=src.indexOf('} else if(tool===',start+1);const tail=src.slice(start,next<0?undefined:next);const m=tail.match(body);assert.ok(m,'formula missing: '+id);return vm.runInNewContext(m[1],{weight,Math});};
 for(const [w,expected] of [[10,450],[22,990],[23,1000],[40,1000]])assert.equal(evaluate('amoxicillin-high',/, bd=([^;]+);/,w),expected);
 for(const [w,expected] of [[10,300],[33,990],[34,1000],[40,1000]])assert.equal(evaluate('amoxicillin-high',/const tds=(Math\.min\(weight\*30,1000\)), bd=/,w),expected);
 for(const [w,expected] of [[10,150],[70,1000]])assert.equal(evaluate('paracetamol',/const mg=([^;]+);/,w),expected);
 for(const [w,expected] of [[10,100],[110,1000]])assert.equal(evaluate('paracetamol-dengue',/const mg=([^;]+);/,w),expected);
 for(const [w,expected] of [[10,100],[40,400],[50,500],[60,500]])assert.equal(evaluate('azithro5',/const d1=(Math\.min\(weight\*10,500\)), d25=/,w),expected);
 for(const [w,expected] of [[10,750],[20,1500]])assert.equal(evaluate('ors-plan-b',/const total=([^,]+), hourly=/,w),expected);
});

test('suspended labels in cards/dropdown match the safety guard list',()=>{
 const guard=JSON.parse(src.match(/const blocked = (\[[^\n]*\]);/)[1]);
 const labels=JSON.parse(src.match(/const SUSPENDED_TOOLS = (\[[^\n]*\]);/)[1]);
 assert.deepEqual([...labels].sort(),[...guard].sort());
});

test('oseltamivir: infants blocked in branch; compounding table matches Tamiflu label Tables 3-4',()=>{
 const start=src.indexOf('if(tool==="oseltamivir"){'); const body=src.slice(start, src.indexOf('} else if(tool==="adrenaline"){'));
 assert.ok(/if\(age<1\)\{ answer=/.test(body),'infant block missing');
 const comp=body.match(/const COMP = (\{[^\n]+\});/); assert.ok(comp);
 const COMP=JSON.parse(JSON.stringify(vm.runInNewContext('('+comp[1]+')')));
 assert.deepEqual(COMP,{30:[75,6,5,69],45:[100,8,7,91],60:[125,10,8,115],75:[150,12,10,137]});
 for(const [mg,[vol,caps,water,veh]] of Object.entries(COMP)){ assert.ok(caps*75/vol>=6, 'concentration at least 6 mg/mL incl. overage'); assert.ok(vol*6>=mg*10, 'enough for 10 doses'); }
});

test('re-enabled calculators: arithmetic boundaries vs PP5 / NAG (not clinical approval)',()=>{
 const ev=(id,re,ctx)=>{const st=src.indexOf('if(tool==="'+id+'"){');assert.ok(st>=0,id);const m=src.slice(st).match(re);assert.ok(m,'formula missing: '+id);return vm.runInNewContext(m[1],Object.assign({Math},ctx));};
 // co-amoxiclav 14:1: AOM cap 3 g/day (1.5 g/dose), UTI/preseptal cap 2 g/day (1 g/dose)
 assert.equal(ev('coamox14',/const aom=(.+?), other=/,{weight:40}),1500);
 assert.equal(ev('coamox14',/, other=(.+?);/,{weight:40}),1000);
 assert.equal(ev('coamox14',/const aom=(.+?), other=/,{weight:10}),450);
 // MgSO4 50 mg/kg with 2 g safety cap
 assert.equal(ev('magnesium-iv-asthma',/const mg=(.+?), ml=/,{weight:20}),1000);
 assert.equal(ev('magnesium-iv-asthma',/const mg=(.+?), ml=/,{weight:60}),2000);
 // croup nebulised adrenaline 0.5 mL/kg max 5 mL; dexamethasone 0.15 mg/kg
 assert.equal(ev('dexamethasone-croup',/adrMl=([^;]+);/,{weight:8}),4);
 assert.equal(ev('dexamethasone-croup',/adrMl=([^;]+);/,{weight:20}),5);
 assert.equal(ev('dexamethasone-croup',/const mild=(.+?), modLo/,{weight:12}),12*0.15);
 // seizure: IV/IN midazolam 0.2 mg/kg max 10 mg
 assert.equal(ev('seizure-benzo',/const mid=(.+?), diazMax/,{weight:12}),12*0.2);
 assert.equal(ev('seizure-benzo',/const mid=(.+?), diazMax/,{weight:60}),10);
 // cloxacillin <25 kg: 50–100 mg/kg/day q6h, max 500 mg/dose (2 g/day)
 assert.equal(ev('cloxacillin-ssti',/high=(.+?), impHigh/,{weight:24}),500);
});


test('GI reference tools: strength, age boundaries, daily cap and restricted medicines',()=>{
 const start=src.indexOf('function giReference('), end=src.indexOf('function doseTool(){',start);
 assert.ok(start>=0&&end>start);
 const run=vm.runInNewContext(src.slice(start,end)+';giReference');
 for(const a of [6,8,12.9])assert.match(run('gi-hyoscine',a,23,5).answer,/10 mL per dose/);
 for(const a of [5.99,13,NaN])assert.match(run('gi-hyoscine',a,23,5).answer,/Outside/);
 for(const c of [NaN,0,10])assert.match(run('gi-hyoscine',8,23,c).answer,/Confirm/);
 assert.match(run('gi-dimenhydrinate',8,23,15).answer,/Maximum 150 mg = 50 mL/);
 assert.match(run('gi-dimenhydrinate',8,23,5).answer,/Confirm/);
 assert.match(run('gi-dimenhydrinate',5,18,15).answer,/Outside/);
 assert.match(run('gi-dimenhydrinate',8,0,15).answer,/Outside/);
 assert.ok(8.4*15/5>=25 && 16.6*15/5<=50 && 50*15/5===150);
 for(const id of ['gi-lomotil','gi-maxolon','gi-domperidone'])assert.match(run(id,8,23,5).answer,/No automatic/);
});


test('25 mg/5 mL dimenhydrinate references and NPRA liquid restriction',()=>{
 const start=src.indexOf('function giReference('), end=src.indexOf('function doseTool(){',start);
 const run=vm.runInNewContext(src.slice(start,end)+';giReference');
 for(const a of [2,5.99])assert.match(run('gi-dimenhydrinate',a,18,25).answer,/75 mg \(15 mL\)/);
 for(const a of [7,12.9])assert.match(run('gi-dimenhydrinate',a,23,25).answer,/150 mg \(30 mL\)/);
 for(const a of [6,6.99])assert.match(run('gi-dimenhydrinate',a,20,25).answer,/check the exact product/);
 for(const a of [1.99,13])assert.match(run('gi-dimenhydrinate',a,18,25).answer,/Outside/);
 assert.match(run('gi-lomotil',8,23,5).note,/NPRA DRGD July 2026/);
 assert.equal(25*5/25,5);assert.equal(150*5/25,30);
});


test('Smecta sachets: age limits, 7-day course, formulation and ORS warnings',()=>{
 const start=src.indexOf('function giReference('), end=src.indexOf('function doseTool(){',start);
 const run=vm.runInNewContext(src.slice(start,end)+';giReference');
 for(const a of [0.75,1.99,NaN])assert.match(run('gi-smecta',a,10,NaN).answer,/No dose generated/);
 for(const a of [2,6,17.99]){
  const r=run('gi-smecta',a,20,NaN);
  assert.match(r.answer,/4 sachets\/day \(12 g\/day\)/);
  assert.match(r.answer,/2 sachets\/day \(6 g\/day\)/);
  assert.match(r.answer,/20 sachets/);
  assert.match(r.caution,/ORS is primary/);
  assert.match(r.caution,/pregnancy\/breastfeeding/);
 }
 assert.match(run('gi-smecta',18,60,NaN).answer,/usual 3 sachets\/day/);
 assert.match(run('gi-smecta',8,23,15).answer,/Clear the liquid-strength field/);
 assert.match(run('gi-smecta',8,0,NaN).answer,/No dose generated/);
});


test('NPRA reference library preserves regulatory and clinical distinctions',()=>{
 const npra=require('../npra-safety.js');
 assert.equal(npra.rows.filter(x=>x.kind==='ingredient').length,48);
 assert.equal(npra.rows.filter(x=>x.kind==='combination').length,15);
 assert.equal(npra.rows.filter(x=>x.kind==='restricted').length,49);
 assert.ok(npra.search('Lomotil','restricted').some(x=>/oral liquid antidiarrhoeal/i.test(x.detail)));
 assert.ok(npra.search('loperamide','restricted').some(x=>/oral liquid antidiarrhoeal/i.test(x.detail)));
 assert.ok(npra.search('paracetamol','restricted').some(x=>/500 mg\/5 mL/.test(x.detail)));
 assert.ok(npra.search('ampicillin cloxacillin','combination').some(x=>/not an automatic ban on separate prescriptions/.test(x.detail)));
 assert.ok(npra.search('domperidone clarithromycin','clinical').some(x=>/QT prolongation/.test(x.detail)));
 assert.equal(npra.search('not-a-real-drug-xyz').length,0);
 assert.ok(npra.rows.every(x=>x.source.startsWith('https://')));
 const html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
 assert.match(html,/id="npraSafety"/);
 assert.match(html,/npra-safety\.js/);
 assert.match(html,/No-match results do not mean safe/);
 assert.match(sw,/npra-safety\.js/);
});


test('amoxicillin 125 mg/5 mL label: fixed strength, bands, overlaps and young infant warning',()=>{
 const start=src.indexOf('} else if(tool==="amoxicillin-label125"){');
 const end=src.indexOf('} else if(tool==="amoxicillin-high"){',start);
 assert.ok(start>=0 && end>start);
 const body=src.slice(start+'} else if(tool==="amoxicillin-label125"){'.length,end);
 const run=(age,weight,conc=125)=>vm.runInNewContext('(function(){let answer="",note="",caution="";'+body+';return answer;})()', {age,weight,conc,round:(x,n)=>Math.round(x*10**n)/10**n});
 assert.match(run(1,5),/25–50 mg\/dose \(1–2 mL\/dose\)/);
 assert.match(run(1,7),/50–100 mg\/dose \(2–4 mL\/dose\)/);
 assert.match(run(3,15),/100.5–199.5 mg\/dose \(4.02–7.98 mL\/dose\)/);
 assert.match(run(7,21),/250–500 mg\/dose \(10–20 mL\/dose\)/);
 assert.match(run(1,6),/overlap/);
 assert.match(run(1,8),/overlap/);
 assert.match(run(0.16,5),/under 3 months/);
 assert.match(run(3,15,250),/fixed to 125/);
});

test('actual dose output separates amoxicillin schedules and uses weight for PCM',()=>{
 const body=src.slice(src.indexOf('function doseTool(){'),src.indexOf('els.search.addEventListener("input"'));
 const run=(tool,age,weight,conc='')=>{
   const el=(value)=>({value:String(value),validity:{},classList:{remove(){},add(){}}});
   const els={age:el(age),weight:el(weight),concentration:el(conc),dehydration:el(''),dose:el(''),doseSelect:{value:tool,options:[{text:tool}],selectedIndex:0}};
   vm.runInNewContext(body+';doseTool();',{els,t:k=>k,round:(x,n)=>Math.round(x*10**n)/10**n});
   return els.dose.innerHTML;
 };
 const high=run('amoxicillin-high',2,10,125);
 assert.match(high,/TDS \/ every 8 hours: 300 mg\/dose.*12 mL at 125/);
 assert.match(high,/BD \/ every 12 hours: 450 mg\/dose.*18 mL at 125/);
 assert.match(high,/Choose one schedule only/);
 assert.match(run('amoxicillin-high',0.4,6,125),/No automatic/);
 const pcm=run('paracetamol',2,10);
 assert.match(pcm,/150 mg per dose.*6\.25 mL per dose.*3 mL per dose.*600 mg/);
 assert.match(run('paracetamol',8,10,250),/150 mg per dose/);
 assert.doesNotMatch(run('paracetamol',8,10,250),/6\.25 mL/);
 assert.match(run('paracetamol',0.16,5,120),/urgent assessment/);
 assert.match(run('paracetamol',2,10,125),/Recheck the bottle/);
});

test('baby ear guide embeds only age-verified local photographs, with a diagram for perforation',()=>{
 const page=fs.readFileSync('index.html','utf8');
 const start=page.indexOf('id="babyEarGuide"'),end=page.indexOf('</section>',start);
 assert.ok(start>=0&&end>start);
 const section=page.slice(start,end);
 const sources=[...section.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(m=>m[1]);
 const images=[...new Set(sources.filter(s=>s.endsWith('.jpg'))) ].sort();
 assert.deepEqual(images,['aom','cerumen','neonatal-otorrhoea','ome'].map(s=>'images/paeds-ear/'+s+'.jpg'));
 assert.ok(sources.includes('images/derm/baby-ear-perforation.svg'));
 assert.ok(sources.every(s=>s.startsWith('images/paeds-ear/')||s.startsWith('images/derm/')));
 assert.doesNotMatch(section,/data-remote-photo|onerror=|perforated-aom\.jpg/);
 assert.doesNotMatch(fs.readFileSync('sw.js','utf8'),/perforated-aom\.jpg/);
});

test('rash spot guide keeps referral red flags outside the filter and opens from the dashboard',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert.match(html,/<button[^>]+data-target="rashGuide"[^>]*>/);
 assert.match(html,/<details[^>]+id="rashGuide"[^>]+tabindex="-1"/);
 assert.ok(html.indexOf('id="rashRedFlags"')<html.indexOf('id="rashCards"'));
 assert.equal((html.match(/<article data-rash-card /g)||[]).length,18);
 assert.equal((html.match(/<details data-rash-case>/g)||[]).length,6);
 const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('const field=document.getElementById("rashFilter")'));
 const listeners={};
 const field={value:'',addEventListener(type,fn){listeners[type]=fn;}}, count={}, control={hidden:true}, guide={open:false};
 const cards=[{dataset:{rashKeywords:'gatal malam'},textContent:'Skabies'},{dataset:{rashKeywords:'vesikel'},textContent:'HFMD'}];
 const context={document:{getElementById:id=>({rashFilter:field,rashFilterCount:count,rashFilterControls:control,rashGuide:guide}[id]),querySelectorAll:()=>cards},location:{hash:'#rashGuide'},window:{addEventListener(){}}};
 vm.runInNewContext(script,context);
 assert.equal(guide.open,true);
 assert.equal(control.hidden,false);
 field.value=' GATAL malam ';listeners.input();assert.deepEqual(cards.map(c=>c.hidden),[false,true]);
 field.value='unknown';listeners.input();assert.match(count.textContent,/Tiada padanan/);
 field.value='';listeners.input();assert.deepEqual(cards.map(c=>c.hidden),[false,false]);
});

test('each rash spot card includes practical management and emergencies remain escalations',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const cards=[...html.matchAll(/<article data-rash-card\b[^>]*>([\s\S]*?)<\/article>/g)].map(m=>m[1]);
 assert.equal(cards.length,18);
 cards.forEach(c=>assert.equal((c.match(/data-rash-management/g)||[]).length,1));
 assert.match(cards.find(c=>c.includes('<h4>SJS/TEN</h4>')),/data-rash-management[^]*Hentikan ubat disyaki dan rujuk kecemasan/);
 assert.match(cards.find(c=>c.includes('<h4>Urtikaria</h4>')),/adrenalin IM/);
 assert.match(cards.find(c=>c.includes('<h4>Impetigo</h4>')),/b11-skin-soft-tissue-infections/);
});
