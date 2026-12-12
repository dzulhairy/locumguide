// Locum topics v2.7 — added 23 Nov 2026. Each card cites the source checked for its doses.
(function(){
const NAG = "https://sites.google.com/moh.gov.my/nag/contents/";
const S = {
  sign155: ["NHS Scotland Right Decisions — Acute treatment of migraine in primary care (based on SIGN 155)","https://www.rightdecisions.scot.nhs.uk/neurology-pathways/headache/acute-treatment-of-migraine-in-primary-care/"],
  msai: ["MSAI consensus 2022 — Pharmacological management of allergic rhinitis (J Asthma Allergy 2022;15:1043)","https://doi.org/10.2147/JAA.S374346"],
  urt: ["International guideline for urticaria (EAACI/GA²LEN/EuroGuiDerm/APAAACI), Allergy 2026","https://doi.org/10.1111/all.70210"],
  ng118: ["NICE NG118 — Renal and ureteric stones: assessment and management","https://www.nice.org.uk/guidance/ng118/chapter/Recommendations"],
  sogc: ["SOGC Guideline No. 345 — Primary dysmenorrhea consensus (2017)","https://doi.org/10.1016/j.jogc.2016.12.023"],
  cmaj: ["CMAJ 2021 — Dysmenorrhea (clinical review)","https://www.cmaj.ca/content/193/16/E560"],
  t2dm: ["MOH/MEMS CPG — Management of T2DM (6th ed., 2020), Section 4: DKA & HHS","https://mems.my/wp-content/uploads/2021/03/CPG-T2DM_6th-Edition-2020_210226.pdf"],
  copd: ["MOH CPG — Management of COPD (2nd ed., 2009) — WHO repository copy","https://extranet.who.int/ncdccs/Data/MYS_D1_CPG%20Mx%20of%20COPD%202009,%202nd%20edition.pdf"],
  a11: ["MOH NAG 2024 — A11 Respiratory infections (infective exacerbation of COPD)", NAG + "section-a-adult/a11-respiratory-infections"],
  tet: ["RCH Melbourne CPG — Management of tetanus-prone wounds","https://www.rch.org.au/clinicalguide/guideline_index/Management_of_tetanusprone_wounds/"],
  a16: ["MOH NAG 2024 — A16 Tropical infections (tetanus)", NAG + "section-a-adult/a16-tropical-infections"]
};
const add = [
{
  id:"migraine", title:"Headache / acute migraine", category:"Neurology", tags:["Emergency"],
  synonyms:["headache","sakit kepala","migraine","migrain","pening","tension headache","sumatriptan"],
  evidence:"SIGN 155",
  redFlags:["Thunderclap (worst-ever, peak within a minute) headache: exclude subarachnoid haemorrhage.",
    "Fever with neck stiffness, rash or confusion (meningitis/encephalitis); new focal deficit, seizure or papilloedema.",
    "New headache after age 50, in pregnancy/postpartum, in immunosuppression or cancer; headache worse lying down or on straining, or progressive over weeks.",
    "Jaw claudication, scalp tenderness or visual symptoms in older adults (giant cell arteritis); red eye with haloes (acute glaucoma)."],
  assessment:["Migraine: recurrent attacks with throbbing/unilateral pain, nausea, photo/phonophobia ± aura, normal examination between attacks.",
    "Check BP, temperature, neurological and fundoscopy examination. Ask about analgesic use days per month (medication-overuse headache)."],
  treatment:["Treat early in the attack. Limit acute treatment to <10 days per month (about 2 days/week) to avoid medication-overuse headache.",
    "Stepped approach: e.g. aspirin 900 mg for 3 attacks, then a triptan if ineffective. Opioids should NOT be used."],
  meds:["<strong>Mild–moderate:</strong> aspirin 900 mg OR ibuprofen 400–600 mg; alternatives naproxen 500 mg or diclofenac 75 mg. If NSAIDs contraindicated: paracetamol 1000 mg (adjust if <50 kg).",
    "<strong>Nausea/poor response:</strong> add metoclopramide 10 mg PO or prochlorperazine 10 mg PO.",
    "<strong>Moderate–severe:</strong> sumatriptan 50–100 mg PO at onset (contraindicated in coronary/peripheral vascular disease, previous stroke, uncontrolled hypertension). Triptan + naproxen 500 mg has the best evidence for combination.",
    "<strong>Vomiting:</strong> non-oral options such as diclofenac 75 mg IM once, nasal zolmitriptan 5 mg or SC sumatriptan 6 mg (as available)."],
  prevention:["Headache diary; identify triggers; review analgesic overuse. Consider preventive therapy if frequent/disabling attacks (per neurology guidance)."],
  referral:["Emergency referral for any red flag. Neurology for diagnostic uncertainty, aura changes or failure of acute and preventive treatment."],
  sources:[S.sign155]
},
{
  id:"allergic-rhinitis", title:"Allergic rhinitis", category:"ENT", tags:[],
  synonyms:["allergic rhinitis","resdung","selsema alergi","hay fever","sneezing","bersin","runny nose","hidung berair","nasal spray","antihistamine"],
  evidence:"MSAI consensus 2022",
  redFlags:["Unilateral nasal obstruction, blood-stained discharge, cranial nerve signs or neck node: exclude nasopharyngeal carcinoma (refer ENT).",
    "Uncontrolled asthma symptoms alongside rhinitis."],
  assessment:["Sneezing, rhinorrhoea, nasal itch and obstruction ± itchy eyes; classify as intermittent/persistent and mild/moderate–severe.",
    "Identify triggers (house dust mite is common in Malaysia); ask about asthma."],
  treatment:["Mild–moderate: second-generation oral antihistamine first line. Reassess at 2 weeks to maintain, step up or step down.",
    "Moderate–severe or refractory after 2–4 weeks: intranasal corticosteroid (INCS) alone or with an oral antihistamine. Teach spray technique; adherence matters.",
    "First-generation (sedating) antihistamines are not recommended. Systemic corticosteroids are NOT recommended in primary care."],
  meds:["<strong>Oral second-generation antihistamine</strong> (e.g. cetirizine, loratadine, desloratadine, fexofenadine, levocetirizine, bilastine) at the licensed dose for age.",
    "<strong>Intranasal corticosteroid</strong> per minimum age/dose of the product. Budesonide is the only INCS with FDA pregnancy category B. Avoid INCS in glaucoma.",
    "<strong>Decongestant:</strong> short-term only (<1 week) for severe obstruction; caution in heart disease, hypertension, BPH, thyroid disease and diabetes. Oral decongestants contraindicated in young children and pregnancy.",
    "<strong>Montelukast:</strong> adjunct in moderate–severe refractory AR (age >2 years); warn about neuropsychiatric effects; avoid in pregnancy."],
  prevention:["Allergen avoidance (dust-mite measures), saline irrigation; review asthma control."],
  referral:["Refer to ENT/allergist if no response to first-line treatment, red flags, or for consideration of immunotherapy."],
  sources:[S.msai]
},
{
  id:"urticaria", title:"Urticaria (hives) / angioedema", category:"Dermatology", tags:["Emergency"],
  synonyms:["urticaria","hives","gatal-gatal","ruam gatal","biduran","bentol","angioedema","allergy rash","antihistamine"],
  evidence:"Intl guideline 2026",
  redFlags:["Airway swelling, stridor, wheeze, hypotension or GI symptoms after an exposure = ANAPHYLAXIS → IM adrenaline (see Anaphylaxis topic).",
    "Angioedema without wheals, especially with ACE inhibitor use (bradykinin-mediated; antihistamines may not work).",
    "Wheals lasting >24 h, bruising or systemic symptoms (consider urticarial vasculitis)."],
  assessment:["Itchy transient wheals ± angioedema. Acute <6 weeks; chronic ≥6 weeks.",
    "Acute urticaria: take a trigger history (recent infection, drugs, foods). Routine investigations are NOT recommended in acute spontaneous urticaria."],
  treatment:["Remove/avoid identified triggers (e.g. NSAIDs, culprit drug).",
    "First line for all urticaria: standard-dose second-generation H1-antihistamine.",
    "If not controlled: increase the same second-generation antihistamine up to 4× the standard dose (rather than mixing antihistamines).",
    "Avoid long-term systemic corticosteroids. A short rescue course may be considered for an acute exacerbation."],
  meds:["Second-generation H1-antihistamines with urticaria evidence: bilastine, cetirizine, desloratadine, ebastine, fexofenadine, levocetirizine, loratadine, rupatadine.",
    "First-generation (sedating) antihistamines are not preferred: sedation, anticholinergic effects and interactions."],
  prevention:["Identify and avoid triggers; review NSAID/ACE inhibitor use."],
  referral:["Dermatology/allergy for chronic urticaria not controlled on 4× dose antihistamine, suspected vasculitis, or recurrent angioedema without wheals."],
  sources:[S.urt, ["Same guideline — open full text (Europe PMC)","https://europepmc.org/article/PMC/PMC13466004"]]
},
{
  id:"renal-colic", title:"Renal colic (ureteric stone)", category:"GU", tags:["Emergency"],
  synonyms:["renal colic","kidney stone","batu karang","batu ginjal","ureteric colic","loin pain","sakit pinggang","haematuria"],
  evidence:"NICE NG118",
  redFlags:["Fever/rigors with loin pain = possible infected obstructed kidney — urological emergency (needs decompression).",
    "Solitary or transplanted kidney, bilateral obstruction, AKI, pregnancy, or pain not controlled with analgesia.",
    "Older patient with first 'renal colic': exclude leaking abdominal aortic aneurysm."],
  assessment:["Sudden severe loin-to-groin colicky pain, restlessness, haematuria on dipstick. Check temperature, urinalysis, renal function, pregnancy test.",
    "Imaging (NG118): urgent (within 24 h) low-dose non-contrast CT in adults; ultrasound in pregnancy and in children."],
  treatment:["Analgesia ladder: NSAID by any route first line → IV paracetamol if NSAID contraindicated/insufficient → opioid only if both are contraindicated or insufficient.",
    "Do NOT give antispasmodics (no benefit).",
    "Consider an alpha blocker for distal ureteric stones <10 mm (off-label) to aid passage."],
  meds:["<strong>NSAID</strong> (e.g. diclofenac IM/PR/oral) unless contraindicated (CKD, GI bleed, pregnancy, heart failure) — use the CrCl tool if renal function is uncertain.",
    "<strong>Paracetamol IV</strong> where available if NSAID unsuitable; opioid as last line."],
  prevention:["Fluid intake to produce clear urine; review diet; recurrent stones need metabolic assessment."],
  referral:["Same-day hospital/urology for any red flag, uncontrolled pain, or need for imaging not available locally."],
  sources:[S.ng118]
},
{
  id:"dysmenorrhoea", title:"Dysmenorrhoea (painful periods)", category:"O&G", tags:[],
  synonyms:["dysmenorrhoea","dysmenorrhea","senggugut","period pain","sakit haid","menstrual cramps"],
  evidence:"SOGC 2017",
  redFlags:["Positive pregnancy test with pain: exclude ectopic pregnancy/miscarriage.",
    "Fever, abnormal discharge or cervical motion tenderness: PID.",
    "Features of secondary dysmenorrhoea: progressively worsening pain, abnormal/heavy or intermenstrual bleeding, dyspareunia, onset after years of painless periods, pelvic mass."],
  assessment:["Primary: cramping lower abdominal pain starting with menses in young women, normal examination.",
    "Secondary causes (endometriosis, adenomyosis, fibroids, PID): pelvic examination and ultrasound when suspected."],
  treatment:["NSAIDs are first line and more effective than paracetamol; there is no difference between individual NSAIDs. Start at onset of pain or just before menses.",
    "Hormonal contraception (combined pill, including continuous/extended use; LNG-IUS; implant) is effective for women not planning pregnancy.",
    "Local heat and regular exercise help as complementary measures.",
    "Primary and secondary dysmenorrhoea respond to the same medical therapy; treatment need not wait for a precise diagnosis."],
  meds:["NSAID at standard dose (e.g. ibuprofen, naproxen, mefenamic acid) for the first days of menses, if no contraindication.",
    "Combined hormonal contraception if appropriate (check contraindications)."],
  prevention:["Menstrual diary; review school/work impact."],
  referral:["Gynaecology if symptoms persist >3 months despite adequate first-line treatment, or features of secondary dysmenorrhoea."],
  sources:[S.sogc, S.cmaj]
},
{
  id:"hyperglycaemic-crisis", title:"Hyperglycaemia — DKA / HHS triage", category:"Endocrine", tags:["Emergency"],
  synonyms:["dka","diabetic ketoacidosis","hhs","hyperosmolar","gula tinggi","high sugar","hyperglycaemia","ketones","keton"],
  evidence:"MOH CPG T2DM 2020",
  redFlags:["Vomiting, abdominal pain, Kussmaul breathing, drowsiness or dehydration in a diabetic: check ketones and refer.",
    "Severe DKA markers: pH <7.1, HCO₃ <5, ketones >6 mmol/L, K⁺ <3.5 on admission, GCS <12, SpO₂ <92%, SBP <90, pulse >100.",
    "HHS: glucose >30 mmol/L with severe dehydration, often elderly — higher mortality than DKA.",
    "SGLT2 inhibitor users can have euglycaemic DKA (ketoacidosis with near-normal glucose)."],
  assessment:["<strong>DKA (all 3):</strong> capillary glucose >11 mmol/L; capillary ketones >3 mmol/L or urine ketones ≥2+; venous pH <7.3 and/or HCO₃ <15 mmol/L.",
    "<strong>HHS:</strong> severe dehydration, glucose >30 mmol/L, serum osmolality >320 mOsm/kg (2Na + glucose), no significant ketonaemia (<3 mmol/L) or acidosis.",
    "Look for precipitants: infection, missed insulin/OGLDs, ACS, stroke, steroids."],
  treatment:["Both DKA and HHS need hospital care (HDU/ICU for severe DKA, HHS, or high-risk groups: elderly, pregnancy, heart/kidney failure).",
    "Before transfer: secure IV access and start fluid resuscitation. If SBP <90: 0.9% saline 500 mL over 10–15 min, repeat if still <90 (CPG Table 4-3).",
    "Do not give insulin before potassium is known in a primary-care setting; follow the receiving hospital's protocol."],
  meds:["0.9% sodium chloride for initial resuscitation (as above); the rest of fluid, insulin and potassium per CPG/hospital protocol."],
  prevention:["Sick-day rules: never stop basal insulin, check glucose/ketones more often, seek help early when vomiting."],
  referral:["Emergency transfer for every suspected DKA or HHS."],
  sources:[S.t2dm]
},
{
  id:"copd-exacerbation", title:"COPD exacerbation", category:"Respiratory", tags:["Emergency"],
  synonyms:["copd","aecopd","chronic bronchitis","emphysema","penyakit paru-paru kronik","sesak nafas perokok","exacerbation"],
  evidence:"MOH CPG COPD / NAG",
  redFlags:["Reduced alertness, cyanosis, new peripheral oedema, haemodynamic instability or new arrhythmia.",
    "Marked increase in breathlessness, severe underlying COPD, older age, significant comorbidity, poor home support, or failure of initial treatment → hospital (CPG Table 8-1).",
    "Consider pneumonia, pneumothorax, heart failure, PE or ACS as alternative/coexisting diagnoses."],
  assessment:["Increased breathlessness, sputum volume or purulence beyond day-to-day variation. Check SpO₂, RR, ability to speak, and chest signs."],
  treatment:["Increase short-acting bronchodilator: salbutamol 200–400 µg (or terbutaline 500 µg) every 3–4 h; add ipratropium 40 µg 6-hourly if not already used.",
    "Systemic corticosteroid if breathlessness is significantly increased or baseline FEV₁ <50%.",
    "Oxygen (hospital): controlled, target SpO₂ ≥90% (avoid high-flow oxygen; risk of hypercapnia)."],
  meds:["<strong>Prednisolone</strong> 30–40 mg daily (CPG 2009: 7–14 days; prolonged courses add no benefit).",
    "<strong>Antibiotics (NAG A11) only if</strong> increased sputum purulence PLUS increased sputum volume or increased dyspnoea:",
    "<strong>Outpatient:</strong> amoxicillin/clavulanate 625 mg PO q8h for 5 days; alternatives cefuroxime 500 mg PO q12h or doxycycline 100 mg PO q12h for 5 days."],
  prevention:["Smoking cessation, inhaler technique, influenza vaccination, pulmonary rehabilitation; review maintenance inhalers after recovery."],
  referral:["Hospital for any red flag or Table 8-1 criterion. Note: the Malaysian COPD CPG is from 2009 — check for a newer edition locally."],
  sources:[S.copd, S.a11]
},
{
  id:"tetanus-wound", title:"Wound — tetanus prophylaxis", category:"Emergency", tags:["Dermatology"],
  synonyms:["tetanus","att","anti tetanus","luka","wound","laceration","luka dalam","rusty nail","paku","tig","tetanus toxoid"],
  evidence:"RCH CPG",
  redFlags:["Trismus, dysphagia, muscle spasms or rigidity after a wound = clinical tetanus → emergency (NAG A16: metronidazole + human TIG 500 IU + toxoid, wound debridement).",
    "Patient with humoral immunodeficiency or HIV: TIG for all tetanus-prone wounds regardless of vaccination history."],
  assessment:["<strong>Tetanus-prone:</strong> any wound other than a clean minor cut — compound fractures, bites, deep penetrating wounds, foreign bodies (wood), infected wounds, extensive tissue damage/burns, soil/manure contamination (especially if cleaning delayed >4 h), reimplanted avulsed tooth.",
    "Take an immunisation history (number of tetanus doses, time since last)."],
  treatment:["Clean, disinfect and debride wounds; surgical care if needed — even if fully vaccinated.",
    "<strong>≥3 previous doses:</strong> clean minor wound → vaccine only if >10 years since last dose; other wounds → vaccine if >5 years since last dose; no TIG.",
    "<strong><3 doses, uncertain or unimmunised:</strong> give vaccine (and complete the course) for all wounds; ADD TIG for tetanus-prone wounds."],
  meds:["<strong>TIG</strong> 250 IU IM as soon as practicable; 500 IU if >24 h since injury. Give slowly (viscous), at a different site/opposite limb from the vaccine.",
    "Tetanus-toxoid–containing vaccine per local availability and national schedule."],
  prevention:["Use the visit to catch up on incomplete tetanus immunisation."],
  referral:["Emergency for clinical tetanus; surgical referral for complex/contaminated wounds."],
  sources:[S.tet, S.a16]
}
];
add.push({
  id:"otorrhoea-child", title:"Ear discharge (otorrhoea) — child / infant", category:"ENT", tags:["Paediatrics"],
  synonyms:["ear discharge","otorrhoea","otorrhea","telinga berair","telinga bernanah","nanah telinga","discharging ear","pus from ear","infant ear discharge","bayi telinga berair"],
  evidence:"MOH NAG 2024 + PP5",
  redFlags:["Postauricular swelling/redness/tenderness or pinna pushed forward: mastoiditis — urgent ENT/hospital.",
    "Facial weakness, vertigo, severe headache, neck stiffness, drowsiness or poor feeding: intracranial or facial-nerve complication — emergency.",
    "Young infant who is febrile, lethargic or toxic: treat as a sick young infant (septic work-up) rather than a simple ear infection.",
    "Discharge persisting >2 weeks, recurrent, blood-stained or foul-smelling with granulation tissue: CSOM/cholesteatoma — ENT referral."],
  assessment:["<strong>Look first:</strong> clean (dry-mop) the canal and examine the tympanic membrane (TM) and canal skin; check behind the ear and facial movement.",
    "<strong>Differential diagnosis:</strong>",
    "• <strong>AOM with TM perforation</strong> — most common: preceding URTI/irritability, purulent (often pulsatile) discharge, perforation seen after cleaning.",
    "• <strong>Acute otitis externa</strong> — canal oedema/erythema, pain on moving the tragus/pinna, TM intact; water/soap exposure.",
    "• <strong>Milk, feeds or vomit tracking into the ear</strong> (infants feeding supine or with reflux) or softened wax — TM normal, child well.",
    "• <strong>Infected preauricular sinus / first branchial cleft anomaly</strong> — discharge from a pit in front of the ear rather than the canal.",
    "• <strong>Infected seborrhoeic/atopic eczema</strong> of the ear — crusting around the ear/scalp.",
    "• <strong>Otomycosis</strong> — fluffy white/black debris, usually after previous drops.",
    "• <strong>Foreign body</strong> (older children) — unilateral, often foul-smelling.",
    "• If persistent >2 weeks or recurrent: <strong>CSOM, cholesteatoma</strong>; rarely TB otitis or Langerhans cell histiocytosis."],
  treatment:["<strong>AOM with perforation/otorrhoea (NAG C2):</strong> start oral antibiotics — do not observe. Age <6 months is also an indication on its own. Review in 48–72 h.",
    "<strong>Otitis externa:</strong> aural toilet + topical drops (see Medication); response expected in 48–72 h (full response up to 6 days).",
    "Dry-mop the discharge (no deep cotton buds); keep the ear dry; send a swab for C&S if available, especially in young infants or recurrent cases.",
    "Feeding-related discharge with a normal TM: advise upright feeding and keep the ear clean; review."],
  meds:["<strong>AOM with otorrhoea (child):</strong> amoxicillin 80–90 mg/kg/day PO q8–12h (max 1 g/dose, 3 g/day); <2 years 7–10 days, ≥2 years 5–7 days — Dose Tool 'High-dose amoxicillin'. Amoxicillin in the last 30 days or treatment failure: co-amoxiclav 14:1 80–90 mg/kg/day q12h. Non-severe allergy: cefuroxime 30 mg/kg/day q12h (max 1 g/day).",
    "<strong>Acute otitis externa (NAG B9):</strong> topical antibiotic ± steroid for 7 days — gentamicin 0.3% 3–4 drops TDS; OR polymyxin B/neomycin/hydrocortisone 4 drops TDS–QID; OR ofloxacin 0.3% 5 drops once daily (<strong>licensed age 1–12 years</strong>).",
    "<strong>Do NOT use ototoxic drops (gentamicin, neomycin) if the TM is perforated or grommets are present.</strong> For an infant <1 year or a perforated TM, discuss drop choice with ENT.",
    "Paracetamol for pain/irritability (Dose Tool)."],
  prevention:["Pneumococcal vaccination per the national schedule; avoid smoke exposure; upright feeding in infants."],
  referral:["Same-day ENT/paediatrics for any red flag.",
    "ENT if no improvement after 48–72 h of treatment, discharge persists or recurs, or the TM cannot be seen. Consider discussing any infant <3 months with the paediatric team."],
  sources:[
    ["MOH NAG 2024 — C2 Pathway: acute otitis media (v. 16 Oct 2025)","https://sites.google.com/moh.gov.my/nag/contents/section-c-clinical-pathways-in-primary-care/c2-acute-otitis-media"],
    ["MOH NAG 2024 — B9 Otorhinolaryngology infections (paediatric): AOM, acute otitis externa","https://sites.google.com/moh.gov.my/nag/contents/section-b-paediatrics/b9-otorhinolaryngology-infections"],
    ["MOH NAG 2024 — A10 Otorhinolaryngology infections (CSOM, otomycosis)","https://sites.google.com/moh.gov.my/nag/contents/section-a-adult/a10-otorhinolaryngology-infections"],
    ["MOH Paediatric Protocols 5th ed. (2025)","https://mpaeds.my/wp-content/uploads/2026/03/Paediatric-Protocols-for-Malaysia-Hospital-1.pdf"]]
});
add.forEach(c => c.reviewed = "23 November 2026");
window.LOCUM_CASES = [...(window.LOCUM_CASES || []), ...add];
// Paediatric otitis externa regimen (NAG B9) added to the existing otitis externa card.
(function(){ const oe = window.LOCUM_CASES.find(c => c.id === "otitis-externa"); if (!oe) return;
  oe.tags = [...new Set([...(oe.tags||[]), "Paediatrics"])];
  oe.meds.push("<strong>Child (NAG B9), 7 days:</strong> gentamicin 0.3% 3–4 drops TDS, OR polymyxin B/neomycin/hydrocortisone 4 drops TDS–QID, OR ofloxacin 0.3% 5 drops once daily (age 1–12 years). Avoid gentamicin/neomycin with a perforated TM or grommets. Consult ORL; non-response in 48–72 h → check for obstruction, foreign body or another diagnosis.");
  oe.sources.push(["MOH NAG 2024 — B9 Otorhinolaryngology infections (paediatric)","https://sites.google.com/moh.gov.my/nag/contents/section-b-paediatrics/b9-otorhinolaryngology-infections"]);
})();

window.LOCUM_CASES.push({
  "id": "type-2-diabetes",
  "title": "Type 2 Diabetes Mellitus — adult primary care",
  "category": "Endocrine",
  "tags": [],
  "synonyms": [
    "T2DM",
    "diabetes mellitus",
    "diabetes",
    "DM",
    "kencing manis",
    "HbA1c",
    "metformin",
    "gliclazide",
    "insulin",
    "SGLT2"
  ],
  "evidence": "Malaysia MOH CPG T2DM 6th edition (2020); official listing checked 2 Dec 2026",
  "redFlags": [
    "Suspected DKA/HHS, vomiting, dehydration, altered consciousness or ketonaemia: urgent ED assessment. SGLT2 inhibitors may cause DKA without marked hyperglycaemia.",
    "Suspected type 1 diabetes, pregnancy or symptomatic catabolic hyperglycaemia requires prompt separate assessment."
  ],
  "assessment": [
    "Confirm diagnosis using laboratory HbA1c ≥6.3% (standardised assay), fasting venous plasma glucose ≥7.0 mmol/L or random/2-hour OGTT plasma glucose ≥11.1 mmol/L. In asymptomatic patients obtain two abnormal diagnostic results; consider conditions affecting HbA1c reliability.",
    "Assess BP, BMI, renal function/eGFR, urine ACR, lipids, cardiovascular history, hypoglycaemia risk, foot and retinal status.",
    "Individualise HbA1c: <7% for most adults; ≤6.5% for selected younger uncomplicated patients; relax targets when frailty, comorbidity or hypoglycaemia risk warrants."
  ],
  "treatment": [
    "Lifestyle intervention and diabetes education throughout. Newly diagnosed stable T2DM: CPG HbA1c-based approach — <6.5% consider metformin; 6.5–7.4% mono/dual therapy; 7.5–8.4% dual therapy; 8.5–10% triple therapy; >10% or FPG >13 mmol/L consider insulin-based treatment. Review full CPG for corresponding FPG criteria and exceptions.",
    "Choose therapy by cardiorenal profile, weight, hypoglycaemia risk, affordability and renal function. ASCVD: consider GLP-1 RA or SGLT2 inhibitor with demonstrated benefit; HF/CKD: prioritise eligible SGLT2 inhibitor. Check current product-specific renal initiation limits and indication; 2020 CPG predates newer evidence.",
    "Review HbA1c in about 3 months after treatment adjustment. Intensify if above individualised goal; assess adherence and tolerability first.",
    "Consider insulin at diagnosis with symptomatic hyperglycaemia or HbA1c >10% or FPG >13 mmol/L, and if inadequately controlled on other therapy. Exclude acute metabolic crisis first."
  ],
  "meds": [
    "Metformin IR: 500 mg OD with food, gradually increase as tolerated to usual 1000 mg BD. XR: 500 mg OD, titrate to 2000 mg OD if appropriate. eGFR 30–44: review continuation/reduce to ≤1000 mg/day; do not routinely initiate; <30 contraindicated. Hold during significant dehydration/AKI.",
    "Gliclazide MR: 30 mg OM with breakfast, titrate to max 120 mg OM; IR: 40 mg OM to max 160 mg BD. Do not interchange formulations mg-for-mg. Counsel on hypoglycaemia; conservative dosing in CKD/frailty.",
    "Linagliptin 5 mg OD (no renal dose adjustment); sitagliptin 100 mg OD with preserved renal function, 50 mg OD at eGFR 30–44, 25 mg OD at eGFR <30. Verify product information; do not combine DPP4 inhibitors with GLP-1 RA.",
    "Empagliflozin 10 mg OD or dapagliflozin 10 mg OD when appropriate for indication and renal function. Counsel on genital infection, volume depletion and sick-day withholding; stop before major surgery according to product/local protocol.",
    "Basal insulin: 10 units OD or 0.1–0.2 units/kg/day using clinician-supervised fasting glucose titration. Reduce by 10–20% for unexplained hypoglycaemia and review. Reassess sulphonylurea when starting insulin; provide SMBG and hypoglycaemia education. If fasting glucose at goal but HbA1c high, assess postprandial glucose rather than escalating basal indefinitely."
  ],
  "prevention": [
    "Dietitian/diabetes educator referral where available; physical activity as tolerated, smoking cessation, weight management. Review BP, lipids and statin indication; consider ACE inhibitor/ARB for appropriate albuminuric hypertension.",
    "At least annual renal assessment (eGFR and urine ACR), foot examination, retinal screening according to findings/local schedule; more frequent follow-up if abnormal. HbA1c every 3–6 months according to control."
  ],
  "referral": [
    "Urgent ED for suspected DKA/HHS, severe hypoglycaemia or acute diabetic foot infection/ischaemia. Refer for persistent poor control, complex insulin treatment, advanced CKD or progressive complications."
  ],
  "sources": [
    [
      "MOH Malaysia T2DM CPG 6th edition (2020) — full guideline via MEMS",
      "https://mems.my/wp-content/uploads/2021/03/CPG-T2DM_6th-Edition-2020_210226.pdf"
    ],
    [
      "MOH T2DM quick reference guide",
      "https://www.moh.gov.my/images/04-penerbitan/penerbitan-klinikal/panduan-amalan-klinikal/QR_T2DM_6th_Edition_QR_Guide_Digital.pdf"
    ],
    [
      "MEMS guideline landing page",
      "https://mems.my/cpg-management-of-type-2-diabetes-mellitus-6th-edition/"
    ]
  ]
});
})();

