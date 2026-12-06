# Anatomy data health

Generated from `atlas-b637e07623da` by `npm run audit:data`. Counts describe catalogue fields, never medical coverage.

Concepts: **2906** · meshes: **2235** · packs: **52** · Other meshes: **0** · Other concepts: **106**.

| Missing field | Concepts |
|---|---:|
| englishName | 0 |
| frenchName | 2848 |
| arabicName | 2848 |
| latinName | 2882 |
| description | 2906 |
| function | 2906 |
| innervation | 2906 |
| vascularization | 2906 |
| clinicalNotes | 2906 |
| source | 0 |
| system | 0 |
| region | 2784 |
| type | 2771 |
| parentStructure | 2 |
| modelAssetIds | 0 |

## Integrity
Blocking file/ID/hash/membership errors: **0**. Semantic/relation warnings: **0**. See `data-health.json` for every item.

## Duplicate candidates
- normalizedNames: 0 groups
- sharedAssetSets: 178 groups
- identicalGeometry: 5 groups

Shared geometry sets often reflect IS-A ancestors or aggregate concepts; identical names may denote source fragments. Do not merge these automatically. Left/right counterparts are not duplicates. This audit detects exact indexed-geometry equality, not arbitrary remeshing or English/Latin semantic equivalence.

Missing parents can be valid roots or absent imported ancestors; they are reported for review, not silently invented. All French/Arabic/Latin entries remain draft unless evidence exists. No numerical medical-readiness score is published.

## Meshes by system
| System | Meshes | Concepts |
|---|---:|---:|
| cardiovascular | 1056 | 1117 |
| digestive | 113 | 87 |
| endocrine | 4 | 5 |
| integumentary | 3 | 6 |
| lymphatic | 3 | 4 |
| muscular | 443 | 720 |
| nervous | 146 | 235 |
| other | 0 | 106 |
| reproductive | 13 | 18 |
| respiratory | 105 | 43 |
| sensory | 34 | 57 |
| skeletal | 309 | 500 |
| urinary | 6 | 8 |
