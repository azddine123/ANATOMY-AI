# Anatomy data

Source: BodyParts3D 4.0, official IS-A distribution. Observed: 2,905 concepts, 2,234 element meshes, 39 GLB packs. This is not complete human anatomy. Coverage is predominantly a male source body. No female atlas, microcirculation, detailed CT/MRI or cellular anatomy was imported.

IDs: concept FMA IDs are preserved exactly. Representation BP IDs appear in source tables. Physical mesh FJ IDs are preserved in node names and metadata. Catalogue entries can map to multiple FJ IDs; do not equate concepts with independent objects. Mesh `structureId` is a primary label chosen by smallest element set and deepest source ancestry.

Relationships: imported edges are IS-A (taxonomy). They do not establish anatomical adjacency, containment, innervation or vascularization. Unknown metadata remains null. Region matching is a visible, explicitly indicative name index. System classification is rule-derived and needs review; 136 meshes remain in Other, including some named structures that should be reassigned (sternal segments, trapezius subdivisions, thalamic structures, biliary branches). Do not treat these assignments as clinical ground truth.

Translations: 58 concepts have an explicit editorial French/Arabic layer with some Latin labels. Laterality is preserved. Missing translations fall back visibly to English. These translations require anatomical/language review. Most clinical and descriptive content is deliberately unavailable.

Pipeline: `npm run import:anatomy`. Python packages in `tools/requirements.txt`; original ZIP is retained locally but excluded from Git. Source provenance hashes are committed. Processing preserves global relative alignment, converts millimetres to metres and Z-up to Y-up; outputs source/geometry metadata, packs and fallback LOD. Simplification does not create anatomical detail.

TODO_REAL_CONTENT: expert-reviewed system and region assignments, descriptions, function, origin/insertion, innervation/vascularization, complete multilingual labels, source corpus, female content and finer structures. This tag identifies actual content gaps, not fabricated placeholders.

### Coverage correction
Read NERVOUS_SYSTEM_AUDIT.md before further imports. Current neural filter includes 146 meshes following correction of 26 Other meshes. Total concepts (2,905) include abstract categories and aggregates, not 2,905 independent geometries. `tools/correct_nervous_catalog.py` runs after enrichment in the import command. Medical-release review is explicitly incomplete.
