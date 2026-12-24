# ChatLLM web Global Skills — Google Drive access

24 December 2026 · Public Abacus.AI documentation only; no tenant testing.

**Launch decision: A (advisory).** I found no documented native way for one Global Skill to disable direct Drive access or force every list, preview and read through a deterministic gateway. This leaves B unverified, not proven impossible. A folder lookup guides the agent; it does not restrict its credentials.

## What the web documentation establishes

- [Global Skills and Connectors Policy](https://abacus.ai/help/developer-platform/settings-and-permissions): “Global skills are enabled for all users by default and cannot be removed or disabled by non-admin users.” Connector policy instead gives “per-connector control”; Fully disable “Blocks the connector everywhere.” Neither describes a per-skill rule. The [May release note](https://abacus.ai/help/platform-updates/2026-05-01-platform-update) says “They can toggle the global skills on/off on a per conversation basis should they wish to.” Current toggle behavior is unclear; enabling instructions is not mandatory tool execution.
- [Google Drive](https://abacus.ai/help/connectors/userConnectors/google_drive): “After the connector is set up, every chatbot and the Abacus AI Agent in your workspace can query data from it.” “RouteLLM invokes the Google Drive tool, fetches the data under your identity, and responds in chat.” This is a direct path independent of a proposed gateway.
- [Web skills](https://abacus.ai/help/chatllm-ai-super-assistant/agent-skills): “Specify which tools and approaches to use.” The ZIP example shows root `SKILL.md`, examples, templates and references. It does not guarantee execution of bundled scripts, tool registration or a mandatory pre-read check.
- [Web MCP](https://abacus.ai/help/chatllm-ai-super-assistant/mcp-servers): “In your Abacus AI Agent chat interface, instruct the agent to use the MCP tool.” A separately configured tool could supply the lookup. Invocation by instruction does not establish exclusivity.

## Separate surfaces and remaining unknowns

[Desktop/CLI](https://abacus.ai/help/abacusai-desktop/skills): “A skill is instructions the agent will follow, and its scripts are code the agent may run.” “`allowed-tools` approves tools; it does not limit the skill to them.” [Developer Platform tools](https://abacus.ai/help/developer-platform/tools) can be added to “any custom Chatbot using the model training options”; [custom agent workflows](https://abacus.ai/help/python-sdk/genai/ai-workflows) explicitly say “Define Python Functions”. Neither establishes a web Global Skill binding.

Unverified: reliable lookup invocation from this skill, Drive thumbnail support and denial of alternate reads. For B, require evidence that direct reads fail while authorized gateway reads succeed. For A, if lookup fails or no folders qualify, warn the operator, omit the hero image and creative sketches, and continue the remaining newsletter work.
