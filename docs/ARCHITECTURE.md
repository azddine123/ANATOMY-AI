# Architecture

`src/core/state.js`: immutable scene reducer, bounded undo/redo, visibility resolution.
`src/core/search.js`: normalized multilingual lexical/fuzzy index, AI command allowlist.
`src/core/persistence.js`: local versioned persistence, review intervals, quiz options.
`src/core/i18n.js`: English/French/Arabic UI, explicit fallback for missing translated labels.
`src/render/atlas.js`: WebGL/Three.js renderer, camera, raycasting, pack streaming, release, measured render counters.
`src/render/software.js`: CPU compatibility renderer using derived geometry.
`src/app.js`: UI orchestration, system browser, detail panel, local assistant, learning, downloads, settings. Next refactor: split modal controllers without changing core contracts.
`src/ui/styles.css`: shared tokens and responsive layout; desktop three-column atlas and mobile sheets.
`tools/`: repeatable acquisition, OBJ processing, LOD generation, enrichment, service-worker build.
`backend/app.py`: optional authenticated rate-limited catalogue resolver/command validation. Not deployed with static atlas.

State: systems, hidden concept IDs, selection, isolate set, opacity, locks, X-ray, clipping and explosion value. Camera snapshots are stored with named views. The currently exposed UI has no explosion control. Separate persistence namespaces hold preferences, bookmarks, views, and quiz progression. There is no cloud account or analytics.

Content: concept metadata is downloaded first; geometry is loaded asynchronously by packs. Pack URLs are relative and same-origin. Failed loads display errors and can be retried through visibility toggles. Content versions derive from catalogue and pack checksums. Shell caching is generated from exact build assets; content cache names include the content version. Cross-origin requests are not intercepted.

Native evolution: map command contracts into C# interfaces, catalogue into ScriptableObject/imported data or SQLite, meshes into Addressables bundles. Region-aware layers, texture LODs, memory budgets, authenticated updates and AR are future modules. There is no untested C# scaffold masquerading as a runnable Unity app.
