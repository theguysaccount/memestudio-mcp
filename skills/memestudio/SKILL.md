---
name: memestudio
description: "Preview captions, charts and tier lists for free. $5 buys 25 AI generations."
license: MIT
---

# MemeStudio MCP

Connect to `https://memestudio.org/api/mcp` using Streamable HTTP. Call `tools/list` for current schemas.

MemeStudio previews captions, alignment charts and tier lists from templates. Paid AI writes custom text.

Free previews need no key. $5 buys 25 AI credits for this server, with no subscription. Each successful AI request costs one credit. Failed requests are free. A timed-out request may still succeed. Check your balance before retrying.

[Review AI credits and recover a key](https://memestudio.org/api/mcp/access) · [Try a free preview](https://memestudio.org/mcp)

After checkout, store your key in your MCP client’s secret settings and configure it to send `Authorization: Bearer <key>`. Keep the key out of chat, tool inputs and URLs. Set `useCredit` to `true` only after the user approves spending one credit on that request.

For the local bridge, store the key in `MEMESTUDIO_MCP_KEY`. The official endpoint is `https://memestudio.org/api/mcp`.

Cloudflare Workers AI processes paid inputs. Submit only material you have permission to share. Use `get_pricing` for terms and your key’s balance or `prepare_checkout` for a checkout link. Neither charges you.

Drafts stay unpublished. Call create_meme_link with publish=true only after the user approves sharing the exact text, template and any supplied handle publicly.

- `list_meme_templates` — List MemeStudio templates by category or browse the full collection.
- `generate_meme_captions` — Preview caption templates for a topic. Paid AI writes custom text. Drafts don’t create public links.
- `create_meme_link` — Create a public remix only after the user approves sharing the exact text, template and supplied handle publicly.
- `generate_alignment_chart` — Preview a 3 by 3 alignment chart. Paid AI writes custom text. Drafts don’t create public links.
- `generate_tier_list` — Preview a tier list. Paid AI writes custom text. Drafts don’t create public links.
- `get_pricing` — Read the terms and check the balance of a supplied MCP key. This tool is free.
- `prepare_checkout` — Get a link to review 25 AI credits for $5. Only the user can complete checkout on Stripe.
