# DailyLook CRM newsletter drafting skill — v1 implementation specification

**Status: planned, not implemented or tested.** This specification supersedes [the initial plan](../../initial_plan.md) for implementation. The [decision map](map.md) records the rationale. Keep [CRM guide v18](../../dailylook_crm_brand_voice_and_writing_principles_v18.md) as the editorial migration source, not a second set of runtime instructions.

## 1. Product boundary

A CRM operator invokes one organization-wide Global Skill in ChatLLM web. From one confirmed brief, it returns three competing, independently usable newsletters for a low-impact send. The operator chooses a direction and refines it in the same chat. No local checkout or developer tools are required for operators.

V1 does not decide which days are low-impact, maintain blackout dates, plan calendars, create artwork, tag or update the CRM planner, send newsletters or save drafts or run records outside chat. Use each operator's own Google Drive permissions, never shared credentials.

## 2. Guidance and ownership

Keep the versioned source in Git. Migrate v18 by task rather than by chapter. Preserve substantive editorial guidance, distinguish examples from requirements and give each rule one authoritative home. After CRM approval, maintain the modules below rather than synchronizing a second copy in v18. Test selective loading in the imported web skill.

| Planned file | When to read it | Authoritative content |
| --- | --- | --- |
| `SKILL.md` | Every invocation | Input checks, workflow, reference selection, tool calls, fallbacks, output order and refinement |
| `brand-voice.md` | Every draft and review | Brand positioning, voice and universal writing principles |
| `audiences.md` | Validation, drafting and review | Approved audiences, inherited subsegment rules and messaging |
| `themes.md` | Validation, drafting and review | Approved parent themes, objectives, topics and visual preferences |
| `copy-spec.md` | Drafting and review | US English, format-specific fields, lengths, casing, body structure and personalization |
| `cta-library.md` | Drafting and review | CTA inspiration and standard destinations |
| `offers.md` | Evaluating or communicating an offer | Eligibility, matching CTA, URL parameters and exact required terms together |
| `image-selection.md` | Hero search and assessment | Library conventions, thumbnail assessment and ranking |
| `reviewer.md` | Review | Applicable checklist, corrections and verdicts; reference rather than duplicate editorial rules |

The technical owner maintains orchestration, tooling, access instructions, output and releases. CRM owns editorial guidance and launch evaluations. Both approve review criteria. Before release, CRM approves the extracted catalogues, format limits, destinations and offer terms. Keep live assets, campaign history and recent usage outside agent memory.

**Writing freedom:** “favor” and “prefer” are not bans. Write natural phrases first. The CTA library is not a whitelist; “Share my plans” needs no exception to a preference for “your”. Do not create a phrase exclusion list or require corrections solely for departing from a preference. Facts, eligibility, required terms and applicable format limits remain binding.

## 3. Confirm the brief

Collect only missing or ambiguous inputs. Resolve them before asset search or drafting.

- **Send date:** exact calendar date, normalized to `YYYY-MM-DD`. Use for seasonal fit, not folder selection.
- **Audience:** Prospects, Existing Customers or Cancelled Customers, optionally narrowed to an approved subsegment. Inherit parent guidance and apply specific eligibility rules.
- **Parent theme:** require a match in the approved catalogue. Free-form creative context may refine the theme but cannot replace it. Suggest plausible matches for unknown inputs and wait for confirmation rather than guessing.
- **Offer:** optional. Use a supplied or standard offer only when the brief establishes eligibility. Ask about missing eligibility before communicating an offer. Existing customers get no offer by default. Keep any confirmed offer consistent across all directions.

For a generic cancelled audience, ask whether the entire segment qualifies. At exactly 30 days the regular waiver's minimum is met, but the special credit requires **over** 30 days and explicit assignment. Never mix gift and credit links or terms. Do not invent prices, discounts, promo codes, deadlines, product features, availability or performance claims.

## 4. Gather evidence and select heroes

