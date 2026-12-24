# Set the proof required for strict Drive access

Type: grilling
Status: resolved
Blocked by: 02

## Question

What evidence must a web test produce before release? Require tool authorization before every listing, preview and file read, scoped to the operator and brief. Test direct out-of-scope IDs, missing authorization, changed dates and an unrestricted connector bypass. If enforcement cannot be demonstrated, should Drive-backed drafting remain blocked? See initial_plan.md:9, 49.

## Answer

Prioritize launch speed. Use A (advisory) for v1: [official documentation findings](../drive-research.md) do not establish native per-skill enforcement in ChatLLM web. B remains preferred only if exclusive mediation can be demonstrated without delaying launch. Do not build a gateway as a prerequisite.

Before enabling hero retrieval, test that the web skill can call the deterministic folder lookup and use its returned paths through the operator’s own Drive connector. Require this step in the instructions. The connector retains the operator’s permissions; the lookup does not restrict credentials. Do not substitute guessed paths for a failed lookup.

If the lookup or image retrieval is unavailable, or no authorized folder remains, warn the operator clearly in chat. Omit only hero images and image-specific checks. Do not substitute sketches, visual concepts or placeholders. Continue all three copy directions, applicable review, run record and refinement. Partial folder gaps follow [Define the authorized folder window](02-folders.md).