// Reproductive health clinical cards — 9 Dec 2026
window.LOCUM_CASES.push(...[
  {
    "id": "emergency-contraception",
    "title": "Emergency contraception (Postinor-2 / Escapelle / Ella)",
    "category": "O&G",
    "tags": [
      "Sexual health",
      "Adult"
    ],
    "synonyms": [
      "morning after pill",
      "emergency pill",
      "pil perancang kecemasan",
      "postinor",
      "escapelle",
      "ella",
      "levonorgestrel",
      "ulipristal",
      "unprotected sex"
    ],
    "reviewed": "9 Dec 2026",
    "evidence": "NPRA Malaysian product information; WHO EC; CDC U.S. SPR 2024",
    "redFlags": [
      "Severe unilateral pelvic pain, syncope, shoulder-tip pain or heavy bleeding: urgent assessment for ectopic pregnancy or other emergency. Sexual assault: offer trauma-informed care, STI/HIV prophylaxis assessment and appropriate referral without delaying EC."
    ],
    "assessment": [
      "Establish timing of all unprotected intercourse in this cycle, LMP, cycle regularity, contraception failure, pregnancy possibility, weight/BMI, breastfeeding, medications and recent hormonal contraception. A negative early urine pregnancy test cannot exclude recent conception; do not delay time-sensitive EC unnecessarily.",
      "Oral EC mainly delays ovulation; it is not reliable after ovulation and does not terminate an established pregnancy. Offer copper IUD as most effective EC if eligible. Higher weight/BMI can reduce oral EC effectiveness, particularly LNG; offer Cu-IUD or consider UPA if suitable, without withholding available EC."
    ],
    "treatment": [
      "Within 72 h: LNG or UPA or Cu-IUD according to individual factors. At 72–120 h: prefer UPA or Cu-IUD. LNG beyond 72 h is outside Malaysian product label; some international guidance supports use up to 120 h with reduced effectiveness if preferred options unavailable. Beyond 120 h seek urgent specialist assessment; Cu-IUD may still be possible within 5 days of estimated ovulation.",
      "Cu-IUD: generally within 5 days of first unprotected intercourse; if ovulation can be estimated, insertion may be possible later provided no more than 5 days after ovulation. Assess eligibility and refer to trained provider.",
      "Current/recent (past 4 weeks) hepatic enzyme inducers (e.g. rifampicin, carbamazepine, phenytoin): prefer Cu-IUD; avoid UPA. If Cu-IUD declined or unsuitable, Malaysian LNG PI allows 3 mg stat within 72 h; efficacy uncertain. Avoid combining LNG and UPA. UPA not recommended in severe asthma treated with oral glucocorticoids or severe hepatic impairment. Review recent progestogen use and product-specific breastfeeding advice."
    ],
    "meds": [
      "<strong>Postinor-2 0.75 mg:</strong> 2 tablets PO together (total 1.5 mg) as soon as possible, preferably within 12 h, no later than 72 h per Malaysian PI.",
      "<strong>Levonorgestrel 1.5 mg (e.g. Escapelle):</strong> 1 tablet PO stat within 72 h; confirm product strength and PI.",
      "<strong>Ella (ulipristal acetate 30 mg):</strong> 1 tablet PO stat within 120 h; with or without food.",
      "If vomiting within 3 h, repeat the full dose promptly; consider antiemetic if needed."
    ],
    "prevention": [
      "After LNG, start/resume hormonal contraception immediately. After UPA, wait 5 full days before starting/resuming progestogen-containing contraception (day 6); this includes norethisterone used for period delay. Use condoms/abstain during waiting and until method effective; CDC advises 7 days after restarting, and Malaysian product leaflets advise barrier protection until next menses. No protection for subsequent intercourse or STIs.",
      "Advise UPT 21 days after last unprotected intercourse; test earlier if period delayed >5 days after LNG or >7 days after UPA, unusual bleeding or pregnancy symptoms; repeat at 21 days if earlier negative. Nausea, headache, spotting and altered timing of next period may occur. Discuss ongoing contraception and STI screening as indicated."
    ],
    "referral": [
      "Same-day family planning/O&G referral for Cu-IUD or complex timing/drug interactions; urgent ED for ectopic red flags. If pregnancy confirmed, assess location as clinically indicated."
    ],
    "sources": [
      [
        "NPRA Postinor-2 Malaysian PI",
        "https://quest3plus.bpfk.gov.my/front-end/attachment/627/pharma/213397/V_88002_20231214_151845_D3.pdf"
      ],
      [
        "NPRA Ella Malaysian PI",
        "https://quest3plus.bpfk.gov.my/front-end/attachment/3051/pharma/57578/V_90784_20240325_155320_D3.pdf"
      ],
      [
        "WHO emergency contraception",
        "https://www.who.int/news-room/fact-sheets/detail/emergency-contraception"
      ],
      [
        "CDC emergency contraception",
        "https://www.cdc.gov/contraception/hcp/usspr/emergency-contraception.html"
      ],
      [
        "UK MHRA enzyme inducer interaction",
        "https://www.gov.uk/drug-safety-update/levonorgestrel-containing-emergency-hormonal-contraception-advice-on-interactions-with-hepatic-enzyme-inducers-and-contraceptive-efficacy"
      ]
    ]
  },
  {
    "id": "menstrual-postponement",
    "title": "Menstrual postponement (Umrah / Haji / travel)",
    "category": "O&G",
    "tags": [
      "Adult"
    ],
    "synonyms": [
      "delay period",
      "stop period",
      "tunda haid",
      "tahan haid",
      "ubat stop period",
      "umrah",
      "haji",
      "norethisterone",
      "normens",
      "norcolut",
      "sunolut",
      "medroxyprogesterone"
    ],
    "reviewed": "9 Dec 2026",
    "evidence": "NPRA Normens 5 mg RiMUP; NHS SPS 2025; norethisterone SmPC",
    "redFlags": [
      "Do not prescribe norethisterone in pregnancy/suspected pregnancy, current or previous VTE, significant arterial thrombotic disease, severe active liver disease, unexplained vaginal bleeding or hormone-sensitive malignancy; check product-specific contraindications (including breastfeeding for Normens, migraine with focal neurological symptoms). Urgent ED for chest pain, breathlessness, unilateral leg swelling, sudden neurological symptoms; stop medicine and assess."
    ],
    "assessment": [
      "Plan ideally several weeks before travel. Record LMP, expected next period, regularity, travel dates, contraception, recent unprotected sex and pregnancy risk. Exclude pregnancy as appropriate; early negative UPT does not exclude conception. Assess BP, BMI, smoking, migraine/aura, personal/family thrombosis history, prolonged immobility, liver disease, malignancy and interactions. Long flights add VTE risk.",
      "Menstrual postponement differs from treatment of active heavy bleeding; if bleeding has started, the standard delay regimen may not work reliably. Investigate abnormal bleeding rather than automatically prescribing."
    ],
    "treatment": [
      "For suitable patients, commence norethisterone about 3 days before expected menses, continue only for the necessary period within the selected product's approved duration. Normens Malaysian RiMUP specifies a maximum course of 10–14 days; longer Hajj itineraries need advance individual planning, not automatic refills. UK SPS permits longer use in its setting; do not assume this is the local product label.",
      "Existing eligible users of monophasic combined oral contraceptive: omit hormone-free interval/placebo tablets and start next active pack directly; confirm formulation and contraindications. Do not apply this generically to multiphasic pills. POP alone does not reliably postpone menses.",
      "Alternative if norethisterone unsuitable: consider oral medroxyprogesterone only after individual assessment (off-label for delay); it is not automatically safe with all thrombotic or other contraindications. Specialist input for prolonged suppression or complex history."
    ],
    "meds": [
      "<strong>Norethisterone 5 mg (e.g. Normens, verify equivalent strength and brand PI):</strong> 1 tablet PO TDS, start 3 days before anticipated menses. For Normens limit total treatment to 10–14 days per Malaysian RiMUP. Withdrawal bleeding usually occurs 2–3 days after stopping. Example: expected menses on 10th, start 7th; a 10-day course requires 30 tablets. Do not double missed doses.",
      "<strong>Medroxyprogesterone acetate 10 mg PO TDS:</strong> off-label option described by NHS SPS; breakthrough bleeding possible. Not a contraceptive. Check local PI, pregnancy and contraindications before prescribing."
    ],
    "prevention": [
      "Norethisterone 5 mg TDS is not reliable contraception; use appropriate contraception. Do not start progestogen within 5 days after ulipristal EC. Spotting/breakthrough bleeding may occur; complete suppression is not guaranteed. If no withdrawal bleed, assess pregnancy.",
      "Counsel on long-haul travel: regular walking/calf exercises, avoid prolonged immobility; individualized VTE prevention for high-risk patients. No routine aspirin solely for travel. Advise urgent review for VTE symptoms, severe headache, jaundice or unusually heavy bleeding."
    ],
    "referral": [
      "Refer to O&G/family planning for prolonged Hajj suppression, irregular cycles, contraindications, suspected pregnancy or persistent abnormal bleeding."
    ],
    "sources": [
      [
        "NPRA Normens 5 mg Malaysian RiMUP",
        "https://quest3plus.bpfk.gov.my/front-end/attachment/17780/pharma/59719/V_92181_20250613_085601_D4.pdf"
      ],
      [
        "NHS SPS choosing a medicine to delay periods (2025)",
        "https://sps.nhs.uk/articles/choosing-a-medicine-to-delay-periods/"
      ],
      [
        "Norethisterone 5 mg SmPC",
        "https://www.medicines.org.uk/emc/product/1494/smpc"
      ],
      [
        "CDC emergency contraception (UPA interaction)",
        "https://www.cdc.gov/contraception/hcp/usspr/emergency-contraception.html"
      ]
    ]
  }
]);

