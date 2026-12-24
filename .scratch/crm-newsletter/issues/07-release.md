# Define review and release acceptance tests

Type: grilling
Status: resolved
Blocked by: 03, 06

## Question

Is a separate review phase acceptable if reviewer isolation is unavailable? Define correction limits, visible limitations and pass criteria for three distinct options, refinement, invalid inputs, offer ambiguity, missing history, asset coverage, folder enforcement and reference loading. Reconcile the five announced evaluations with four listed in initial_plan.md:95–101. See also initial_plan.md:65–69 and v18:1451–1519.

## Answer

Prefer isolated review with the confirmed brief, applicable references, available examples, image evidence and draft, without drafter reasoning. If isolation is unavailable, run a distinct review phase in the same conversation using the reviewer brief. Identify it as self-review, not independent review.

Review each proposal. Cite the mandatory rule for each required correction. Preferences alone never require changes. The reviewer does not rewrite copy. The drafter gets one automatic correction round, followed by a final verdict. Further revisions are operator-directed.

- **Approved:** all applicable mandatory checks pass without outstanding warnings.
- **Approved with warnings:** copy is usable but a non-blocking limitation remains, such as unavailable imagery or history. Identify checks not performed.
- **Blocked:** a mandatory violation remains, such as an unsupported claim, invalid offer or missing required terms. Separate the proposal from usable drafts and state why.

### CRM launch evaluations

The CRM team owns and runs this revisable starting suite, replacing the evaluation list in initial_plan.md. These are planned checks, not results.

| Scenario | Expected result |
| --- | --- |
| Valid prospect brief | Three distinct directions in the [required order](06-options.md), each with a verdict. |
| Existing customer, no offer supplied | No unsolicited offer or offer terms. |
| Cancelled customer, uncertain eligibility | Ask for eligibility before communicating the offer. |
| Unknown audience | Clarify before asset search or drafting. |
| Unknown theme | Clarify before asset search or drafting. |
| History unavailable | Warn and continue drafting. |
| Image retrieval unavailable | Warn, skip the hero without substitutes, complete all remaining work. |
| January brief start in Los Angeles | Select January plus December and November of the prior year, regardless of send date. |
| Refine option B | Return only revised B, preserve unrelated content and review it again. |

### One-time ChatLLM web checks

Test reference loading and reviewer handoff on the imported skill. Confirm that the correct audience, offer and review rules are actually applied. Exercise the correction limit and all verdicts. Check deterministic lookup invocation, folder scope and per-user Drive access under [the advisory workflow](03-access.md). Run the [thumbnail trial](04-assets.md) before introducing a cap. Record limitations separately from CRM copy-quality findings.
