# MemeStudio — AI Memes, 3x3 Alignment Charts & Tier Lists MCP

[![theguysaccount/memestudio-mcp MCP server](https://glama.ai/mcp/servers/theguysaccount/memestudio-mcp/badges/score.svg)](https://glama.ai/mcp/servers/theguysaccount/memestudio-mcp) [![skills.sh](https://img.shields.io/badge/skills.sh-memestudio--mcp-111827)](https://skills.sh/theguysaccount/memestudio-mcp) [![MCP Registry](https://img.shields.io/badge/MCP%20Registry-io.github.theguysaccount%2Fmemestudio-2563eb)](https://registry.modelcontextprotocol.io/v0/servers?search=memestudio) [![Validate Manifests & Skills](https://github.com/theguysaccount/memestudio-mcp/actions/workflows/validate.yml/badge.svg)](https://github.com/theguysaccount/memestudio-mcp/actions/workflows/validate.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

Zero-login Streamable HTTP MCP server for MemeStudio (memestudio.org): list 52+ copyright-safe templates, generate sharp meme captions, create shareable remix permalinks (/m/<id>), and build 9-cell 3x3 alignment charts and 5-tier S-A-B-C-F rankers with vector SVG cards.

- **Remote MCP Endpoint:** `https://memestudio.org/api/mcp`
- **Live Server Info:** `memestudio-mcp` `v2.6.0` (5 verified live tools)
- **Official MCP Registry:** `io.github.theguysaccount/memestudio`
- **Website & Documentation:** [https://memestudio.org/mcp](https://memestudio.org/mcp)
- **Privacy & Security:** [https://memestudio.org/privacy](https://memestudio.org/privacy) · [SECURITY.md](./SECURITY.md)

---

## Install as a Plugin or Agent Skill

### Claude Code Plugin Marketplace (MCP Server + Skill)
```text
/plugin install memestudio --marketplace theguysaccount/memestudio-mcp
```
Or add the marketplace first:
```text
/plugin marketplace add theguysaccount/memestudio-mcp
/plugin install memestudio@memestudio
```

### Universal Agent Skills CLI (`npx skills`)
Works across Claude Code, Codex, Cursor, Windsurf, OpenClaw, OpenCode, Antigravity, and other Agent Skills clients:
```bash
npx skills add theguysaccount/memestudio-mcp
```

### Validated Multi-Client Manifests Included
- **Official MCP Registry & Glama:** `server.json` (`io.github.theguysaccount/memestudio`) + `glama.json`
- **Claude Code:** `.claude-plugin/marketplace.json` + `.claude-plugin/plugin.json` + `.mcp.json`
- **OpenAI Codex:** `.codex-plugin/plugin.json` + `.mcp.json`
- **Cursor:** `.cursor-plugin/marketplace.json` + `.cursor-plugin/plugin.json` + `mcp.json`
- **Open Agent Plugins 1.0.0:** `plugin.json` + `mcp.json` + `skills/memestudio/SKILL.md`

---

## Connect the Remote MCP Server (All Clients)

> **Zero-Auth:** No API key or account signup is required to connect and call tools.

### Claude Code
```bash
claude mcp add --transport http memestudio https://memestudio.org/api/mcp
```

### Claude Desktop
1. Open **Settings → Connectors → Add custom connector** and enter `https://memestudio.org/api/mcp`.
2. Or add via `mcp-remote` in `claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "memestudio": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://memestudio.org/api/mcp"]
    }
  }
}
```

### OpenAI Codex
```bash
codex mcp add memestudio --url https://memestudio.org/api/mcp
```
Or add to `~/.codex/config.toml`:
```toml
[mcp_servers.memestudio]
url = "https://memestudio.org/api/mcp"
```

### Cursor
[![Install in Cursor](https://img.shields.io/badge/Cursor-Install%20MemeStudio%20MCP-111827)](https://cursor.com/en/install-mcp?name=memestudio&config=eyJ1cmwiOiAiaHR0cHM6Ly9tZW1lc3R1ZGlvLm9yZy9hcGkvbWNwIn0%3D)

Or add to `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global):
```json
{
  "mcpServers": {
    "memestudio": {
      "url": "https://memestudio.org/api/mcp"
    }
  }
}
```

### Windsurf
Add to `~/.codeium/windsurf/mcp_config.json`:
```json
{
  "mcpServers": {
    "memestudio": {
      "serverUrl": "https://memestudio.org/api/mcp"
    }
  }
}
```

### Cline
Add to `cline_mcp_settings.json`:
```json
{
  "mcpServers": {
    "memestudio": {
      "type": "streamableHttp",
      "url": "https://memestudio.org/api/mcp",
      "disabled": false
    }
  }
}
```

### Roo Code
Add to `.roo/mcp.json` or `mcp_settings.json`:
```json
{
  "mcpServers": {
    "memestudio": {
      "type": "streamable-http",
      "url": "https://memestudio.org/api/mcp"
    }
  }
}
```

### OpenCode
Add to `opencode.json`:
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "memestudio": {
      "type": "remote",
      "url": "https://memestudio.org/api/mcp",
      "enabled": true
    }
  }
}
```

### OpenClaw
Add to `~/.openclaw/openclaw.json`:
```json
{
  "mcp": {
    "servers": {
      "memestudio": {
        "url": "https://memestudio.org/api/mcp",
        "transport": "streamable-http"
      }
    }
  }
}
```

### VS Code (GitHub Copilot)
[![Install in VS Code](https://img.shields.io/badge/VS%20Code-Install%20MemeStudio%20MCP-007ACC)](https://vscode.dev/redirect/mcp/install?name=memestudio&config=%7B%22name%22%3A%20%22memestudio%22%2C%20%22type%22%3A%20%22http%22%2C%20%22url%22%3A%20%22https%3A//memestudio.org/api/mcp%22%7D)

Or add to `.vscode/mcp.json`:
```json
{
  "servers": {
    "memestudio": {
      "type": "http",
      "url": "https://memestudio.org/api/mcp"
    }
  }
}
```

### Zed
Add to Zed `settings.json`:
```json
{
  "context_servers": {
    "memestudio": {
      "url": "https://memestudio.org/api/mcp"
    }
  }
}
```

### Antigravity
Add to `~/.gemini/config/mcp_config.json`:
```json
{
  "mcpServers": {
    "memestudio": {
      "url": "https://memestudio.org/api/mcp"
    }
  }
}
```

### Local Stdio Bridge (`npx`, Node >= 18)
```json
{
  "mcpServers": {
    "memestudio": {
      "command": "npx",
      "args": ["-y", "github:theguysaccount/memestudio-mcp"]
    }
  }
}
```


---

## Verified Live MCP Tools (5 Tools)

Documented directly from live `POST https://memestudio.org/api/mcp` JSON-RPC `tools/list` (`memestudio-mcp` v2.6.0):

| Tool | Parameters (`*` required) | Description |
| --- | --- | --- |
| `list_meme_templates` | `category` | List curated copyright-safe MemeStudio templates across classic, reaction, charts, tiers, and social formats. |
| `generate_meme_captions` | `topic`*, `tone`, `templateId`, `locale` | Generate 4 punchy, internet-native meme ideas + best matching MemeStudio template IDs for any topic or tweet. |
| `create_meme_link` | `templateId`*, `title`, `header`, `top`, `bottom`, `ratio`, +4 more | Create a real live shareable & remixable MemeStudio permalink (https://memestudio.org/m/<id>) preloaded with a template and captions. |
| `generate_alignment_chart` | `topic`*, `tone`, `creatorHandle`, `refCode` | Generate a 9-cell (Lawful Good to Chaotic Evil) 3x3 Alignment Chart using Gemini 2.5 Flash AND publish a live remixable URL + 3x3 vector SVG card + Markdown embed. |
| `generate_tier_list` | `topic`*, `tone`, `creatorHandle`, `refCode` | Generate a 5-Tier S-A-B-C-F Ranker list via Gemini 2.5 Flash AND publish a live remixable permalink (/m/<id>) + color-coded SVG tier card + Markdown & Discord snippet. |

---

## Machine Discovery Endpoints

| Standard | Live URL |
| --- | --- |
| Streamable HTTP MCP Endpoint | [`https://memestudio.org/api/mcp`](https://memestudio.org/api/mcp) |
| MCP Server Card | [`https://memestudio.org/.well-known/mcp/server-card.json`](https://memestudio.org/.well-known/mcp/server-card.json) |
| LLM Documentation | [`https://memestudio.org/llms.txt`](https://memestudio.org/llms.txt) |

---

## Security, Privacy & License

- **Security:** See [SECURITY.md](./SECURITY.md) for responsible disclosure and architecture details.
- **Privacy:** [https://memestudio.org/privacy](https://memestudio.org/privacy)
- **Changelog:** See [CHANGELOG.md](./CHANGELOG.md)
- **License:** [MIT](./LICENSE)

---

## Live Output Examples (Generated Straight via MCP)

Every call returns a live shareable page (`/m/<id>`), an instant vector SVG card (`/api/m/<id>/card.svg`), a Markdown embed, and a Discord/Slack snippet:

| 5-Tier S-A-B-C-F Ranker (`generate_tier_list`) | 3x3 Alignment Chart (`generate_alignment_chart`) |
| :---: | :---: |
| [![AI Coding Agent Tier List](https://memestudio.org/api/m/xct27mu4/card.svg)](https://memestudio.org/m/xct27mu4) | [![Friday Production Deploy Energy](https://memestudio.org/api/m/7qcertsh/card.svg)](https://memestudio.org/m/7qcertsh) |
| [Vote or Remix in Browser →](https://memestudio.org/m/xct27mu4) | [Vote or Remix in Browser →](https://memestudio.org/m/7qcertsh) |

---
