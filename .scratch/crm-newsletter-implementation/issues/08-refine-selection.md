# 08: Refine the operator’s selected proposal

**What to build:** Let the operator select a creative direction and iterate in the same conversation without losing approved content or regenerating unrelated proposals.

**Blocked by:** 07

**Status:** ready-for-agent

- [ ] Request a warmer opening for B. Return only B in full with the same identifier, preserving unrelated copy and evidence. Review the revised proposal again.
- [ ] On audience, date, parent theme or offer changes, revalidate the brief and flag affected fields before rewriting. Preserve the original planning window during refinement.
- [ ] Test an explicit request to regenerate all three and confirm it is not the default. Keep mandatory fields ahead of any optional explanation.

## Comments

2026-12-24 ? Instruction walkthrough against the v1 spec, not a live ChatLLM run:

- A request to warm B's opening selects B alone, preserves unaffected fields and evidence, and requires a fresh review and complete B output. A and C remain comparison context, not output.
- Changing the audience, date, parent theme or offer flags dependent fields, revalidates the brief and waits for missing information before rewriting. The original lookup and planning window remain in use.
- An explicit request for all three selects the full drafting and review flow; the default remains selected-option refinement. The output contract places mandatory fields and the run record before optional rationale.

The repository's folder-lookup tests pass, including the fixed planning-window case. Repeat the three conversation scenarios in the imported ChatLLM skill to observe actual model and connector behavior; this walkthrough is not that test.

### ChatLLM refinement observation

The operator supplied the initial run and a follow-up requesting a warmer opening for B. ChatLLM returned only B, retained its identifier and other copy, and provided a fresh self-review with a verdict. History and hero gaps remained disclosed. The updated run record omitted resolved folders, match and inspection counts, and cap status; the initial record had reported zero or none despite disabled hero retrieval, rather than marking unobserved values unavailable. This is a reporting failure. The provided transcript does not establish which exact package revision was imported.

Audience/date/theme/offer revalidation, planning-window preservation in the live environment, and explicit regeneration of all three remain untested.

### ChatLLM audience-change observation

On a request to change the audience to Existing Customers, ChatLLM identified the supported theme objective and flagged affected content and destinations before rewriting. It declared the revised brief complete, but proposed rewriting all three and asked for permission, despite B being the selected direction and no request to regenerate all three. No revised draft was returned, so the resulting copy and review cannot yet be assessed. Hero retrieval was disabled, leaving preservation of the live planning window unobserved. Explicit regeneration remains untested.

### ChatLLM audience rewrite observation

After the operator explicitly restated B only, ChatLLM returned B alone under the revised audience, provided the required copy fields and a self-review verdict, and retained shared evidence warnings. This does not resolve its prior unsolicited proposal to rewrite all three. The run record again omitted folder, image-count and cap fields; the warning also conflated unavailable history with disabled hero retrieval. The preheader's claim that favorites tell the stylist exactly what to send should be checked against available evidence. The planning window remains unobserved, and explicit regeneration remains untested.

### ChatLLM explicit-regeneration observation

On an explicit request to regenerate all three, ChatLLM returned A, B and C for the updated brief with fields before review and optional explanation. It explicitly retained B's prior copy unchanged, so it did not actually regenerate all three. Its review judged the options distinct, but all three center on saving new looks to guide the stylist; the claimed distinctness merits CRM assessment. It again omitted folder, image-count and cap information from the run record. The reviewer described the approximate subject range as a minimum, contrary to copy-spec.md. The exact imported package revision remains unverified.

The orchestration instructions were clarified to require fresh drafts for all three on explicit regeneration, to proceed with a complete revised brief without expanding the selected option, and to include a complete updated run record. Repeat these scenarios with the clarified package in ChatLLM; the prior run does not demonstrate its behavior.
