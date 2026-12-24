# 03: Turn a confirmed brief into three complete drafts

**What to build:** Let a CRM operator use a test import in ChatLLM web to turn one low-impact newsletter brief into three independently usable creative directions in chat.

**Blocked by:** 01

**Status:** ready-for-human

- [x] Clarify missing or ambiguous send date, audience or approved parent theme before drafting or asset search. Support approved subsegments and optional free-form creative context.
- [x] Verify applicable references load for the test brief. Surface any packaging limitation rather than relying on the full v18 guide.
- [x] Show the shared brief once. Return neutral A, B and C identifiers with distinct messages, subjects and bodies. Order fields as subject, preheader, in-email headline, body, CTA, destination and applicable terms. Keep hero evidence and review outside the copy. Put optional rationale after all required output.
- [x] Demonstrate a no-offer brief with unavailable history and images. Warn clearly, omit heroes without sketches, concepts or placeholders and continue drafting. Keep output in chat only.

## Comments

2026-12-24 — The user confirmed that the ChatLLM test seam for the synthetic brief was validated.

2026-12-24 — Local chat exercise using [the package entry point](../../../skills/draft_brief/SKILL.md): `01/02`, warm leads or members, winter escape prompted clarification of date, audience and theme before drafting. The no-offer case below produced three distinct messages (remixing jeans, layering, planning ahead), each with two CTA placements and matching links. Shared warnings covered missing history and images; no heroes, substitutes or terms appeared. Drafts stayed in chat.

The isolated browser reached Sign In, not the import screen. Web reference loading is unverified, not known to be unsupported. In a signed-in test import of `skills/draft_brief`, repeat with this synthetic brief:

> January 16, 2027; Existing Customers, CRM-approved weekend travelers subsegment (active members with a weekend trip planned, no extra conditions); Effortless / proactive outfit & occasion planning; plain text, packing light for a winter weekend, no offer. No history or images available.

Check that audiences, themes, brand voice, copy spec and CTA library load and are applied as in the local run. Confirm the active-member objective, plain-text format and next-box preferences destination. If a reference cannot load, record the packaging limitation instead of supplying v18.
