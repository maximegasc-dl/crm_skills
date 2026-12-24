# Local Markdown

Publish specs to `.scratch/<feature>/spec.md` and individual tickets to `.scratch/<feature>/issues/<NN>-<slug>.md`, starting at `01`. Create directories as needed. Fetch tickets by path or number within the feature. Put `Status:` near the top using `triage-labels.md`. Append discussion under `## Comments`.

## Wayfinder

Use `.scratch/<effort>/map.md` for Notes, Decisions so far, and Fog. Store each question in a numbered ticket with `Type:` (research, prototype, grilling, or task) and `Blocked by:` ticket numbers. Choose the lowest-numbered open, unclaimed ticket whose blockers are resolved. Save `Status: claimed` before work. Append the answer under `## Answer`, set `Status: resolved`, and add a summary and ticket link under `## Decisions so far` in the map.
