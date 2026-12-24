/* MyHajj Screening Malaysia — KKM Edisi 11 (1447H/2026M).
 * 1448H rules NOT verified. Research/education only; no official clearance.
 * Page references refer to the JKNS-linked PDF, not mislabeled KKM portal download.
 */
(function(root){
"use strict";
const groups=[
["Respiratori","19","CLD: terapi oksigen jangka panjang; COPD kumpulan E; asma teruk dengan OCS jangka panjang atau biologik dan kawalan lemah dalam 1 tahun; OSA menggunakan BiPAP.","COPD B → physician/respiratori; OSA/OHS FC I–II → pakar kerajaan ENT/respiratori; asma ACT <20 bersama eksaserbasi sederhana/teruk dalam 6 bulan → FMS/physician."],
["Kanser","19–20","ECOG ≥3; metastasis CNS; kemoterapi dan imunoterapi; rawatan kuratif awal masih berjalan atau selesai <6 bulan.","Terapi targeted oral/endokrin stabil; stage ≥3 remisi selepas 6 bulan rawatan; metastasis lain → pakar berkaitan/onkologi."],
["Gastrointestinal","20","Sirosis Child-Pugh ≥7; hematemesis dalam 6 minggu; ulser peptik dengan pendarahan besar memerlukan transfusi dalam 3 bulan.","Sirosis atau ulser berisiko → physician/gastroenterologi/pembedahan."],
["Kardiovaskular","20–21","MI/angina tidak stabil dalam 6 minggu; aritmia simptomatik dalam 3 bulan; LVEF <35% (echo 6 bulan); penyakit sianotik tidak dirawat; endokarditis masih antibiotik. Hipertensi: SBP ≥160 atau DBP ≥100 walaupun rawatan optimum DAN simptomatik.","IHD event dalam 3 bulan dengan FC I–II; aritmia lain; penyakit kongenital baru/tidak disemak >1 tahun; sianotik/pulmonary hypertension dengan rawatan FC I–II → pakar kardiologi/physician. Semak jadual untuk valvular disease."],
["Pembedahan","21–22","Batu hempedu berkomplikasi dalam 3 bulan; hernia irreducible; hemoroid berulang berdarah dengan kemasukan 6 minggu atau gred III/IV belum dirawat; AAA; bowel obstruction admission 6 minggu; neck mass besar/kompresif; ulser arteri/vena dengan deformiti anggota.","Kelainan pembedahan lain → FMS/pakar bedah."],
["Neurologi","22–23","Gangguan motor/sensori teruk FC III–IV; epilepsi dengan loss of awareness dalam setahun; ECAQ 0–4 dalam kategori neurologi.","ECAQ 5–7 atau AD8 ≥2 → pakar; FC/mRS/STS juga perlu disemak."],
["Endokrin","23–24","DM: HbA1c >10% (ujian dalam 3 bulan); admission komplikasi DM dalam 3 bulan; proliferative retinopathy dengan severe maculopathy; major hypoglycaemia dalam 6 minggu. Tiroid: thyrotoxicosis dengan komplikasi jantung, goitre besar/kompresif, admission disebabkan thyrotoxicosis/hypothyroidism teruk dalam 3 bulan.","HbA1c 8.5–10% → FMS/physician/endokrin; obesiti kelas II dengan STOP-BANG ≥3 → ENT/respiratori."],
["Psikiatri / kognitif","25–26","Demensia sederhana/teruk, ECAQ 0–4 pada neurocognitive disorder; psychosis/mood disorder yang menolak atau tidak patuh rawatan.","Demensia ringan, neurodevelopmental disorder (PSP ≥71 dengan syarat domain), gangguan psikotik/mood → pakar; semak syarat pengiring dan tempoh stabil dalam PDF."],
["Dermatologi / muskuloskeletal","26–27","Erythroderma aktif tidak dirawat atau tidak remisi dengan BSA ≥90%; connective tissue/blistering disease aktif tidak dirawat atau belum terkawal; severe skin infection tidak dirawat; SCAR memerlukan rawatan intensif. Disk/cord compression dengan defisit neurologi atau sakit >5 walaupun rawatan optimum; osteoarthritis sakit >5 walaupun rawatan optimum; diabetic foot Wagner ≥3; FC III–IV.","Pakar dermatologi/physician atau bidang berkaitan; semak jadual penuh."],
["Reumatologi / renal","28","CKD stage 5; stage 4 dengan eGFR <20 DAN komorbid tidak terkawal; dialisis; FC III–IV.","SLE semua kes; RA atas imunosupresan → reumatologi/FMS."],
["Hematologi","28–29","Leukemia/limfoma aktif kecuali CML atau relapse dalam 5 tahun; anemia bukan talasemia Hb <10 walaupun rawatan optimum; TDT atau NTDT transfusi >3 kali setahun atau Hb <8; autologous transplant <1 tahun; allogeneic <2 tahun atau atas imunosupresan.","Hematologi: remisi selepas 5 tahun, gangguan lain dengan rawatan aktif, transplant sel stem."],
["Infeksi","29","TB/kusta atau jangkitan akut yang belum selesai rawatan; HIV tanpa rawatan, viral load tidak suppressed >2 kali setahun atau OI dalam setahun.","HIV hanya boleh diluluskan physician/FMS kerajaan. Semak selepas rawatan lengkap bagi infeksi."],
["Substance / transplant","30","Ketagihan dadah selain terapi penggantian opioid yang memenuhi penilaian khas.","OST → kelulusan Saudi dan pakar kerajaan; transplant tisu/organ → pakar, jika diluluskan kod merah."],
["O&G","30–31","Kehamilan pada sebarang gestasi; prolaps UV gred III tidak dirawat/procidentia; fibroid dengan menorrhagia dan Hb <10 atau transfusi >2 kali sebulan dalam 3 bulan; AUB dengan Hb <10 / transfusi kerap seperti di atas.","Incontinence, pendarahan tidak diketahui punca, pelvic mass → O&G/FMS."]
];
const fields=[
["age","Umur (tahun)",0,120,1],["fc","Functional class (1–4)",1,4,1],["mrs","mRS (0–5)",0,5,1],["sts","30 STS ulangan (jika mRS 3)",0,100,1],["bmi","BMI (kg/m²)",10,100,.1],["stop","STOP-BANG (jika obes)",0,8,1],["sskm","SSKM-20 jumlah",0,60,1],["ecaq","ECAQ (jika ≥60 atau risiko)",0,10,1],["ad8","AD8 (jika ECAQ ≥8)",0,8,1],["spoPre","6MWT SpO₂ awal (%)",1,100,.1],["spoPost","6MWT SpO₂ akhir (%)",1,100,.1],["walk","6MWT jarak (m)",0,2000,1],["a1c","HbA1c (%) — DM, dalam 3 bulan",1,25,.1]
];
const yesno=[["risk","Risiko kognitif / penyakit neurologi"],["cld","Penyakit paru-paru kronik"],["dm","Diabetes"],["always","SSKM: sekurang-kurangnya satu jawapan SENTIASA"],["q12","SSKM: soalan 12 selain TIADA"],["comorb","Ada komorbid stabil"],["otherHigh","Risiko tinggi lain disahkan doktor"],["acute","Simptom akut / distress / isu kecemasan"],["complete","Sejarah, pemeriksaan, ujian indikasi, semakan semua kriteria dan keputusan pakar lengkap"],["registered","NPPKBH sah bagi musim dan surat tawaran disemak"]];
const n=(v,min,max,step=1)=>typeof v==="number"&&Number.isFinite(v)&&v>=min&&v<=max&&(step!==1||Number.isInteger(v));
function assess(d){
const fail=[],ref=[],unknown=[],high=[];
const add=(a,s)=>a.push(s);
const val=(k)=>{const f=fields.find(x=>x[0]===k);if(!n(d[k],f[2],f[3],f[4])){add(unknown,f[1]);return null;}return d[k];};
const yn=(k)=>{if(!["yes","no"].includes(d[k])){add(unknown,yesno.find(x=>x[0]===k)[1]);return null;}return d[k]==="yes";};
const age=val("age"),fc=val("fc"),mrs=val("mrs"),bmi=val("bmi"),sskm=val("sskm");
const risk=yn("risk"),cld=yn("cld"),dm=yn("dm"),always=yn("always"),q12=yn("q12"),comorb=yn("comorb"),otherHigh=yn("otherHigh"),acute=yn("acute"),complete=yn("complete"),registered=yn("registered");
if(complete===false)unknown.push("Pemeriksaan belum lengkap");if(registered===false)unknown.push("NPPKBH/surat tawaran belum disahkan");
if(fc!==null&&fc>=3)fail.push("FC III/IV (hlm 10)");if(mrs!==null&&mrs>=4)fail.push("mRS ≥4 (hlm 11); pengecualian kerusi roda sangat berdikari memerlukan endorsement, semak Lampiran 2D.");
if(mrs===3){const s=val("sts");if(d.sex!=="M"&&d.sex!=="F")unknown.push("Jantina 30 STS");if(age!==null&&age>94)ref.push("Umur >94: tiada norma STS dalam jadual; penilaian pakar.");
if(s!==null&&age!==null&&age<=94&&["M","F"].includes(d.sex)){const t=[[14,12],[12,11],[12,10],[11,10],[10,9],[8,8],[7,4]][Math.max(0,Math.floor((age-60)/5))][d.sex==="M"?0:1];if(s<t)fail.push("30 STS di bawah norma (hlm 37)");else if(s===t)ref.push("STS tepat pada sempadan norma: pengesahan pemeriksa diperlukan (teks menyebut melebihi purata).");else high.push("mRS 3 dengan STS melepasi norma (hlm 11,37)");}}
if(bmi!==null&&bmi>=37.5)fail.push("BMI ≥37.5 (hlm 12,24)");
if(bmi!==null&&bmi>=27.5){const s=val("stop");if(s!==null&&bmi>=32.5&&s>=3)ref.push("Obesiti kelas II+ dengan STOP-BANG ≥3 → ENT/respiratori (hlm 12)");}
if((sskm!==null&&sskm>=14)||always||q12)ref.push("SSKM → FMS/psikiatri (hlm 11,40); jika risiko segera, penilaian kecemasan.");
if((age!==null&&age>=60)||risk){const e=val("ecaq");if(e!==null&&e<=4)fail.push("ECAQ 0–4 (Lampiran 4A hlm 41; §2.2.1 juga mengarahkan rujukan bagi ≤7)");if(e!==null&&e<=7)ref.push("ECAQ ≤7 → geriatrik/neuromedikal/psikiatri (hlm 12)");if(e!==null&&e>=8){const a=val("ad8");if(a!==null&&a>=2)ref.push("AD8 ≥2 → pakar (hlm 12)");}}
if(cld){const pre=val("spoPre"),post=val("spoPost"),walk=val("walk");if(pre!==null&&post!==null){const drop=Math.round((pre-post)*100)/100;if(post<88||drop>=4)fail.push("6MWT SpO₂ <88 atau turun ≥4 mata peratus (hlm 13,19)");else if(post<=95||drop>0||(walk!==null&&walk<300))ref.push("6MWT → respiratori (hlm 13,19)");}if(d.walkStopped!=="no")ref.push("6MWT tidak disahkan lengkap/terhenti; penilaian lanjut. Hentikan jika SpO₂ <90%, sakit dada atau dyspnoea teruk (hlm 47).");}
if(dm){const a=val("a1c");if(a!==null&&a>10)fail.push("HbA1c >10% (hlm 23)");else if(a!==null&&a>=8.5)ref.push("HbA1c 8.5–10% → FMS/physician/endokrin (hlm 23)");}
for(let i=0;i<groups.length;i++){const v=d["g"+i],g=groups[i];if(v==="fail")fail.push(g[0]+" — kriteria gagal disahkan pemeriksa (hlm "+g[1]+")");else if(v==="refer")ref.push(g[0]+" — penilaian pakar (hlm "+g[1]+")");else if(v!=="clear")unknown.push(g[0]+" belum disemak");}
if(cld||dm) {if(comorb===false)unknown.push("Komorbid tidak konsisten dengan DM/CLD");}
if(otherHigh)high.push("Risiko tinggi dinilai doktor");
let status=acute?"KECEMASAN – hentikan saringan":fail.length?"HITAM – kriteria gagal dikesan; sahkan/rujuk":ref.length?"PENILAIAN LANJUT":unknown.length?"BELUM LENGKAP":high.length?"MERAH – calon high risk":comorb?"KUNING – calon komorbid stabil":"HIJAU – tiada komorbid dilaporkan";
return {status,fail,ref,unknown,high,season:"1448H/2027M BELUM DISAHKAN — TIADA KELULUSAN RASMI"};
}
const api={groups,fields,yesno,assess};if(typeof module==="object"&&module.exports)module.exports=api;else root.MyHajj=api;
})(typeof globalThis!=="undefined"?globalThis:this);
