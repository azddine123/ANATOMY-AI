# Architecture decisions

## ADR-001: Executable Web atlas first; native engine decision remains open

Accepted for milestone M1. Unity/Blender/mobile SDKs are not available in this environment. Build with Three.js + JavaScript modules + Vite and an optional standalone FastAPI gateway. This provides real running 3D, browser QA and private distribution. It does not prove native mobile performance or replace the requested Android/iOS delivery. Revisit using measured Unity 6 URP/Addressables builds on Android/iPad; no Unity build is claimed.

## ADR-002: Engine-neutral content and commands

Stable FMA concept IDs, element IDs, bounds, source hashes, pack manifests and allowlisted scene commands. A concept may map to many meshes and a mesh may represent part of several concepts. UI primary mesh selection chooses the most specific mapped concept; source relationships are IS-A, not PART-OF or spatial adjacency.

## ADR-003: Direct official archive only

Acquire BodyParts3D from its current archive, CC BY 4.0. Do not ingest mixed Z-Anatomy content or NC-SA educational prose without component audit.

## ADR-004: GPU residency differs from offline cache

At most two concurrent GLB requests. Release unused pack meshes/materials/GPU buffers when no longer wanted. Offline packs stay in CacheStorage independently. Default scene only enables skeletal and muscular systems. No claim of automatic device-level memory budgeting yet; see TODO.

## ADR-005: Honest assistant boundary

Local search resolves names and produces validated commands. Generative LLM and clinical RAG are not connected. Backend generation returns 503. Do not display canned text as an AI response. API secrets never go into the browser.

## ADR-006: Software rendering as an explicit compatibility mode

Cloud QA browser reports GL_RENDERER=Disabled. Use Canvas2D rasterization of true simplified source geometry to avoid a blank or crashing app. Supports orbit, pan, zoom, pick, isolation, opacity and plane culling. Not a substitute for WebGL performance validation. Low-detail painter rendering has transparency and intersection artifacts and is unsuitable for subtle anatomy.
