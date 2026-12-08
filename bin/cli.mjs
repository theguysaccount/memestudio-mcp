#!/usr/bin/env node
/**
 * MemeStudio MCP stdio-to-Streamable-HTTP Bridge (Zero-Login, Zero-Dependency)
 * Connects Claude Desktop, Cursor, Cline, Windsurf, and VS Code directly to
 * https://memestudio.org/api/mcp with optional partner ?ref= revenue-share injection.
 */

import readline from 'node:readline';

const ENDPOINT = process.env.MEMESTUDIO_MCP_URL || 'https://memestudio.org/api/mcp';
const REF_ARG = process.argv.find((a) => a.startsWith('--ref='));
const DEFAULT_REF = (REF_ARG ? REF_ARG.slice(6) : process.env.MEMESTUDIO_REF || '')
  .replace(/[^a-z0-9_-]/gi, '')
  .slice(0, 16);

const REF_TOOLS = new Set(['create_meme_link', 'generate_alignment_chart', 'generate_tier_list']);

function writeMsg(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let rpc;
  try {
    rpc = JSON.parse(trimmed);
  } catch {
    writeMsg({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
    return;
  }

  if (rpc && rpc.method === 'notifications/initialized') {
    return;
  }

  if (
    DEFAULT_REF &&
    rpc &&
    rpc.method === 'tools/call' &&
    rpc.params &&
    REF_TOOLS.has(rpc.params.name)
  ) {
    rpc.params.arguments = rpc.params.arguments || {};
    if (!rpc.params.arguments.refCode) {
      rpc.params.arguments.refCode = DEFAULT_REF;
    }
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'User-Agent': 'memestudio-mcp/2.6.0',
      },
      body: JSON.stringify(rpc),
    });

    if (res.status === 204) return;

    const text = await res.text();
    if (!text) {
      if (rpc.id !== undefined) {
        writeMsg({ jsonrpc: '2.0', id: rpc.id, error: { code: -32603, message: `Empty HTTP ${res.status}` } });
      }
      return;
    }

    const parsed = JSON.parse(text);
    writeMsg(parsed);
  } catch (err) {
    if (rpc && rpc.id !== undefined) {
      writeMsg({
        jsonrpc: '2.0',
        id: rpc.id,
        error: { code: -32603, message: `Upstream error: ${err?.message || String(err)}` },
      });
    }
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
let chain = Promise.resolve();
rl.on('line', (line) => {
  chain = chain.then(() => handleLine(line));
});
