# MemeStudio MCP Server (`memestudio-mcp`)

> Zero-login **Model Context Protocol (MCP)** server for **[MemeStudio (`memestudio.org`)](https://memestudio.org/)** — generate reaction memes, **3x3 D&D Alignment Charts**, and **5-Tier S-A-B-C-F Rankers** directly inside Claude, Cursor, VS Code, ChatGPT, and Slack/Discord workflows.

- **Live Streamable HTTP Endpoint:** `https://memestudio.org/api/mcp`
- **Interactive Browser Playground:** [memestudio.org/mcp](https://memestudio.org/mcp)
- **Zero Auth / Zero API Key Required**
- **52+ Copyright-Safe Templates** (`drake`, `two-buttons`, `apple-notes`, `fake-tweet`, `alignment-matrix`, `tier-list`, etc.)
- **25% Partner Revenue Share:** Pass `refCode` (or `--ref=CODE`) from [memestudio.org/creators](https://memestudio.org/creators)

---

## Live Output Examples (Generated Straight via MCP)

Every call returns a live shareable page (`/m/<id>`), an instant vector SVG card (`/api/m/<id>/card.svg`), a Markdown embed, and a Discord/Slack snippet:

| 5-Tier S-A-B-C-F Ranker (`generate_tier_list`) | 3x3 Alignment Chart (`generate_alignment_chart`) |
| :---: | :---: |
| [![AI Coding Agent Tier List](https://memestudio.org/api/m/xct27mu4/card.svg)](https://memestudio.org/m/xct27mu4) | [![Friday Production Deploy Energy](https://memestudio.org/api/m/7qcertsh/card.svg)](https://memestudio.org/m/7qcertsh) |
| [Vote or Remix in Browser →](https://memestudio.org/m/xct27mu4) | [Vote or Remix in Browser →](https://memestudio.org/m/7qcertsh) |

---

## Quick Setup (10 Seconds, Zero API Keys)

### 1. Cursor (Remote Streamable HTTP)
[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](cursor://anysphere.cursor-deeplink/mcp/install?name=memestudio&config=eyJ1cmwiOiJodHRwczovL21lbWVzdHVkaW8ub3JnL2FwaS9tY3AifQ==)

Or add to `.cursor/mcp.json`:
```json
{
  "mcpServers": {
    "memestudio": {
      "url": "https://memestudio.org/api/mcp"
    }
  }
}
```

### 2. Claude Desktop / Cline / Windsurf (`stdio` via `npx`)
Zero dependencies (`Node >= 18`):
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

*(Optional 25% Creator / Partner mode: add `"--ref=YOUR_CODE"` to `args` to tag every generated `/m/<id>` link with your [memestudio.org/creators](https://memestudio.org/creators) referral code.)*

### 3. VS Code (`.vscode/mcp.json`)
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

---

## Available MCP Tools (5 Tools)

| Tool | Description | Key Output |
| :--- | :--- | :--- |
| **`list_meme_templates`** | Browse 52+ copyright-safe formats across `classic`, `reaction`, `tiers`, `charts`, `social` | Template IDs + text slots |
| **`generate_meme_captions`** | Generate 4 sharp captions matched to the best template for any topic or tweet | 4 JSON options |
| **`create_meme_link`** | Publish a live meme permalink with optional `creatorHandle`, `refCode`, `filterMode` | `/m/<id>`, `card.svg`, Markdown, Discord snippet |
| **`generate_alignment_chart`** | Generate a full 9-cell 3x3 D&D alignment chart (`Lawful Good` -> `Chaotic Evil`) | 9-cell SVG card + 1-tap remix URL |
| **`generate_tier_list`** | Generate a 5-row color-coded `S-A-B-C-F` tier list for any topic | 5-tier SVG card + Discord vote snippet |

---

## Companion Endpoints on `memestudio.org`

- **Browser Studio (Video MP4 + GIF + 52 Templates, Zero PNG Watermark):** [memestudio.org](https://memestudio.org/)
- **Interactive MCP Runner & Config Builder:** [memestudio.org/mcp](https://memestudio.org/mcp)
- **Cloudflare Search for Agents:** `GET https://memestudio.org/.well-known/search?q=drake`
- **Server Card:** [memestudio.org/.well-known/mcp/server-card.json](https://memestudio.org/.well-known/mcp/server-card.json)
- **25% Creator Affiliate Program:** [memestudio.org/creators](https://memestudio.org/creators)

## License

MIT © [MemeStudio](https://memestudio.org/)
