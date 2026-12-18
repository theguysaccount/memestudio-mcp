# Changelog

## 2.7.0 · 2026-12-18

Preview captions, charts and tier lists for free. $5 buys 25 AI generations. Drafts stay unpublished. Call create_meme_link with publish=true only after the user approves sharing the exact text, template and any supplied handle publicly.

All notable changes to `theguysaccount/memestudio-mcp` are documented in this file.

## [2.6.1] - 2026-12-12

### Added
- Official MCP Registry `server.json` (`2025-12-11` schema) with `io.github.theguysaccount/memestudio`, `<=100`-char description, PNG/SVG icons, and Streamable HTTP remote `https://memestudio.org/api/mcp`.
- Multi-client plugin manifests for Claude Code (`.claude-plugin/`), Cursor (`.cursor-plugin/`), OpenAI Codex (`.codex-plugin/`), and Open Agent Plugins 1.0.0 (`plugin.json`, `mcp.json`, `.mcp.json`).
- `glama.json` ownership manifest, `skills/memestudio/SKILL.md` documenting all 5 live verified tools, `assets/icon.png` + `assets/icon.svg`, and `SECURITY.md`.
- GitHub Actions CI (`validate.yml`) and Official MCP Registry OIDC publishing workflow (`publish-mcp-registry.yml`).
