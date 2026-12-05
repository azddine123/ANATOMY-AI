# AI architecture

Current: a local catalogue assistant, not a generative tutor. It searches anatomical terms, returns stable IDs, validates an action list, isolates and focuses the selected structure. The UI explicitly states that generation is not connected. FastAPI provides authenticated `/v1/resolve`, `/v1/scene/validate`, `/health`; `/v1/tutor` returns 503.

Contract: `{actions:[{type:'isolate',ids:['FMA7205']}]}`. Allowed mutations: select, isolate, hide, show, opacity. Unknown IDs/actions, oversized lists and invalid opacity are rejected. Camera focus is resolved by client geometry bounds, never arbitrary executable model output.

Future pipeline: authenticated request → educational intent → licensed retrieval corpus with passage IDs/version → provider structured output → source and ID validation → allowed command transaction → camera/scene → sourced explanation. Reject unsupported commands and avoid diagnostic conclusions. Citations should identify passages used; established anatomy, teaching analogy and clinical context must be distinguished.

No provider key or vector store exists. No anatomy answer is synthesized. Do not silently add clinical text from restricted sources. Planned database: PostgreSQL/pgvector for reviewed passages and user-owned progress, separate from content storage. Planned authentication: server-validated OIDC token, per-user authorization and quotas. The included bearer gateway is suitable for local/service integration tests, not a mobile user-account system. TLS terminates at a production gateway; never ship ANATOMY_GATEWAY_TOKEN to clients.

Release requirements: vetted corpus license, medical reviewer, citations coverage, adversarial prompt tests, abstention tests, latency/cost measurement, data-retention policy and consent. AR/collaboration are outside this milestone.
