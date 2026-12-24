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
