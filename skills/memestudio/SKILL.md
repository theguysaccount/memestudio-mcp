---
name: memestudio
description: >-
  Zero-login Streamable HTTP MCP server for MemeStudio (memestudio.org): list 52+ copyright-safe templates, generate sharp meme captions, create shareable remix permalinks (/m/<id>), and build 9-cell 3x3 alignment charts and 5-tier S-A-B-C-F rankers with vector SVG cards.
license: MIT
compatibility: Streamable HTTP MCP client (https://memestudio.org/api/mcp)
metadata:
  author: MemeStudio
  version: "2.6.1"
  homepage: https://memestudio.org/mcp
  repository: https://github.com/theguysaccount/memestudio-mcp
---

# MemeStudio MCP Server (`memestudio-mcp` v2.6.0)

Use this skill whenever the user needs capabilities provided by **MemeStudio** via its live Streamable HTTP Model Context Protocol (MCP) server.

## 1. Connect the Remote MCP Server

- **Streamable HTTP Endpoint:** `https://memestudio.org/api/mcp`
- **Website / Docs:** https://memestudio.org/mcp
- **Official MCP Registry ID:** `io.github.theguysaccount/memestudio`

Authentication: **Zero-auth** (no API key or account required).

```bash
claude mcp add --transport http memestudio https://memestudio.org/api/mcp
```

## 2. Live MCP Tools (5 Verified Tools)

| Tool | Parameters (`*` required) | Description |
| --- | --- | --- |
| `list_meme_templates` | `category` | List curated copyright-safe MemeStudio templates across classic, reaction, charts, tiers, and social formats. |
| `generate_meme_captions` | `topic`*, `tone`, `templateId`, `locale` | Generate 4 punchy, internet-native meme ideas + best matching MemeStudio template IDs for any topic or tweet. |
| `create_meme_link` | `templateId`*, `title`, `header`, `top`, `bottom`, `ratio`, +4 more | Create a real live shareable & remixable MemeStudio permalink (https://memestudio.org/m/<id>) preloaded with a template and captions. |
| `generate_alignment_chart` | `topic`*, `tone`, `creatorHandle`, `refCode` | Generate a 9-cell (Lawful Good to Chaotic Evil) 3x3 Alignment Chart using Gemini 2.5 Flash AND publish a live remixable URL + 3x3 vector SVG card + Markdown embed. |
| `generate_tier_list` | `topic`*, `tone`, `creatorHandle`, `refCode` | Generate a 5-Tier S-A-B-C-F Ranker list via Gemini 2.5 Flash AND publish a live remixable permalink (/m/<id>) + color-coded SVG tier card + Markdown & Discord snippet. |

## 3. Recommended Workflows

1. Generate a 5-tier S-A-B-C-F ranker tier list SVG and remix link for developer editors.
2. Build a 3x3 D&D alignment chart for production deployment habits on MemeStudio.
3. List copyright-safe reaction meme templates and draft 4 sharp captions for a release launch.

## 4. Guardrails

- Call the live MCP tools directly rather than guessing or fabricating responses.
- Verify required parameters against the live tool schema before invoking state-changing tools.
- For full endpoint details and privacy/security terms, consult https://memestudio.org/mcp and https://memestudio.org/privacy.
