# Work queue

## P0 — next highest impact

- M2 remaining: individual adjudication of Other concepts; licensed external terminology mapping; reviewed reference synonyms/laterality; acquire actual missing neural geometry. The new reference list is non-exhaustive.
- M2 remaining: connect typed medical content to authenticated editorial review and future quiz/RAG; full mobile/tablet/light/RTL device QA. No new reviewed anatomical prose has been added.

- Validate WebGL on a real Android device and iPad; measure FPS, RAM, cold load, draw calls and thermal stability. Cloud QA cannot create a GPU context.
- Add bounded GPU memory/triangle budgets, chunked parse, cancellation/retry policy and measured LOD transitions. Current loading is async with two concurrent packs and explicit disposal, not a full device-adaptive budget scheduler.
- Review/correct automatic system classification, including the remaining Other concepts (see generated DATA_HEALTH.md). Replace indicative region name matching with vetted membership.
- Improve coarse CPU fallback tessellation/scheduling, eliminate painter transparency artifacts; this mode has lower performance than target.
- Split `src/app.js` UI controllers into modules without rewriting state/rendering logic.
- Full native touch validation: multi-selection gesture, pinch/pan limits, double-tap focus and back handling.

## P1 — content and learning

- TODO_REAL_CONTENT: acquire and audit female models, missing brain/ear/eye detail, deeper structures and microanatomy.
- TODO_REAL_CONTENT: reviewed French/Arabic/Latin terminology, source citations, descriptions, function and relationships; maintain null for absent data.
- Expert-authored region-specific tissue layers. Current Dissection is system peeling only.
- Expand quiz types beyond 3D identification; notes and custom study collections; guarantee unique structures across ambiguous source labels.
- Download pause/resume, removal UI, storage quota indicator, signed manifest update, migration and offline airplane-mode device QA.
- Accessibility audit with VoiceOver/TalkBack, dedicated Arabic font, font scaling, larger tablet controls and reduced-motion camera behavior.

## P2 — actual generative tutor

- License-audited RAG corpus, retrieval evaluation, citations, education/clinical distinction and abstention.
- Provider gateway with real user auth, per-user quotas, secret management and consent; current bearer gateway is local/service testing only.
- Anatomical intent resolution, semantic search/embeddings, multi-step validated scene commands.
- PostgreSQL schema/migrations and user-owned cloud synchronization when accounts are introduced.

## P3

- Regional dissection brush, capped clipping, cross-sectional tissue models, CT/MRI integration.
- Pins, arrows, labels and persisted annotations; comparison scenes; AR; teacher collaboration.
- Evaluate Unity 6 C#/URP/Addressables against the existing scene/packs on the same test devices. No native port is currently built.

## Before any release

Search TODO_REAL_CONTENT; verify asset license snapshots, metadata and geometry checksums; inspect all relevant screens; run all tests; profile device matrix; conduct anatomical review; keep a rollback commit.

- [x] Fix missing GLB normals causing black WebGL silhouettes; regression-check every real mesh.
- [ ] Confirm corrected lit rendering and normal-generation load cost on Android/iOS GPU hardware.

## Medical-student suitability — highest priority
- [x] Correct 26 misclassified CNS meshes and 44 selected CNS catalogue concepts; dedicated download pack.
- [x] Expose missing nervous anatomy and distinguish model counts from completeness.
- [x] Add release-readiness command rejecting incomplete/unreviewed content.
- [ ] TODO_REAL_CONTENT: acquire licensed complete spinal cord, spinal roots, brachial/lumbosacral plexuses and limb nerves; preserve per-model provenance and source-to-mesh evidence.
- [ ] Expert anatomical review of geometry, names, relationships and all system membership before student distribution.