window.LOCUM_CASES.push({
  "id": "ckd-staging",
  "title": "Chronic kidney disease (CKD) — CGA staging and referral",
  "category": "GU",
  "tags": [
    "Adult",
    "Endocrine"
  ],
  "synonyms": [
    "CKD",
    "renal impairment",
    "eGFR",
    "GFR",
    "albuminuria",
    "uACR",
    "kidney disease",
    "CKD staging",
    "KDIGO"
  ],
  "reviewed": "9 Dec 2026",
  "evidence": "KDIGO 2024 CKD guideline; MOH Malaysia CKD CPG second edition; NIDDK CKD-EPI 2021",
  "redFlags": [
    "Suspected AKI, rapidly rising creatinine, severe hyperkalaemia, pulmonary oedema, severe acidosis or symptomatic uraemia: urgent assessment/ED as appropriate. Do not classify acute changes as established CKD."
  ],
  "assessment": [
    "CKD: abnormal kidney structure or function for at least 3 months, including persistent eGFR <60 mL/min/1.73 m² or markers of kidney damage. Establish cause, chronicity and albuminuria; G1/G2 alone do not diagnose CKD.",
    "G1 ≥90; G2 60–<90; G3a 45–<60; G3b 30–<45; G4 15–<30; G5 <15 mL/min/1.73 m².",
    "uACR: A1 <3 mg/mmol (<30 mg/g); A2 3–30 mg/mmol (30–300 mg/g); A3 >30 mg/mmol (>300 mg/g). Use reported unit; confirm abnormal results, preferably first morning specimen.",
    "KDIGO risk by A1/A2/A3: G1 and G2 low/moderate/high; G3a moderate/high/very high; G3b high/very high/very high; G4 and G5 very high across all albuminuria categories. Low risk with no other kidney damage is not CKD.",
    "Use laboratory-reported eGFR when available; if estimating with adult CKD-EPI 2021 creatinine equation, use stable IDMS-traceable creatinine. Not reliable in AKI, pregnancy or extremes of muscle mass; consider cystatin C/combined equation when accuracy matters. eGFR indexed to 1.73 m² is not automatically interchangeable with Cockcroft–Gault CrCl for drug dosing."
  ],
  "treatment": [
    "Assess cause, BP, diabetes, cardiovascular risk, volume status, medication/nephrotoxin exposure, urinalysis, electrolytes and other tests as indicated. Monitor eGFR and uACR at least annually in established CKD, more often when risk is higher or treatment changes.",
    "Individualize kidney-protective treatment according to cause, eGFR, albuminuria, BP and contraindications; review ACEi/ARB and SGLT2 inhibitor eligibility using current guidance; check creatinine and potassium after RAS blockade initiation or titration. Avoid combining ACEi and ARB."
  ],
  "meds": [
    "Review renal dosing using the measure required by the individual product label; avoid routine NSAIDs and unnecessary nephrotoxins. Do not prescribe solely from a stage number."
  ],
  "prevention": [
    "Counsel on smoking cessation, appropriate activity, BP and glycaemic control, and individualized dietary advice. Avoid high-risk supplements and dehydration."
  ],
  "referral": [
    "Consider nephrology referral for eGFR <30, uncertain/hereditary cause, sustained GFR decline >20% (or >30% after initiating haemodynamically active treatment), persistent ACR >700 mg/g (approximately >70 mg/mmol), significant albuminuria with haematuria, resistant hypertension, persistent potassium abnormalities or CKD complications.",
    "For confirmed CKD G3–G5, a validated 5-year kidney failure risk of 3–5% can inform referral in addition to clinical criteria. Use local referral pathways; dialysis initiation depends on clinical status, not G5 alone."
  ],
  "sources": [
    [
      "KDIGO 2024 CKD guideline",
      "https://kdigo.org/guidelines/ckd-evaluation-and-management/"
    ],
    [
      "MOH Malaysia CKD CPG second edition",
      "https://www2.moh.gov.my/images/04-penerbitan/penerbitan-klinikal/panduan-amalan-klinikal/CPG%20Management%20of%20Chronic%20Kidney%20%20Disease%20Second%20Edition.pdf"
    ],
    [
      "NIDDK adult eGFR equations",
      "https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations/adults"
    ]
  ]
});

