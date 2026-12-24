# 02: Verify the folder lookup in ChatLLM web

**What to build:** Give an operator a deterministic list of eligible image folders for a brief. Establish whether the web skill can invoke the lookup without relying on an operator's local environment.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Freeze the planning month at brief start in America/Los_Angeles. Return that month and the preceding two, regardless of send date or later refinements. Test a January start and a Los Angeles month boundary.
- [ ] Match names within the correct year and MARKETING ASSETS hierarchy, including Flats / Flat Lays, Model / New Looks and numbered or abbreviated months. No folder ID allowlist.
- [ ] Report missing and ambiguous paths, continue with valid paths and never expand the window. Return no usable paths on lookup failure.
- [ ] Demonstrate invocation in ChatLLM web or record the observed limitation and indicate that hero retrieval stays disabled. Distinguish advisory lookup from enforced Drive permissions.
