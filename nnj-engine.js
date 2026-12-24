/* PP5 (2025), Ch 21, printed pp 130–137. Values visually verified against PDF pp 152–153, in micromol/L. */
(function(root){
"use strict";
const ages=[6,12,24,48,72,96,120];
const tables={
no:[[101,321,94,304,84,285,58,266],[121,337,113,320,103,299,94,280],[159,366,149,347,140,327,130,306],[222,410,212,395,202,374,191,354],[270,443,258,431,248,412,236,391],[303,462,291,455,279,436,267,419],[306,462,294,456,280,439,268,422]],
yes:[[74,265,67,256,56,246,48,236],[94,279,85,268,75,260,67,250],[128,303,120,294,109,284,101,275],[188,344,180,337,167,327,157,316],[232,378,224,371,212,357,198,344],[260,402,255,395,239,378,224,361],[260,402,256,397,241,381,227,364]]};
const valid=(v,min,max)=>typeof v==="number"&&Number.isFinite(v)&&v>=min&&v<=max;
function reference(age,ga,risk){
if(!valid(age,6,672)||!valid(ga,35,43)||!Number.isInteger(ga)||!["yes","no"].includes(risk))return null;
const i=age>120?6:ages.slice(0,6).findLastIndex(a=>a<=age);if(i<0)return null;
const col=Math.max(0,38-ga)*2;
const [pt,et]=tables[risk][i].slice(col,col+2);
const exact=age>120||age===ages[i];
return {pt,et,escalate:et-34,row:i===6?">120":String(ages[i]),exact};
}
function assess(d){
const warnings=[],actions=[];let urgent=false;
const flag=(s)=>{urgent=true;actions.push(s);};
if(d.unwell==="yes")flag("Unwell infant / suspected acute bilirubin encephalopathy — urgent hospital assessment.");
if(d.early==="yes"||(valid(d.age,0,672)&&d.age<=24))flag("Jaundice within first 24 hours — hospital assessment/admission.");
if(d.soles==="yes")flag("Jaundice reaching palms/soles — urgent referral.");
if(d.below==="yes")flag("Jaundice below umbilicus — hospital referral.");
if(d.family==="yes")flag("Family history of significant haemolysis/kernicterus — hospital referral.");
if(d.pale==="yes")flag("Pale stools/dark urine — prompt paediatric assessment for cholestasis.");
if(d.g6pd==="yes"&&valid(d.age,0,120))flag("G6PD deficiency in first five days — hospital monitoring per PP5; early discharge exception only per treating team.");
const ga=valid(d.ga,23,43)&&Number.isInteger(d.ga)?d.ga:null,age=valid(d.age,0,672)?d.age:null;
if(ga===null||age===null)warnings.push("Enter gestation (completed weeks) and exact age in hours at measurement.");
if(ga!==null&&ga<35)flag("Gestation <35 weeks: specialist neonatal assessment; separate PP5 tables pp 138–141, not calculated here.");
if(ga!==null&&age!==null&&((ga>=37&&age>336)||(ga<37&&age>504)))actions.push("Prolonged jaundice — fractionated bilirubin, clinical evaluation and follow-up per PP5 prolonged jaundice chapter.");
if(valid(d.birthWeight,0.2,7)&&valid(d.weight,0.2,7)){
const loss=(d.birthWeight-d.weight)/d.birthWeight*100;
if(loss>=7-1e-9)actions.push("Weight loss ≥7% — feeding, hydration and further evaluation.");
}
const b=valid(d.bili,0,1000)?d.bili:null;
if(b===null||!["umol","mg"].includes(d.unit)||!["TSB","TcB"].includes(d.method))warnings.push("Enter bilirubin, measurement method and units.");
const v=b===null||!["umol","mg"].includes(d.unit)?null:(d.unit==="mg"?b*17.1:b);
let risk=d.risk;if(d.g6pd==="yes")risk="yes";
if(!["yes","no"].includes(risk))warnings.push("Neurotoxicity risk not confirmed — do not select low-risk chart.");
const ref=reference(age,ga,risk);
if(!ref&&ga!==null&&ga>=35)warnings.push("No applicable reference row — consult age-specific official chart.");
if(ref&&!ref.exact)warnings.push("Age between published rows (including 120 h): earlier row displayed solely as conservative reference, not an exact-age treatment threshold; consult official age-specific chart/local neonatal team.");
if(d.method==="TcB"&&v!==null){
if(d.photo!=="no")actions.push("TcB not suitable during phototherapy or <24h after stopping; obtain TSB.");
if(age!==null&&age<24)actions.push("TcB not recommended before 24 hours; obtain TSB.");
if(v>=256||(ref&&v>=ref.pt-50))actions.push("Obtain confirmatory TSB (TcB ≥256 or within 50 µmol/L of reference PT level).");
if(ref&&v>=ref.escalate)flag("High TcB near/above escalation reference — urgent hospital confirmation with TSB.");
}
if(d.method==="TSB"&&ref&&v!==null){
if(v>=ref.et)flag("TSB meets/exceeds ET reference: urgent neonatal escalation; verify age-specific chart and prepare hospital care.");
else if(v>=ref.escalate)flag("TSB within 34 µmol/L of ET reference: urgent escalation to hospital neonatal team.");
else if(v>=ref.pt)actions.push("TSB meets/exceeds PT reference — prompt hospital/neonatal review for phototherapy; confirm exact-age chart.");
else actions.push("TSB below displayed PT reference; this does not establish safe discharge or follow-up interval.");
if(v>=ref.pt+51)flag("TSB ≥51 µmol/L above PT reference: urgent assessment for intensive phototherapy.");
}
if(d.method==="TSB"&&v!==null&&valid(d.direct,0,1000)&&d.unit==="umol"){
if(d.direct>v)warnings.push("Conjugated bilirubin exceeds total — verify results.");
else if(d.direct>25||(v>0&&d.direct/v>0.2))flag("Conjugated hyperbilirubinaemia — prompt paediatric referral (PP5 prolonged jaundice).");
}
for(const k of ["early","unwell","soles","below","family","pale","g6pd"])if(!["yes","no"].includes(d[k]))warnings.push("Red flag not reviewed: "+k);
return {ref,v,urgent,actions,warnings,status:urgent?"URGENT HOSPITAL / PAEDIATRIC REVIEW":warnings.length?"INCOMPLETE / VERIFY CHART":actions.length?"CLINICAL REVIEW REQUIRED":"REVIEW WITH OFFICIAL CHART"};
}
const api={reference,assess,tables};if(typeof module==="object"&&module.exports)module.exports=api;else root.NNJ=api;
})(typeof globalThis!=="undefined"?globalThis:this);