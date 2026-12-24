# MyHajj Screening Malaysia — validation register (24 Dec 2026)
Status: public educational preview only (requested 24 Dec 2026); 1448H/2027M NOT verified. Source transcription and software logic tests are not clinical validation by a credentialed Hajj examiner.
## Primary sources
- KKM/TH Edition 11 1447H/2026M, 64 pages: https://drive.google.com/file/d/1hXYNWU5tecMl2nfE3VmjiGucZgnYq_Ff/view (accessed via JKNS https://sites.google.com/moh.gov.my/hajijkns1447h2026muntukpeserta/home).
- KKM public landing page marked Edition 11, updated 20 Aug 2026, links to Edition 10 at audit; DO NOT use that download as Edition 11.
- Saudi MOH https://www.moh.gov.sa/en/healthawareness/pilgrims-health/pages/default.aspx links to 1447H PDF https://www.moh.gov.sa/HealthAwareness/Pilgrims-Health/Documents/Hajj-Health-Requirements-English-language.pdf (2026); no 1448H requirements verified.
- TH official 1447H https://www.tabunghaji.gov.my/bm/siaran-media/haji/kerajaan-arab-saudi-umum-syarat-kesihatan-musim-haji.
## Encoded threshold register
|Rule|Source|Boundaries / interpretation|
|---|---|---|
|FC III–IV; mRS >=4|pp.10–11, appendix 2D|Wheelchair caveat requires independent specialist endorsement; never auto-override.|
|mRS=3, STS by age/sex|pp.11,36–38|Below table boundary fails; at boundary requires review due to wording; above high risk. Under 60 uses 60–64. >94 not specified.|
|BMI >=37.5; STOP-BANG >=3 with BMI >=32.5|pp.12,24|Obesity >=27.5 requires screening; high risk refers.|
|SSKM >=14, any always, Q12 nonzero|pp.11,40|Refer; immediate risk separately assessed.|
|ECAQ (age >=60 or risk); 0–4 fail, 5–7 refer, >=8 AD8; AD8 >=2 referral|pp.12,22–25,41–43|General section refers ECAQ <=7; preserve referral even for failed score.|
|6MWT SpO2 <88 or drop >=4 percentage points|pp.13,19|Fail flags; 88–95, positive drop <4 or distance <300 refer. Zero/negative drop is not a fall. Stop rule <90 or chest pain/severe dyspnoea p.47. Incomplete test always review.|
|DM HbA1c >10 or 8.5–10 refer|p.23|Only recent results within 3 months; clinician must confirm date and all other criteria.|
|Disease-specific group criteria|pp.19–31|Manual clinician selection; selected summary, NOT exhaustive, not automated numeric logic. Review full original table and confirm clinical context, timing and combination operators.|
|Vaccination|KKM p.48; Saudi 2026 pp.1–3|Different validity by vaccine formulation and flight/arrival. Checklist only; no automatic vaccine clearance.|
## Test
node tests/myhajj.test.cjs (74 assertions passed in local Node; syntax checks of both scripts passed). Tests cover numeric edges, missing/invalid values, fail/referral precedence and each disease group. No real patients; no independent clinical or end-to-end browser validation performed.
## Release gate
Obtain official 1448H guidance from KKM/TH and Saudi authorities, resolve differences and ambiguous terms with Hajj clinical lead, independently verify disease-specific criteria, provide official examiner review and run browser/mobile/PWA integration tests. Do not enable live-patient decision support or official 2027 use until completed. Educational preview may be published with mandatory training acknowledgement, historical-only output and explicit season lock. Codes shown only as historical preliminary education, never official MyVAS decisions. Module does not transmit or persist input; existing site auth is unchanged.
