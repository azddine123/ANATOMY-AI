# Medical content policy

Facts use `{value,status,sources:[{title,url,license}],reviewedBy,lastVerified}`. Missing facts remain null. Draft, unsourced and unsigned facts fail `studentFact`; `reviewedFacts` is the integration boundary for future medical quizzes and RAG. These helpers do not yet power the existing identification quiz or an active generative service. No medical review is implied by software validation.

The reference checklist is an initial editorial list, not an exhaustive human ontology. Local `REF:` identifiers must never be advertised as FMA or UBERON identifiers. Exact name matching is intentionally conservative; candidate related names need individual review. Each cranial nerve I–XII is represented as a separate reference item. No name match proves full course, laterality or geometric accuracy.

Organization reference checked 2026-09-14: [NCI SEER peripheral nervous system](https://training.seer.cancer.gov/anatomy/nervous/organization/pns.html). This supports the central/peripheral audit framework, not validation of individual meshes or the whole checklist. Other system references and terminology crosswalks remain TODO_REAL_CONTENT.

Next gates: source-by-source licensed prose acquisition; typed muscle/nerve/vessel/organ fields; authenticated reviewer workflow; source verification; editorial translation review; retrieval evaluation. No reviewed medical descriptions have been added in this milestone.
