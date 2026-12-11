# Changelog

## 2026-09-14 — M2 coverage checkpoint

- Recovered the saved Site after automatic workspace cleanup removed temporary and uncommitted work. Reimplemented a bounded M2 checkpoint; earlier uncommitted ontology extraction is not part of this release.
- Added a reproducible 85-item initial reference checklist across six domains, including individual cranial nerves I–XII. Exact names, related candidates, geometry availability, draft translations and review status remain separate. No new nerve models or expert validation.
- Generated a per-concept review queue for all 106 remaining Other concepts without forcing system assignments. This is an inventory, not completed individual anatomical adjudication.
- Added a FR/EN/AR coverage dashboard; anatomical reference names remain English with explicit fallback wording. Phone row layout and inherited undersized text corrected after screenshot inspection.
- Added sourced/signed medical-fact filtering helpers for future quiz/RAG integration. Existing identification quizzes are unchanged; no generative medical service is active.
- Strengthened medical release rejection for stale audit hashes and incomplete review. Current counts generated in PROJECT_STATE.md; dated older counts below are historical.
- Validation: 21 Node tests pass; production build succeeds; zero catalogue integrity errors, orphan meshes or invalid parent relationships. Device GPU and medical validation remain outstanding.

## 0.1.0 — 2026-09-13

- Initialized the actual ANATOMY AI application and local Git history.
- Investigated engines, competitor interactions and current source licenses. Excluded mixed NC content and restricted text sources.
- Imported official BodyParts3D: 2,234 meshes, 2,905 concepts, 39 glTF packs with provenance and SHA-256.
- Added engine-neutral scene state, multilingual lexical/fuzzy search, ID resolution, two-request pack streaming and disposal.
- Added orbit/pan/zoom, picking, focus, isolate/hide, opacity, locking, X-ray, undo/redo and surface clipping.
- Built responsive dark/light UI, French/English/Arabic interface and RTL, system browser, detail panels and explicit missing-content state.
- Added local bookmarks, named scene/camera views, identification quizzes, progress and spaced-review scheduling.
- Added hash-verified modular downloads and production service worker with content-version cache.
- Added honest local catalogue assistant and allowlisted commands; optional FastAPI gateway with authentication, validation and rate limits. No fake generative AI responses.
- Recovered gracefully from disabled WebGL using a CPU renderer of true low-detail geometry.
- Corrected mobile model/tool overlap after screenshots; expanded touch targets; reduced JS bundle through named icon imports and served fonts locally.
- Added automated tests, browser QA evidence and project continuation documents.

## 2026-09-13 — WebGL black silhouette hotfix
- Root cause: GLB packs omit NORMAL; GLTFLoader selects flat shading, but our replacement standard material discarded this setting and used missing normals.
- Generate vertex normals before constructing lit materials. Use derivative flat shading for degenerate/cancelling vertex normals. Keep valid supplied normals.
- Added real-asset regression test covering all 2,234 meshes across all 39 packs; all 14 Node tests pass.
- GPU visual confirmation still requires a WebGL-capable device; the cloud QA browser only exposes the software fallback.

## 2026-09-13 — Nervous-system coverage and classification
- Fixed 26 CNS-associated meshes incorrectly hidden in Other; corrected 44 CNS-related catalogue concepts; repacked dedicated nervous download. 146 neural meshes now visible by system, 2,234 total unchanged.
- Added incomplete-anatomy coverage screen in FR/EN/AR, pending-review information, explicit missing-model search/assistant responses and accurate model count.
- Rejected misleading spinal-cord aggregate mapping; no fictitious anatomy added.
- Added 3 regression tests (17 Node tests total), validated real pack integrity and corrected-system visibility. Browser checked pons isolation, missing search and phone layout.
- Added medical-reference release-readiness check; it fails as expected until coverage and expert review are satisfied. Private development builds remain available.

## 2026-09-13 — Data health and first licensed female reference organ

- Audited all former `Other` meshes and four obvious sensory misclassifications with reproducible decision records; repacked losslessly into the intended systems. No meshes remain in `Other`, but all decisions remain pending expert review.
- Added deterministic catalogue/GLB/CPU-pack checksum, membership, stable-ID, duplicate-candidate and metadata-health report (`npm run audit:data`). No blocking integrity errors.
- Imported the official HuBMAP Human Reference Atlas left ovary (CC BY 4.0, DOI 10.48539/HBM499.JLMB.357) as a 214-vertex/424-triangle isolated reference organ. Provenance and transformation details are recorded; it is not registered to the male BodyParts3D frame.
- Added scene-space guard preventing accidental overlay of unregistered reference organs with the body model, and explicit incomplete-content wording in the structure and license panels.
