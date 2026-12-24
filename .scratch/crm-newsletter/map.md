# Plan the DailyLook newsletter drafting skill

Label: wayfinder:map

## Destination

An implementation-ready plan for a ChatLLM web skill that turns one confirmed brief into three competing, complete newsletter directions in chat. The operator chooses a direction and can refine its copy or creative in the same conversation.

## Notes

- Start with initial_plan.md and dailylook_crm_brand_voice_and_writing_principles_v18.md (v18). Consult writing-for-agents for reference structure and domain-modeling for CRM terms.
- Require an exact send date, recognized audience and approved theme before asset search or drafting. Help clarify incomplete briefs without silently substituting inputs.
- The three options need different creative angles, subject lines and bodies, not just different images. A missing historical reference warrants a warning, not a stop.
- Require a deterministic folder lookup in the workflow, not as a security boundary. No automatic image exclusions inside the selected folders for now. Estimate from the operator: about 100 images per month folder.
- Preserve per-user Drive permissions, chat-only output and human selection. Treat web execution, tool enforcement, reference loading, previews and reviewer isolation as unverified until tested.

## Decisions so far

- [Determine when an offer is safe to communicate](issues/01-offers.md): establish eligibility before using an offer and keep it consistent across all three directions.

- [Define the authorized folder window](issues/02-folders.md): freeze three calendar months at brief start in Los Angeles, match by name within the library and warn on skipped paths.

- [Set the proof required for strict Drive access](issues/03-access.md): launch with advisory access; warn and continue without heroes or creative substitutes when retrieval is unavailable.

- [Choose how to inspect and allocate heroes](issues/04-assets.md): review thumbnails in batches, prefer distinct heroes and skip unverified or unsuitable images with a warning.

- [Separate workflow, approved guidance and live evidence](issues/05-guidance.md): CRM-approved modules become authoritative after migration. Validate audiences and parent themes, but treat wording preferences as guidance, not exclusions.

- [Specify three competing directions and the refinement loop](issues/06-options.md): complete the required fields before optional rationale, then revise only the selected option by default.

- [Define review and release acceptance tests](issues/07-release.md): allow a distinct self-review phase, one automatic correction round and three verdicts. CRM owns the revisable launch suite.

## Not yet specified

Reference packaging fallback depends on the ChatLLM web import test. Revisit only if the imported skill cannot load the required guidance selectively.

## Out of scope

Building or publishing the skill during planning. V1 excludes calendar planning, defining low-impact days, CRM submission, Supabase tagging, sending and persistent run records.
