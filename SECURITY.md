# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in MemeStudio (`https://memestudio.org/api/mcp`) or this repository's plugin/skill manifests, please report it responsibly instead of opening a public issue:

- **Email:** [hello@memestudio.org](mailto:hello@memestudio.org) (subject line: `[SECURITY] memestudio-mcp`)
- **GitHub Security Advisories:** Use the private vulnerability reporting flow in this repository's Security tab (`https://github.com/theguysaccount/memestudio-mcp/security/advisories`).

Please include reproduction steps, affected endpoint or file path, and potential impact. We acknowledge reports within 48 hours and coordinate disclosure once a fix is verified.

## MCP access

After checkout, store your key in your MCP client’s secret settings and configure it to send `Authorization: Bearer <key>`. Keep the key out of chat, tool inputs and URLs. Set `useCredit` to `true` only after the user approves spending one credit on that request.

Vercel and Cloudflare process requests. Your client and hosting providers may retain network metadata. RSIO records tool counts and errors by broad client category, without inputs or access keys. The MCP handlers don’t save private drafts.

Drafts stay unpublished. Call create_meme_link with publish=true only after the user approves sharing the exact text, template and any supplied handle publicly.

Stripe handles checkout. Save each key. Older keys keep their remaining credits. For 30 days after purchase, anyone using this browser profile with the site cookie can recover the latest key for this server. Clearing the cookie disables recovery here.