// Lactation suppression — Malaysia-specific prescribing reference.
window.LOCUM_CASES = window.LOCUM_CASES || [];
window.LOCUM_CASES.push({
  "id": "lactation-suppression",
  "title": "Lactation suppression (ubat berhenti susu / cabergoline)",
  "category": "O&G",
  "tags": [],
  "synonyms": [
    "cabergoline",
    "Dostinex",
    "stop susu",
    "berhenti susu",
    "hentikan susu badan",
    "weaning",
    "lactation suppression",
    "inhibition of lactation",
    "bromocriptine"
  ],
  "evidence": "FUKKM A* / Malaysia NPRA product information / SmPC — reviewed 12 Dec 2026",
  "redFlags": [
    "Severe or persistent headache, visual symptoms, chest pain, dyspnoea, seizure, focal neurological deficit or acute psychiatric symptoms: urgent emergency assessment; withhold further cabergoline.",
    "Postpartum hypertension / suspected pre-eclampsia, fever with focal breast erythema or suspected abscess: assess promptly; do not treat solely with lactation suppression."
  ],
  "assessment": [
    "Confirm informed decision and reason for stopping breastfeeding, postpartum timing, established milk supply, infant feeding plan and alternative feeding arrangements. Gradual weaning is preferred for routine cessation.",
    "Check BP, pregnancy possibility, history of hypertensive disorders of pregnancy, cardiac disease/valvulopathy, fibrosis, serious psychiatric illness including puerperal psychosis, hepatic disease, ergot allergy and current medication.",
    "Avoid in uncontrolled hypertension, pre-eclampsia or postpartum hypertension, ergot hypersensitivity or history of pulmonary/pericardial/retroperitoneal fibrosis. Avoid in puerperal psychosis or known significant valvular disease without specialist review. Seek specialist advice for significant cardiovascular, renal or hepatic disease."
  ],
  "treatment": [
    "Gradually reduce feeds or pumping, express only enough to relieve discomfort, use supportive non-constricting bra, cold compresses and suitable analgesia. Do not restrict fluids or tightly bind breasts.",
    "Consider cabergoline only after individual risk–benefit assessment and counselling. Malaysian FUKKM lists it as category A* (observe local prescribing privileges and referral pathway). US FDA labeling advises against postpartum physiological lactation suppression due to serious adverse event concerns; local approved indications differ.",
    "Monitor BP at baseline and after dosing, especially over the first few days. Advise slow position changes, avoid driving if dizzy or drowsy; arrange follow-up if milk production persists. Do not repeat course automatically."
  ],
  "meds": [
    "<strong>Inhibition on first postpartum day:</strong> Cabergoline 0.5 mg tablets, 1 mg PO once (2 tablets), with food. Dispense 2 tablets.",
    "<strong>Established lactation:</strong> Cabergoline 0.5 mg tablets, 0.25 mg PO every 12 hours for 2 days (half tablet per dose, 4 doses, total 1 mg). Dispense 2 tablets; confirm product can be halved. Take with food. Do not exceed 0.25 mg per individual dose in this indication.",
    "Common adverse effects: nausea, dizziness, headache, somnolence, postural hypotension. Rare serious postpartum cardiovascular, neurological and psychiatric reactions may occur.",
    "Check interactions: avoid dopamine antagonists (e.g. metoclopramide and antipsychotics), macrolides (e.g. erythromycin) and other ergot drugs; review concomitant BP-lowering drugs. Do not use bromocriptine routinely for physiological lactation suppression."
  ],
  "prevention": [
    "Counsel on adequate infant feeding and gradual weaning. Assess breast pain, engorgement or fever; seek care for worsening symptoms. Avoid pregnancy for at least one month following cabergoline per product information; discuss contraception."
  ],
  "referral": [
    "Refer to O&G or appropriate specialist for high-risk postpartum patients, contraindications, unclear indication or persistent symptoms. Urgent emergency evaluation for severe headache, visual disturbance, chest pain, seizures, focal deficits or acute psychiatric symptoms."
  ],
  "sources": [
    [
      "FUKKM — Cabergoline 0.5 mg",
      "https://pharmacy.moh.gov.my/en/apps/fukkm?page=7"
    ],
    [
      "NPRA Malaysia — Dostinex prescribing information",
      "https://quest3plus.bpfk.gov.my/front-end/attachment/286/pharma/210501/V_22602_20180928_072816_D3.pdf"
    ],
    [
      "Dostinex SmPC — dosing and safety",
      "https://www.medicines.org.uk/emc/product/1691/smpc"
    ],
    [
      "MSF — Cabergoline oral",
      "https://medicalguidelines.msf.org/en/viewport/EssDr/english/cabergoline-oral-16685428.html"
    ],
    [
      "US FDA 2025 label — postpartum safety limitation",
      "https://labeling.pfizer.com/ShowLabeling.aspx?id=1776"
    ]
  ]
});

