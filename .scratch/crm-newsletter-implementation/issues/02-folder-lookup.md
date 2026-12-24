# 02: Verify the folder lookup in ChatLLM web

**What to build:** Give an operator a deterministic list of eligible image folders for a brief. Establish whether the web skill can invoke the lookup without relying on an operator's local environment.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [x] Freeze the planning month at brief start in America/Los_Angeles. Return that month and the preceding two, regardless of send date or later refinements. Test a January start and a Los Angeles month boundary.
- [x] Match names within the correct year and MARKETING ASSETS hierarchy, including Flats / Flat Lays, Model / New Looks and numbered or abbreviated months. No folder ID allowlist.
- [x] Report missing and ambiguous paths, continue with valid paths and never expand the window. Return no usable paths on lookup failure.
- [x] Demonstrate invocation in ChatLLM web or record the observed limitation and indicate that hero retrieval stays disabled. Distinguish advisory lookup from enforced Drive permissions.

## Comments

2026-12-24 — **Hero retrieval stays disabled.** The organization ChatLLM URL returned HTTP 200 (HTML), but the workspace blocked the browser invocation check. No signed-in web skill run or per-user Drive listing was verified. This is a test limitation, not evidence that web scripts are unsupported. Until a web run demonstrates the lookup and connector without a local checkout, warn once, omit heroes and image checks, and continue copy, review, run record and refinement.

Local contract: call `startBrief()` from [folder-lookup.mjs](../../../skills/draft_brief/scripts/folder-lookup.mjs) once at brief start. Retain the returned lookup for refinements, or reconstruct it with the original epoch milliseconds. After brief confirmation, call `await lookup(listFolders)`. The adapter must return all immediate child folder names, preserving duplicates, relative to the approved dailylookstudio@gmail.com library (`''` is its root). Reject incomplete or failed listings. Use only the operator's own connector. Show `months`, `paths` and each `warnings` entry; skip image search on empty paths. This is advisory scope, not a restriction on Drive permissions.

Run `node --test` against the synthetic listings. For acceptance, reproduce the January and partial/failure cases in ChatLLM web and verify the actual connector paths under the operator's identity.

2026-12-24 - At the operator's request, build 08 enables hero retrieval for CRM acceptance testing. The earlier web and Drive verification limitations remain open; enabling the flow does not establish that lookup invocation, connector access, visual inspection or link verification works. Use the documented warning-and-skip fallback when unavailable.
