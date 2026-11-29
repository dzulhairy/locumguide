// Ophthalmology topics — added 29 Nov 2026.
// Sources: MOH NAG 2024 A7 (ocular infections, adult) and B6 (neonatal infections); RCH Melbourne Clinical Practice
// Guidelines "Acute red eye" and "Acute eye injury". Each card cites what it uses.
(function(){
const NAG = "https://sites.google.com/moh.gov.my/nag/contents/";
const S = {
  a7: ["MOH NAG 2024 — A7 Ocular infections (adult)", NAG + "section-a-adult/a7-ocular-infections"],
  b6: ["MOH NAG 2024 — B6 Neonatal infections (ophthalmia neonatorum)", NAG + "section-b-paediatrics/b6-neonatal-infections"],
  redeye: ["RCH Melbourne CPG — Acute red eye", "https://www.rch.org.au/clinicalguide/guideline_index/Acute_red_eye/"],
  injury: ["RCH Melbourne CPG — Acute eye injury", "https://www.rch.org.au/clinicalguide/guideline_index/Acute_eye_injury/"]
};
const STAMP = "29 November 2026";
const add = [
{
  id:"red-eye-triage", title:"Red eye — rapid triage", category:"Eye", tags:["Emergency"],
  synonyms:["red eye","mata merah","sakit mata","painful red eye","photophobia","silau","penglihatan kabur","blurred vision","eye pain"],
  evidence:"RCH CPG + NAG",
  redFlags:["<strong>Sight-threatening features — same-day/urgent ophthalmology:</strong> severe eye pain, photophobia, reduced visual acuity, history of possible penetrating injury, chemical injury.",
    "Contact-lens wearer with a painful red eye (infectious keratitis until proven otherwise).",
    "Cloudy cornea with fixed mid-dilated pupil, headache and vomiting (acute angle-closure glaucoma); hypopyon or recent eye surgery/injury (endophthalmitis).",
    "Neonate with conjunctivitis; proptosis or restricted eye movement (orbital cellulitis); vesicles on the nose tip/eyelid (HSV/HZO)."],
  assessment:["Always check and record <strong>visual acuity</strong> in both eyes, then pupils, cornea (fluorescein), discharge, lids and eye movements.",
    "<strong>Pain + photophobia + watery discharge:</strong> foreign body, corneal abrasion/ulcer, herpetic ulcer, acute angle-closure glaucoma.",
    "<strong>Purulent discharge:</strong> bacterial conjunctivitis, infectious keratitis, endophthalmitis.",
    "<strong>Itch + lid swelling + watery discharge:</strong> allergic or viral conjunctivitis.",
    "<strong>Dull aching pain:</strong> iritis/uveitis, scleritis. <strong>Painless red patch:</strong> subconjunctival haemorrhage. <strong>Focal redness:</strong> trauma, episcleritis."],
  treatment:["Treat the specific diagnosis (see the Eye topics). Do not give topical steroid for an undiagnosed red eye.",
    "Be cautious diagnosing <em>unilateral</em> conjunctivitis — consider keratitis, foreign body, iritis or glaucoma."],
  meds:["Medication depends on the diagnosis — open the specific Eye topic.",
    "Avoid repeated topical anaesthetic drops (delay corneal healing); use only for examination."],
  prevention:["Contact-lens hygiene; protective eyewear for grinding, hammering and chemicals."],
  referral:["Urgent ophthalmology for any red flag; contact ophthalmology for iritis/uveitis and (urgently) scleritis."],
  sources:[S.redeye, S.injury, S.a7]
},
{
  id:"corneal-abrasion", title:"Corneal abrasion / corneal foreign body", category:"Eye", tags:["Emergency"],
  synonyms:["corneal abrasion","foreign body eye","habuk masuk mata","benda asing mata","calar kornea","scratched eye","metal in eye","fluorescein"],
  evidence:"RCH CPG",
  redFlags:["Possible penetrating injury or ruptured globe (high-velocity projectile — grinding, hammering, lawn mower; irregular pupil, hyphaema, loss of red reflex, distorted globe): <strong>stop examining, eye shield, nil by mouth, urgent ophthalmology</strong>.",
    "Embedded, metallic (rust ring), large, deep or central corneal foreign body; defect >2 mm deep (manage as penetrating).",
    "Contact-lens wearer with corneal opacity/infiltrate (keratitis)."],
  assessment:["Visual acuity both eyes. Topical anaesthetic (e.g. tetracaine 0.5–1% or oxybuprocaine 0.4%, one drop) to examine.",
    "Evert the upper lid to look for a subtarsal foreign body (vertical linear abrasions suggest one). Stain with fluorescein (one drop, or strip wetted with 0.9% saline touched to the lower lid)."],
  treatment:["Remove a small superficial foreign body with a moistened cotton bud (a 25G needle bevel-up only if trained, with slit lamp, in a cooperative patient).",
    "Daily review (visual acuity + fluorescein) until the epithelium has healed; seek ophthalmology advice if pain persists >48 h or no improvement.",
    "Do NOT send the patient home with anaesthetic drops."],
  meds:["<strong>Small defect (&lt;2 mm):</strong> chloramphenicol 0.5% eye drops four times daily for 5–7 days.",
    "<strong>Larger defect (&gt;2 mm):</strong> chloramphenicol 1% eye ointment and double eye-pad overnight, review next day.",
    "Oral analgesia (paracetamol/NSAID if suitable)."],
  prevention:["Protective eyewear for grinding, drilling and hammering."],
  referral:["Ophthalmology for embedded/metallic/large/deep/central foreign bodies, suspected penetration, or failure to heal."],
  sources:[S.injury, S.redeye]
},
{
  id:"chemical-eye-injury", title:"Chemical eye injury (acid / alkali)", category:"Eye", tags:["Emergency"],
  synonyms:["chemical eye injury","chemical burn eye","alkali eye","acid eye","kimia masuk mata","clorox mata","lime eye","kapur masuk mata","cement eye"],
  evidence:"RCH CPG",
  redFlags:["<strong>Alkali</strong> (lime/kapur, cement, oven cleaner, ammonia) penetrates deeper than acid — irrigate first, examine later.",
    "Corneal opacity, conjunctival pallor (blanching) or reduced vision = severe burn."],
  assessment:["Start irrigation <strong>before</strong> a full examination. Then check visual acuity and pH in the conjunctival fornix (universal indicator paper)."],
  treatment:["<strong>Urgent copious irrigation</strong> after a topical anaesthetic drop, including under the upper lid; sedation may be needed in children.",
    "0.9% sodium chloride: about 3 litres through an open giving set over ~15 minutes, from 3–5 cm above the eye, with the patient looking left, right, up and down.",
    "Continue until the pH is normal (6–8). Remove particulate (e.g. lime) completely with a moistened cotton bud.",
    "Thermal burns: first aid and irrigation take precedence over full examination."],
  meds:["Topical anaesthetic to allow irrigation (e.g. tetracaine). Further treatment per ophthalmology.",
    "Analgesia as needed."],
  prevention:["Eye protection when handling cleaning chemicals, lime/cement."],
  referral:["Discuss <strong>all</strong> chemical and thermal eye burns with ophthalmology."],
  sources:[S.injury]
},
{
  id:"keratitis", title:"Keratitis — bacterial / contact lens / herpes simplex", category:"Eye", tags:["Emergency","Infection"],
  synonyms:["keratitis","corneal ulcer","ulser kornea","contact lens eye infection","dendritic ulcer","herpes simplex keratitis","hsv keratitis","acyclovir eye ointment"],
  evidence:"MOH NAG 2024 + RCH",
  redFlags:["Painful red eye with reduced vision, photophobia and a corneal opacity (white spot) or ulcer on fluorescein — <strong>urgent ophthalmology</strong>.",
    "Contact-lens wearer (Pseudomonas, Acanthamoeba): keep the lens and case for culture if possible.",
    "Dendritic (branching) ulcer on fluorescein = herpes simplex; do NOT give topical steroid."],
  assessment:["Visual acuity, fluorescein staining, look for infiltrate/hypopyon. Ask about contact lenses, trauma, previous herpes, steroid drops."],
  treatment:["Bacterial keratitis is treated with intensive hourly fluoroquinolone drops started by/with ophthalmology (NAG A7) — refer the same day.",
    "Herpes simplex keratitis: topical acyclovir; stromal/endothelial disease needs oral acyclovir and ophthalmology."],
  meds:["<strong>Bacterial keratitis (NAG A7, specialist-initiated):</strong> mild — ciprofloxacin 0.3%, moxifloxacin 0.5% or levofloxacin 0.5% eye drops every 1–2 h; severe — two agents (e.g. fluoroquinolone + fortified gentamicin) every 1–2 h. Contact-lens related: ciprofloxacin 0.3% or levofloxacin q1–2h.",
    "<strong>Herpes simplex keratitis (NAG A7):</strong> acyclovir 3% eye ointment 5 times daily for 10–14 days or until 3 days after healing (whichever is shorter). Stromal/endothelial disease: acyclovir 400 mg PO 5 times daily for 7–10 days. Recurrent cases: prophylaxis acyclovir 400 mg PO q12h for 12 months (specialist).",
    "<strong>Herpes zoster ophthalmicus:</strong> needs systemic antiviral — see the Herpes zoster topic."],
  prevention:["Contact lenses: no sleeping or swimming in lenses; never rinse lenses/case with tap water."],
  referral:["Same-day ophthalmology for every suspected keratitis."],
  sources:[S.a7, S.redeye]
},
{
  id:"allergic-conjunctivitis", title:"Allergic conjunctivitis", category:"Eye", tags:[],
  synonyms:["allergic conjunctivitis","mata gatal","itchy eyes","alahan mata","hay fever eyes","vernal","antihistamine eye drops"],
  evidence:"RCH CPG",
  redFlags:["Reduced vision, photophobia, pain or corneal staining — not simple allergy (consider keratitis, vernal keratoconjunctivitis); refer.",
    "Unilateral symptoms — reconsider the diagnosis."],
  assessment:["Bilateral itch, watery discharge, burning and lid swelling, often in an atopic patient (allergic rhinitis, eczema, asthma). Cornea clear."],
  treatment:["Allergen avoidance, cool compresses, artificial tears; avoid rubbing the eyes.",
    "Antihistamine — topical or oral (RCH). Treat coexisting allergic rhinitis (see that topic)."],
  meds:["Oral second-generation antihistamine (licensed dose for age) and/or a topical antihistamine/mast-cell stabiliser eye drop as per local formulary.",
    "Lubricant eye drops (artificial tears).",
    "Do not use topical steroid eye drops in primary care."],
  prevention:["Reduce dust-mite and pet-dander exposure; wraparound glasses outdoors."],
  referral:["Ophthalmology for severe or persistent symptoms, corneal involvement or if steroid drops are being considered."],
  sources:[S.redeye]
},
{
  id:"subconjunctival-haemorrhage", title:"Subconjunctival haemorrhage", category:"Eye", tags:[],
  synonyms:["subconjunctival haemorrhage","subconjunctival hemorrhage","darah dalam mata","pendarahan mata","mata berdarah","red patch eye"],
  evidence:"RCH CPG",
  redFlags:["History of trauma: consider penetrating injury; if the posterior edge cannot be seen, consider orbital or skull-base fracture.",
    "Infants: may be a sign of non-accidental injury.",
    "Recurrent or with other bleeding: check BP, anticoagulant/antiplatelet use, bleeding disorder."],
  assessment:["Painless, well-demarcated bright red patch, no discharge, normal vision. Often after coughing, sneezing, vomiting or straining."],
  treatment:["Reassure and observe — usually resolves spontaneously within 1–3 weeks."],
  meds:["No treatment needed. Lubricant drops only if irritated."],
  prevention:["Investigate recurrent episodes (bleeding disorder, hypertension, anticoagulation)."],
  referral:["Refer if traumatic with other eye signs, reduced vision, or suspected non-accidental injury."],
  sources:[S.redeye]
},
{
  id:"neonatal-conjunctivitis", title:"Ophthalmia neonatorum (neonatal conjunctivitis)", category:"Eye", tags:["Paediatrics","Emergency"],
  synonyms:["ophthalmia neonatorum","neonatal conjunctivitis","bayi mata bernanah","newborn sticky eye","gonococcal conjunctivitis neonate","chlamydia conjunctivitis baby"],
  evidence:"MOH NAG 2024 + RCH",
  redFlags:["Severe purulent discharge with conjunctival and lid oedema in a newborn: <strong>gonococcal</strong> until proven otherwise — risk of corneal perforation; same-day paediatric/ophthalmology.",
    "Any neonate with conjunctivitis who is unwell, febrile or has vesicles (HSV): septic work-up."],
  assessment:["Swabs for Gram stain, culture, and gonococcal + chlamydia PCR. Ask about maternal STI.",
    "Look for disseminated infection (sepsis, arthritis, meningitis) with gonococcus."],
  treatment:["Gonococcal: immediate and frequent saline eye irrigation + parenteral cephalosporin (hospital). Screen mother and baby for chlamydia and other STIs; treat parents.",
    "Chlamydial: systemic treatment (topical alone is insufficient) + eye toilet; re-swab after treatment (20–30% need a second course).",
    "Other bacteria: topical antibiotic."],
  meds:["<strong>Gonococcal, non-disseminated (NAG B6):</strong> cefotaxime 100 mg/kg IV single dose (continue 48–72 h until systemic infection excluded). Disseminated: cefotaxime 50 mg/kg IV q12h (≤1 week) or q8h (>1 week) for 7 days (10–14 days if meningitis). [RCH alternative: ceftriaxone 25–50 mg/kg single dose — avoid in neonates <41 weeks if jaundiced or on calcium-containing IV fluids.]",
    "<strong>Chlamydial (NAG B6):</strong> erythromycin ethylsuccinate 12.5 mg/kg PO q6h for 14 days; alternative azithromycin 20 mg/kg PO once daily for 3 days.",
    "<strong>Other organisms (RCH):</strong> chloramphenicol 0.5% eye drops 4–6 times daily for 5–7 days."],
  prevention:["Antenatal STI screening and treatment."],
  referral:["Same-day paediatrics/neonatology for suspected gonococcal, chlamydial or HSV infection, or any unwell neonate."],
  sources:[S.b6, S.redeye]
},
{
  id:"dacryocystitis", title:"Dacryocystitis (lacrimal sac infection)", category:"Eye", tags:[],
  synonyms:["dacryocystitis","lacrimal sac","bengkak tepi hidung mata","watery eye infection","nasolacrimal duct","tear duct infection"],
  evidence:"MOH NAG 2024",
  redFlags:["Spreading periorbital cellulitis, proptosis, painful/restricted eye movement or reduced vision (orbital spread) — emergency.",
    "Systemically unwell or immunocompromised: IV antibiotics."],
  assessment:["Tender red swelling at the medial canthus (below the inner corner), often with pus expressible from the punctum and a history of watery eye."],
  treatment:["Warm compresses; oral antibiotics for 7 days; consider IV antibiotics in severe infection.",
    "Recurrent episodes: ophthalmology for nasolacrimal duct surgery."],
  meds:["<strong>Adult (NAG A7):</strong> amoxicillin/clavulanate 625 mg PO q8h for 7 days. Alternative: ampicillin/sulbactam 375 mg PO q12h."],
  prevention:["Treat chronic nasolacrimal duct obstruction electively."],
  referral:["Ophthalmology for abscess, orbital signs, recurrence or no response in 48 h."],
  sources:[S.a7]
}
];
add.forEach(c => c.reviewed = STAMP);
window.LOCUM_CASES = [...(window.LOCUM_CASES || []), ...add];
})();
