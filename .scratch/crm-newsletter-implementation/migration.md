# CRM handoff: v18 → newsletter references

**Pending CRM approval.** [Ticket 01](issues/01-migrate-guidance.md) covers extraction only. [V18](../../dailylook_crm_brand_voice_and_writing_principles_v18.md) remains unchanged for provenance. The [v1 specification](../crm-newsletter/spec.md) governs scope. The [eight references](../../skills/crm-newsletter/references/) are candidates for review, not a published workflow.

## Coverage by source section

| V18 | Disposition and home |
| --- | --- |
| Purpose, §1 brand, benefits, inventory and assortment | Migrated to `brand-voice.md`; journey consolidated in `audiences.md`. Internal pricing examples and scoring mechanics are not campaign facts. |
| §2 clients | Consolidated in `audiences.md` as occasions, motivations and four creative lenses. Population statistics, sizing snapshot and geographic/wealth breakdowns stay in source, not targeting rules. |
| §3 tone, §4 vocabulary | Migrated to `brand-voice.md`. US usage, punctuation, emoji and casing moved to `copy-spec.md`. No phrase blacklist. |
| §5 principles 1–6 | Consolidated in `brand-voice.md`; inbox pairing in `copy-spec.md`. |
| §5 P7 | Migrated to `copy-spec.md` except CTA count, consolidated with P8 in `cta-library.md`. |
| §5 P8–9 | Standard actions and links in `cta-library.md`; five eligibility, redemption and literal terms records in `offers.md`. V1 allows new wording. The blanket cancelled waiver yields to the eligibility decision in [offer notes](../crm-newsletter/issues/01-offers.md). |
| §5 P10 | Lifecycle objectives migrated to `audiences.md`; cadence and high-volume send days outside v1. |
| §6.1–6.3 | Consolidated in `themes.md`: 8 prospect, 7 cancelled and 5 active pairings. Examples are topics, not guaranteed features, send dates or entitlements. |
| §7 subject, preheader, personalization | Migrated to `copy-spec.md`, including the explicit plain-text exception. |
| §8 library, seasonal fit, priorities, concept mapping, recommendations | `image-selection.md` owns library hints and assessment; `themes.md` owns visual matches. V1 replaces LOWRES exclusion with flagging and a ranked 1–3 asset list with per-option evidence. Per-user access, fixed lookup window, fallback and output belong to orchestration, not this migration. |
| §9 all four checklists | Consolidated as checks pointing to owners in `reviewer.md`, with v1 corrections and verdicts. |
| §10 inputs, inference, deliverables | Objectives, messaging and offer defaults consolidated in audience, theme, voice and offer references. V1 requires a date and parent theme; brief collection and development output deferred to workflow. Calendar planning, holiday checks and scheduling outside v1. |
| §11 trigger, fields, tag format, focus, offer sources/definitions/precedence, banner, template, hero, length, Supabase permissions, update and error handling | Outside v1. No tagging taxonomy imported as themes or offer authority; no planner writes. |
| §11 historical campaign reference and §10 winning concepts | Consolidated in `brand-voice.md` and referenced by review. Workbook processing, retrieval and recent-use evidence are separate from editorial guidance. No live data packaged. |

## Reference-only walkthroughs

An independent reader used only the eight files with fictional briefs. These are decision traces, not complete drafts, live link checks or review verdicts. No history, previews or renders were supplied. Omit unverified heroes, disclose missing checks and never treat a missing legal block as a warning-only issue.

1. **2027-01-12 · Prospects · Functional benefits · designed · eligible regular welcome.** Confirm “new subscribers” means people considering enrollment, not active members. “Try on new looks right at home” → “A stylist does the browsing. Get 25% off your first styling fee.” The inbox mention triggers the complete regular welcome block. “YOUR FITTING ROOM AT HOME” fits the character target; verify wrapping separately. Claim your offer → style profile; See why it works → reasons page. A mirror scene could support try-on, not proof of an available asset.
2. **2027-03-18 · Existing Customers · Effortless / proactive outfit & occasion planning · explicit plain text · trip.** “What are you packing for your trip?” → invite itinerary details without promising delivery before departure. First-name body token allowed. Share my plans → preferences survey; Explore new looks → inspiration. No incentive or terms. The first-person CTA needs no correction.
3. **2027-01-20 · Cancelled Customers · Offer-oriented / special offer · credit requested.** Pause for whole-segment eligibility and assignment. Even assigned, exactly 30 days fails credit. Only after the brief explicitly switches to regular welcome-back does that interval qualify. Explain the next styling fee waiver, not free clothes. Get styled for free → dashboard; See how to come back → welcome-back page. Use the regular legal block, no credit parameter. Unspecified format gives no plain-text exception.

## Open for sign-off

- **CRM:** Confirm the audience/theme matrix, approved subsegments and eligibility evidence. Which box-count wording, comparisons, preview capabilities and swap limits are current? Confirm brand casing in original prose separately from legal spellings.
- **CRM:** Approve the five exact blocks (including differing spellings, punctuation and leading asterisks), standard destinations and preview routing. Confirm special campaign URLs through campaign inputs, the gift eligibility window if any, and whether regular offers have any additional restrictions.
- **CRM + technical owner:** Confirm approximate targets versus hard maxima, designed-title casing versus general sentence case, unspecified format, plain-text headline treatment and how to verify Canva fit. How should two CTA placements and potentially distinct links appear in the singular CTA/URL output fields?
- **CRM + technical owner:** Confirm whether flagged unretouched assets may be recommended, and how review should treat missing layout evidence. Approve checklist and verdict criteria together. Imported-skill loading, connector behavior and launch evaluations remain untested here.
