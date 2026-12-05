# Anatomy coverage audit

Audit date: 2026-09-13. This is a development catalogue audit, not medical validation. `COMPLETE` is deliberately not assigned to any system until a reference comparison, mesh review, naming review and expert sign-off are complete.

| Area | Status | Evidence in current catalogue | Confirmed gaps / risk |
|---|---|---|---|
| Skeletal / articulations | PARTIAL | 309 meshes; bones and selected joints | cartilage, ligaments and regional verification incomplete |
| Muscular / fascial | PARTIAL | 443 meshes after classification corrections | fascia layers, tendons and expert layer order incomplete |
| Cardiovascular / arterial / venous | PARTIAL | 1,056 meshes | microcirculation and full vessel validation absent |
| Nervous / CNS / PNS / cranial nerves | VERY PARTIAL | 146 meshes, including corrected CNS-associated source meshes | complete spinal cord, roots, plexuses and major peripheral nerves absent |
| Respiratory | PARTIAL | 105 meshes | fine bronchial, alveolar and regional review incomplete |
| Digestive | PARTIAL | 113 meshes | submucosa, mesenteric relations and review incomplete |
| Urinary | VERY PARTIAL | 6 meshes | nephron and renal microanatomy absent |
| Lymphatic | VERY PARTIAL | spleen and two thymus lobes only | nodes, chains, lymphatic vessels, trunks, thoracic/right ducts and cisterna chyli absent |
| Endocrine | VERY PARTIAL | pineal, pituitary and both adrenals | thyroid, parathyroids and endocrine pancreas/gonad detail absent |
| Male reproductive | PARTIAL | 12 source structures | regional and clinical metadata incomplete |
| Female reproductive | VERY PARTIAL | one isolated HRA left ovary | no complete female body, uterus, tubes, cervix, vagina, vulva or clitoris |
| Eye / sensory | PARTIAL | 34 meshes; eye structures and external ear | cochlea, ossicles, vestibular apparatus and detailed ear nerves absent |
| Integumentary / skin | VERY PARTIAL | skin and two hair groups | epidermis, dermis, hypodermis, glands and follicles absent |
| Head & neck / thorax / abdomen / pelvis / limbs | NOT AUDITED | indicative region index only | region membership requires expert review |
| Microanatomy | MISSING | no separated microanatomy pack | histology, nephron, lobule, alveolus and microcirculation not integrated |

## Validation states

`IMPLEMENTED` means code and asset are present. `DATA_VERIFIED` means a source identifier/name mapping was checked. `MEDICAL_REVIEW_PENDING` means an anatomist has not signed off the geometry, taxonomy or educational content. The application remains a development build and must not be advertised as a validated medical reference.

## Sources used for expected system scope

The NCI/SEER Anatomy & Physiology curriculum provides explicit headings for skeletal, muscular, nervous (central/peripheral), endocrine, cardiovascular, lymphatic, respiratory, digestive, urinary and male/female reproductive systems: https://training.seer.cancer.gov/anatomy/. Its lymphatic component explicitly lists lymph, vessels, lymphatic ducts, nodes, tonsils, spleen and thymus: https://training.seer.cancer.gov/anatomy/lymphatic/components/. These educational headings are a scope cross-check, not a completeness claim.

## Data quality findings

The 110 former `Other` meshes plus four obvious sensory misclassifications now have explicit decisions in `data/curation/taxonomy-decisions.json`; `Other` mesh count is zero. This does not mean every concept is correctly classified: all automatic corrections remain pending expert review. Five exact-geometry duplicate candidates and 178 shared asset-set candidates are reported by `npm run audit:data`; they are not auto-merged because aggregates, source fragments and bilateral structures can legitimately share geometry.
