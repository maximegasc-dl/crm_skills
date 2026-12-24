# 06: Select verified heroes from Drive

**What to build:** Attach visually verified heroes to the three proposals where the operator's Drive connection permits it. Keep drafting usable without imagery.

**Blocked by:** 02, 03

**Status:** ready-for-human

- [x] Require the lookup before searching through the operator's connector. Use only returned paths, warn about gaps and never guess paths. If invocation is unavailable, disable retrieval and demonstrate the copy-only fallback.
- [ ] Where supported, inspect all available thumbnails in batches. Use filenames for ordering only, flag LOWRES without automatic exclusion and rank by message, season, audience and crop. Prefer suitable Flats and distinct heroes; allow stronger Model choices and reuse.
- [ ] Show exact filename, verified link, file ID and inline preview when supported outside each draft. Never recommend by metadata alone.
- [ ] For unavailable previews, retrieval failure or no suitable match, warn and omit affected heroes without creative substitutes. Complete remaining tasks.
- [x] Trial a representative folder of roughly 100 images before any cap. Report time, available cost, inspected versus listed counts and missed candidates compared with human review. If unsupported, document the limitation instead of claiming trial results.

## Comments

2026-12-24 — [Build 06](../../../skills/draft_brief/SKILL.md) keeps retrieval disabled per [ticket 02](02-folder-lookup.md). Local chat exercise without Drive or history: Existing Customers, 2027-01-16, proactive outfit planning, winter weekend packing, plain text, no offer. One shared image warning named skipped checks. A (packing light), B (itinerary) and C (layers) each included complete copy and review notes without heroes or substitutes. The run record marked folders, matches and inspections unavailable, not zero.

No operator Drive tool was available here and signed-in web invocation remains unverified. No representative folder trial ran: elapsed time, cost, listed and inspected counts and misses versus human review are unavailable. No cap applied. The unchecked items have instructions but need a signed-in test build: verify scope and partial failures, compare inspected thumbnails and selections with human review of roughly 100 images, check each link against its file ID and test unavailable previews separately from unsupported inline display. Record those measurements before considering a cap.

2026-12-24 - At the operator's request, build 08 enables hero retrieval for CRM acceptance testing. The earlier web and Drive verification limitations remain open; enabling the flow does not establish that lookup invocation, connector access, visual inspection or link verification works. Use the documented warning-and-skip fallback when unavailable.