// Paediatric labial adhesion — reviewed 12 Dec 2026.
window.LOCUM_CASES.push({
  "id": "labial-adhesion",
  "title": "Labial adhesion / labial fusion (Premarin)",
  "category": "Paediatrics",
  "tags": [
    "O&G",
    "GU"
  ],
  "synonyms": [
    "labial adhesion",
    "labial fusion",
    "labial synechiae",
    "Premarin",
    "conjugated estrogen",
    "conjugated oestrogen",
    "labia bercantum",
    "laluan vagina tertutup",
    "kemaluan tertutup"
  ],
  "evidence": "NASPAG clinical recommendation; CHOP; Children's Colorado; StatPearls; NPRA registered strength — reviewed 12 Dec 2026. Paediatric use is off-label.",
  "redFlags": [
    "Acute urinary retention, painful distended bladder or systemic illness with suspected UTI: urgent hospital assessment.",
    "Uncertain anatomy, unexplained genital bleeding, trauma or suspected congenital obstruction: prompt specialist assessment; do not attempt separation."
  ],
  "assessment": [
    "Prepubertal labia minora joined in the midline by a thin membrane; distinguish from imperforate hymen, vaginal atresia and lichen sclerosus. External inspection only, with consent and appropriate chaperone.",
    "Assess urinary stream, post-void dribbling, dysuria, recurrent UTI and vulval irritation. Urinalysis/culture if UTI suspected. Do not treat normal genital anatomy."
  ],
  "treatment": [
    "Asymptomatic and voiding normally: reassurance, gentle vulval hygiene and observation; most resolve spontaneously. No routine estrogen.",
    "Symptomatic confirmed adhesion: consider a short course of topical estrogen after discussing off-label use, contraindications and adverse effects. Review at 2 weeks; use shortest effective duration.",
    "No forced manual separation, cutting, probing or needle puncture. Refer refractory or complicated cases to paediatric gynaecology/urology."
  ],
  "meds": [
    "<strong>Premarin (conjugated estrogens) 0.625 mg/g cream:</strong> apply a very small thin film directly to the external adhesion line BD for an initial 2 weeks; reassess. Stop once separated; if needed continue under clinician review up to 6 weeks total. Do not insert into vagina or use adult vaginal applicator/dose. Paediatric indication off-label.",
    "Check estrogen contraindications and product information. Possible transient breast budding, local pigmentation/irritation and rare spotting; stop and review if these occur.",
    "After separation: petroleum jelly thin layer externally BD for at least 1 month; longer if recurrent, with clinician review."
  ],
  "prevention": [
    "Avoid fragranced soaps, bubble baths and vigorous cleaning. Maintain gentle hygiene and manage vulvovaginitis or dermatitis. Recurrence is possible before puberty."
  ],
  "referral": [
    "Refer if diagnosis uncertain, dense/scarred fusion, recurrent symptomatic adhesion, suspected lichen sclerosus or inadequate response after 4–6 weeks. Urgent referral for retention or systemic illness."
  ],
  "counsel": {
    "ms": [
      "Basuh tangan. Sapu krim Premarin sedikit sahaja pada garisan labia yang bercantum, pagi dan malam, selama 2 minggu sebelum pemeriksaan semula.",
      "Jangan masukkan krim ke dalam vagina, jangan guna aplikator dan jangan paksa membuka lekatan. Hentikan krim apabila lekatan terbuka dan maklumkan doktor.",
      "Selepas lekatan terbuka, sapu petroleum jelly nipis pada kawasan luar pagi dan malam. Jumpa doktor jika ada perubahan payudara, pendarahan atau iritasi; segera ke hospital jika tidak boleh kencing."
    ],
    "en": [
      "Wash hands. Apply a tiny film of Premarin to the external adhesion line morning and evening for 2 weeks, then attend review.",
      "Do not insert cream into the vagina or use an applicator; never force separation. Stop estrogen when the adhesion resolves and inform the clinician.",
      "After separation use a thin external layer of petroleum jelly twice daily. Seek review for breast changes, bleeding or irritation; urgent care if unable to pass urine."
    ]
  },
  "sources": [
    [
      "NPRA Malaysia — Premarin registered product strength",
      "https://quest3plus.bpfk.gov.my/pmo2/detail.php?id=MAL19870655A&type=product"
    ],
    [
      "NASPAG — Clinical recommendation: labial adhesions",
      "https://pubmed.ncbi.nlm.nih.gov/26162697/"
    ],
    [
      "CHOP — Labial adhesions",
      "https://www.chop.edu/conditions-diseases/labial-adhesions"
    ],
    [
      "Children's Colorado — Labial adhesions",
      "https://www.childrenscolorado.org/conditions-and-advice/conditions-and-symptoms/conditions/labial-adhesion/"
    ],
    [
      "StatPearls — Labial adhesions",
      "https://www.ncbi.nlm.nih.gov/books/NBK470461/"
    ],
    [
      "Treatment of labial fusion with topical estrogen therapy — maintenance emollient",
      "https://pubmed.ncbi.nlm.nih.gov/15821849/"
    ]
  ]
});
