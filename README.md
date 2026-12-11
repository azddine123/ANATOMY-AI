# ANATOMY AI

Working-title anatomy application. Real BodyParts3D geometry; independent modular atlas, catalogue search, selection, isolation, transparency, clipping, history, quiz, collections and local progress. Desktop/tablet layout and mobile sheets, English/French/Arabic interface with explicit anatomical-label fallback. This is milestone M1, **not a release-ready complete medical atlas**.

## Start

Node 22+ recommended. `npm ci` then `npm run dev`. Build: `npm run build`. Tests: `npm test`; `python -m pip install -r backend/requirements.txt -r tools/requirements.txt` then `python -m pytest tests -q`.

The committed `public/` includes real processed content. Reimport only when changing content: `npm run import:anatomy`. This downloads the official 143 MB source ZIP and rebuilds GLB packs, fallback LOD, catalogue and editorial translations. Keep anatomical review separate from geometric validation.

Optional local gateway: set `ANATOMY_GATEWAY_TOKEN` outside source, then `python -m uvicorn backend.app:app --host 127.0.0.1 --port 8000`. It provides authenticated catalogue resolution/command validation; generation is explicitly unavailable. Never embed its service token in a mobile or web client. The deployed atlas is static and independent of this backend.

## Use

Drag to orbit; right-drag to pan; scroll/pinch to zoom in WebGL. Select any mesh or use search (`/`). Enter in search isolates/focuses the top result. Double-click focuses a mesh. Shift-click adds selection on desktop. Visibility icons toggle systems. Isolate/Hide/Opacity/Lock operate on selection. Undo/redo restores scene operations. Save View retains a camera and scene. Collections and progress are local to the device.

The Dissection button currently removes systems in a coarse sequence, not expert-authored regional tissue layers. Coupe implements surface clipping without capping. Downloads store selected GLB and CPU fallback content with SHA-256 verification; HTTPS is required. Service workers and browser storage are subject to OS eviction. Airplane-mode/device testing remains pending.

## Actual coverage

2,905 FMA-labelled concepts map to 2,234 physical meshes in 39 packs. Full source body is predominantly male. 58 concepts have an editorial French/Arabic label overlay; others display English. Most descriptive/clinical fields are null. No female atlas, complete organ microanatomy, generated AI explanations, AR or native Android/iOS binary is included. See `docs/PROJECT_STATE.md` and `TODO.md` before continuing.

WebGL is the normal renderer. If unavailable, actual simplified source geometry is rasterized with Canvas2D in an explicitly labelled compatibility mode. Cloud QA only supports this mode; no GPU/mobile 60 FPS claim has been verified.

## Project memory

Read `docs/PROJECT_STATE.md`, `TODO.md`, `CHANGELOG.md` first each session. Research: `docs/RESEARCH_REPORT.md`. Licenses: `docs/ASSET_LICENSES.md`. Architecture and pipeline details are in the other docs. Run `rg TODO_REAL_CONTENT` before a release candidate.

## Attribution

BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. Source and modifications are documented in `docs/ASSET_LICENSES.md` and Settings → Licenses & Attributions. No competitor proprietary assets were used.

Student distribution is not yet approved: the spinal/peripheral nervous corpus is incomplete and expert anatomy review is pending. See `docs/NERVOUS_SYSTEM_AUDIT.md`. `npm run check:medical-release` reports outstanding issues and currently exits nonzero intentionally; ordinary development builds remain executable.