Consult the [CRM historical campaigns spreadsheet](https://docs.google.com/spreadsheets/d/1dPAhF-uagrkJ4sfb234qYmwQGas3mOFg/edit?gid=1623181884#gid=1623181884) through the operator's own Drive connector for both drafting and review. Inspect relevant tabs and honor owner exclusions; the linked tab does not restrict the search. Use strong and weak examples only where labeled, directionally, not as proof of causation or copy to reproduce. Record coverage, uncertain dates and whether sends are confirmed; only supported dates of confirmed sends or explicit recent-use records establish recency. Do not infer performance or unsupported recent usage. Current approved rules take precedence. If history is unavailable, warn once, disclose any checks that could not be made and continue.

1. Freeze the planning month at brief start in `America/Los_Angeles`, including during later refinements. Require the deterministic lookup before searching the image library. Return that month and the two preceding calendar months, crossing years as needed. A December start for a January send uses October–December; a January start uses the previous November and December plus January.
2. Match by name within the approved library under each relevant year → `MARKETING ASSETS` → `Flats` / `Flat Lays` or `Model` / `New Looks` → month folder. Recognize numbered and abbreviated month names. Do not require a folder ID allowlist. Skip missing or ambiguous paths, identify the gap to the operator and continue with the other resolved paths. Never broaden the window.
3. For launch, use **advisory access**: instruct the agent to search only the returned paths through the user's connector. This does not restrict Drive credentials. Prefer an exclusive gateway only if demonstrably available without delaying launch. See [platform findings](drive-research.md).
4. List candidates and review all available thumbnails in batches. Filenames may order inspection but must not exclude files. No automatic regex, recency cutoff or initial cap. Flag `LOWRES` as unretouched rather than silently filtering it. Favor suitable Flats, seasonal and message fit, audience relevance and suitable crop. Consider Models when stronger for the direction. Check prior use only when evidence exists.
5. Prefer distinct heroes; reuse one if it is stronger for multiple directions. Recommend only visually inspected assets with verified Drive links. Never infer image contents from filenames or fabricate a URL.

**Fallback:** if lookup fails, stop the image search rather than guessing. If retrieval fails, no paths remain, previews are unavailable or nothing suitable is found, warn clearly and omit the hero and image-specific checks for affected options. Do not add sketches, visual concepts or placeholders. Continue all remaining copy, review, reporting and refinement. An unavailable inline chat preview alone does not invalidate an image already visually verified.

## 5. Draft, review and present

Develop three genuinely distinct messages for the same brief and objective. Vary the subject, body and creative approach, not just the image or phrasing. Apply the relevant format and offer rules to each complete proposal.

Prefer isolated review. Supply the confirmed brief, applicable guidance, available examples, image evidence and draft, not the drafter's reasoning. If isolation is unavailable, run a separate review phase in the same conversation and identify it as self-review. The reviewer cites mandatory rules for required corrections and does not rewrite copy. Allow one automatic correction round by the drafter, then issue a final verdict per option. Further edits are operator-directed.

| Verdict | Criterion |
| --- | --- |
| Approved | Applicable mandatory checks passed with no outstanding warnings. |
| Approved with warnings | Copy is usable despite a non-blocking limitation. Name any checks not performed. |
| Blocked | A mandatory violation remains, such as an unsupported claim, invalid offer or missing required terms. |

### Chat output contract

State the shared brief once: send date, audience, theme, optional context, objective and applicable offer. Use neutral identifiers **A**, **B**, **C** without an introductory pitch or angle label. For each usable option, return the following fields in order:

1. Subject line
2. Preheader
3. In-email headline, separate from the subject line
4. Body
5. CTA text
6. Destination URL
7. Required terms, repeated in full whenever applicable
8. Verified hero evidence outside the copy: exact filename, direct Drive link, file ID and inline preview if supported; omit this field when unavailable
9. Review verdict and any corrections applied, outside the copy

Separate blocked options by identifier and reason from usable copy. State shared warnings once. End the required output with a single chat-only run record: brief reference, resolved folders, match and inspection counts, files opened, whether a cap applied and guidance version. Distinguish unavailable data from zero results. Only then may a short optional rationale explain the benefit or creative choice behind each proposal.

### Refinement

Keep the selected identifier and return only that option in full by default. Apply the requested change, preserve unrelated content and recheck the revised result. If audience, date, parent theme or offer changes, revalidate the brief and flag affected fields before rewriting. Regenerate all three only on request.

## 6. Implementation and release

1. Extract the modular guidance, resolve editorial gaps with CRM and approve the catalogues and terms. Keep the original sources unchanged.
2. Build the workflow and reviewer instructions, then implement the deterministic folder lookup. Confirm how the web skill invokes it; do not assume bundled scripts execute.
3. Import a test package in ChatLLM web. Verify that the correct audience, format, offer and review guidance is actually applied. If selective loading fails, revisit packaging before release. Exercise the review fallback, correction limit and all three verdicts.
4. Before enabling hero retrieval, test lookup invocation, permitted paths, missing and ambiguous folders, per-user connector access and visual inspection. If unavailable, test the copy-only fallback. Trial a representative folder of roughly 100 images before considering a cap. Record elapsed time, available cost data, thumbnails inspected versus files listed and candidates missed compared with human review.
5. CRM runs the revisable evaluation suite below. Keep technical limitations separate from copy-quality findings. After approval, an organization admin imports and publishes the approved Git version as a Global Skill and confirms CRM access.

### CRM launch evaluations

These are proposed acceptance checks, not test results. CRM may revise them as the launch evolves.

| Scenario | Expected behavior |
| --- | --- |
| Valid prospect brief | Three distinct, complete proposals in the required order, each with a verdict. |
| Existing customer without an offer | No unsolicited offer or offer terms. |
| Cancelled customer with uncertain eligibility | Clarify before communicating the offer. |
| Unknown audience | Clarify before asset search or drafting. |
| Unknown theme | Clarify before asset search or drafting. |
| Missing history | Warn and continue drafting. |
| Image retrieval unavailable | Warn, omit heroes without substitutes and complete all other tasks. |
| January brief start in Los Angeles | Resolve January and the prior year's November and December regardless of send date. |
| Refine option B | Return only revised B, preserve unrelated content and review it again. |
