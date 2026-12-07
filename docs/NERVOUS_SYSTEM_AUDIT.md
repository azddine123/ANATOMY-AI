# Nervous-system coverage audit — 2026-09-13

## Finding
The screenshot was a valid report of incomplete anatomy, compounded by incorrect classification. 120 imported meshes were selected by the nervous-system filter; 26 additional CNS-associated meshes were incorrectly classified as Other. They are now in a dedicated nervous pack: 146 nervous meshes, 110 Other, 2,234 total meshes, 2,905 catalogue concepts, 40 packs. These counts are NOT completeness percentages or an expert approval.

## Changes actually made
- Reclassified 26 existing meshes (21 distinct selected source IDs) and corrected another 23 CNS-related grouping concepts. `nervous-corrections.json` records the mesh-level changes.
- Repacked static GLB buffers without altering position/index/color data, topology, scale or source hashes. Split software assets consistently. New GLB metadata reflects the nervous system. Download-by-system includes the dedicated pack.
- Added French/English/Arabic availability panel, development label, pending expert-review label, explicit known-missing search responses; removed median-nerve suggestion from local assistant.
- Source catalogue still keeps absent descriptions NULL. No invented anatomy, new mesh, sourced prose or claim of clinical review added.

## Missing and unvalidated content
Full spinal cord, spinal roots/nerves, brachial/lumbosacral plexuses and major limb nerves are not represented in the imported corpus. Cranial representation is partial, notably orbital branches; do not interpret it as all 12 cranial pairs or complete courses. Autonomic network coverage has not been validated. Existing brain geometry is also partial and requires expert review.

The PART-OF table contains FMA7647 `spinal cord`, but its element mapping is ONLY FJ1737. In our imported geometry FJ1737 is FMA78497 `central canal of spinal cord`, Y bounds 1.4586–1.49419 m (about 35.6 mm extent). Merely adding the PART-OF name would misrepresent that mesh as a full cord. This import was rejected. A name in a source hierarchy does not establish complete geometric coverage.

## Evidence and sources
- [Official BodyParts3D downloads](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html): both IS-A and PART-OF metadata. Original IS-A archive contains exactly 2,234 OBJ files, all already imported.
- [PART-OF element definitions](https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/partof_element_parts.txt), [names](https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/partof_parts_list_e.txt). Downloaded text audit snapshots and hashes: `data/source/partof-audit-provenance.json`. No PART-OF geometry has been imported.
- [NCI SEER CNS organization](https://training.seer.cancer.gov/anatomy/nervous/organization/cns.html): brain and cord, major brain subdivisions and supporting structures. Used as organizational reference; no claim NCI reviewed our geometry.
- [Official BodyParts3D license](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html), verified 2026-09-13: CC BY 4.0, unchanged attribution.
- [Z-Anatomy official repository](https://github.com/Z-Anatomy/Models-of-human-anatomy): potential additional source, but mixed third-party NC assets are disclosed. No wholesale import or assumption of per-mesh compatibility. Requires provenance isolation and anatomical inspection.

## Verification and release status
17 Node tests pass, including actual GLB parsing/normals, whole-pack integrity, system visibility and missing-content assertions. Browser verified corrected pons selection and isolation, missing median-nerve message, phone coverage layout. Browser uses software rendering: no new GPU benchmark is claimed.
`npm run check:medical-release` intentionally exits 1: incomplete coverage and no expert sign-off. Development builds remain testable privately. This command is a release-readiness check, not a certification or an access-control system.

## Next required work
1. Obtain a complete spinal/peripheral neural corpus with per-asset provenance and reviewed geometry. Do not draw approximate nerves merely to fill gaps.
2. Compare surface geometry and terminology against anatomical references and record reviewer identity, scope and revision.
3. Audit ALL other systems (including 110 Other meshes), multi-system membership, bilateral coverage, missing structures and naming.
4. Validate learning pools and descriptions against an explicit medical-student curriculum before student distribution.
