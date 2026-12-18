# MemeStudio MCP

[![theguysaccount/memestudio-mcp MCP server](https://glama.ai/mcp/servers/theguysaccount/memestudio-mcp/badges/score.svg)](https://glama.ai/mcp/servers/theguysaccount/memestudio-mcp) [![skills.sh](https://img.shields.io/badge/skills.sh-memestudio--mcp-111827)](https://skills.sh/theguysaccount/memestudio-mcp) [![MCP Registry](https://img.shields.io/badge/MCP%20Registry-io.github.theguysaccount%2Fmemestudio-2563eb)](https://registry.modelcontextprotocol.io/v0/servers?search=memestudio) [![Validate Manifests & Skills](https://github.com/theguysaccount/memestudio-mcp/actions/workflows/validate.yml/badge.svg)](https://github.com/theguysaccount/memestudio-mcp/actions/workflows/validate.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

MemeStudio previews captions, alignment charts and tier lists from templates. Paid AI writes custom text.

Free previews need no key. $5 buys 25 AI credits for this server, with no subscription. Each successful AI request costs one credit. Failed requests are free. A timed-out request may still succeed. Check your balance before retrying.

[Review AI credits and recover a key](https://memestudio.org/api/mcp/access) · [Try a free preview](https://memestudio.org/mcp)

After checkout, store your key in your MCP client’s secret settings and configure it to send `Authorization: Bearer <key>`. Keep the key out of chat, tool inputs and URLs. Set `useCredit` to `true` only after the user approves spending one credit on that request.

For the local bridge, store the key in `MEMESTUDIO_MCP_KEY`. The official endpoint is `https://memestudio.org/api/mcp`.

Cloudflare Workers AI processes paid inputs. Submit only material you have permission to share. Use `get_pricing` for terms and your key’s balance or `prepare_checkout` for a checkout link. Neither charges you.

Drafts stay unpublished. Call create_meme_link with publish=true only after the user approves sharing the exact text, template and any supplied handle publicly.

## Tools

- `list_meme_templates` — List MemeStudio templates by category or browse the full collection.
- `generate_meme_captions` — Preview caption templates for a topic. Paid AI writes custom text. Drafts don’t create public links.
- `create_meme_link` — Create a public remix only after the user approves sharing the exact text, template and supplied handle publicly.
- `generate_alignment_chart` — Preview a 3 by 3 alignment chart. Paid AI writes custom text. Drafts don’t create public links.
- `generate_tier_list` — Preview a tier list. Paid AI writes custom text. Drafts don’t create public links.
- `get_pricing` — Read the terms and check the balance of a supplied MCP key. This tool is free.
- `prepare_checkout` — Get a link to review 25 AI credits for $5. Only the user can complete checkout on Stripe.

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

> Free previews need no key.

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

## Privacy and verification

Vercel and Cloudflare process requests. Your client and hosting providers may retain network metadata. RSIO records tool counts and errors by broad client category, without inputs or access keys. The MCP handlers don’t save private drafts.

Stripe handles checkout. Save each key. Older keys keep their remaining credits. For 30 days after purchase, anyone using this browser profile with the site cookie can recover the latest key for this server. Clearing the cookie disables recovery here.

[Tool schemas](https://memestudio.org/.well-known/mcp/server-card.json) · [Registry manifest](https://memestudio.org/server.json) · [Data policy](https://memestudio.org/mcp#privacy)

`node bin/cli.mjs --self-test` checks discovery without spending a credit.
