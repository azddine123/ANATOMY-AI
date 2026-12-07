# Performance evidence

Measured source import: 2,234 meshes, 2,905 concepts, 39 packs; 4,332,034 triangles; GLB corpus 95,701,208 bytes. Python import completed in 42.1 seconds in this environment. CPU fallback content: 11,286,145 bytes. The initial scene requests only skeletal/muscular packs, 710 meshes, not the complete corpus. Two concurrent pack requests; immediate disposal when packs are no longer needed.

| Environment / profile | FPS | Geometry buffers | Triangles | Draw calls | Loaded / visible |
|---|---|---|---|---|---|
| Cloud Chrome, WebGL | Unavailable: GL_RENDERER=Disabled | N/A | N/A | N/A | No context |
| Cloud Chrome, CPU compatibility, desktop | Not a valid GPU/FPS benchmark | ~8.8 MB numeric geometry estimate (not total RAM) | 224,544 fallback faces | N/A Canvas2D | 710 / 710 |
| Same, isolated left kidney | Not benchmarked | Pack-dependent | Low-detail kidney | N/A Canvas2D | Urinary pack / 1 |
| Mobile 390×844 iframe, CPU | Responsive layout verified; not a phone benchmark | Not measured as device RAM | Source fallback | N/A | 710 / 710 |
| Android mid-range / LOW | Pending | Pending | Pending | Pending | Pending |
| Android modern / HIGH | Pending | Pending | Pending | Pending | Pending |
| iPad / HIGH | Pending | Pending | Pending | Pending | Pending |

JS bundle reduced from ~1,239 KB to ~672 KB uncompressed by selecting Lucide exports (~177 KB gzip). Later builds may vary slightly. Fonts are local; production has no external font requests. Rendering is demand-driven at rest. WebGL quality profiles cap pixel ratio to 0.8 / 1 / 1.5 / 2; other quality dimensions and true LOD switching remain future work.

CPU rasterizer is a compatibility path, not the target performance path. Cloud capture occasionally timed out during reload/loading. It has painter-order/opacity limitations. The UI labels this mode. True GPU mobile 60 FPS and ≥30 FPS low-device targets are not established by these tests.

Test protocol for next milestone: cold launch with cleared cache; select all packs individually; rotate continuously 30 seconds; record median/p95 frame time, worst pause, JS heap/total app memory, GPU buffers, triangles and draw calls. Repeat after isolate/unload/reset and in airplane mode. Use thermal steady state on real devices and record exact model/OS/browser or Unity version. Do not substitute screenshot success for performance evidence.
