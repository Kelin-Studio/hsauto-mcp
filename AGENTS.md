# AGENTS.md

Instructions for AI coding agents (Claude Code, Codex, Cursor, Windsurf, Copilot, Gemini CLI and the rest) working in
this repository or using HS Auto from a project of their own.

## What this repository is

Two things:

1. Client configuration for the hosted HS Auto MCP server (`https://hsauto.net/mcp`, public, no sign-in): plugin
   manifests and three skills. The hosted server runs inside the HS Auto website, not here.
2. Seven free tools that run on the user's machine, in `src/`: a small stdio MCP server with no dependencies
   (`npx -y github:Kelin-Studio/hsauto-mcp`, or `node bin/hsauto-mcp.js`).

Layout:

- `src/lib.js`: `ToolError`, argument checks (`num`, `str`) and `round`. Every tool uses these.
- `src/tools/<name>.js`: one tool per file. Each exports its pure function (for tests) and a default tool object
  `{ name, title, description, inputSchema, annotations, run(args) }`.
- `src/data/`: the tables the tools read (`wmi.js`, `incoterms.js`, `containers.js`, `hs.js`). Add rows there, nowhere else.
- `src/registry.js`: the list of tools. A new tool is one file plus one line here.
- `src/server.js`, `bin/hsauto-mcp.js`: the stdio MCP server (newline-delimited JSON-RPC 2.0).
- `scripts/run.mjs`: run one tool from the command line, no MCP client needed.
- `test/`: Node's built-in test runner, one file per tool, plus a server test. Fixtures are inline.
- `plugin.json`, `mcp.json`, `skills/`: an Agent Plugins package (https://agent-plugins.org). `skills/hsauto` is the main
  skill, `skills/free-tools` says how to call the local tools without a server.
- `.mcp.json`, `.claude-plugin/`, `.cursor-plugin/`, `gemini-extension.json`: client manifests.
- `server.json`: the MCP Registry entry (`net.hsauto/mcp`). `glama.json`: the Glama listing.
- `chatgpt-plugin/`: the package uploaded to the ChatGPT app directory.
- `README.md`: the human guide. `llms-install.md`: install notes for Cline and other agents.

## Run and test

Needs Node 20 or later and nothing else (no install step).

- Tests: `node --test test/`
- Server: `node bin/hsauto-mcp.js`
- One tool: `node scripts/run.mjs unit_convert '{"value":1000,"from":"nm","to":"lbft"}'`
- Hosted server, live: `node scripts/check-hosted.mjs` (read only; the quote tool is only run as a dry run)

## Rebuild a free tool

Each tool is small enough to recreate from its one-line job in the README table and the public source named in
THIRD_PARTY_NOTICES.md:

- `vin_decode`: ISO 3779 positions, the 49 CFR 565 check digit. A maker is named only for a confirmed WMI.
- `incoterms_explain`: the eleven Incoterms 2020 rules, a plain summary of who arranges what.
- `landed_cost`: add the typed lines; duty on goods + freight + insurance unless `duty_base` is `goods`; tax on that plus duty.
- `axle_load`: moments about the front axle, from the empty axle weights and the payload position.
- `shipping_fit`: floor packing with 90 degree rotation and a margin, against ISO 668 inside sizes.
- `unit_convert`: SI definitions of the units, one base unit per quantity.
- `hs_code_helper`: a keyword lookup over WCO headings. No duty or tax figures, ever.

Rules for a new tool:

- Pure function first, tool object second. Throw `ToolError` with a plain sentence for bad input.
- All four annotations set: `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`.
- No network, no files, no dependencies. Tests for the normal case, the edge case and the error.
- Do not add a built-in duty, tax, freight or legal axle limit. The user types the figures.

## Rules for changes to the hosted manifests

- The server's tools are the source of truth. Before editing a manifest, call `tools/list` on
  `https://hsauto.net/mcp` (7 tools). Never list a tool the server does not have, and copy descriptions verbatim.
- Keep `plugin.json` within the Agent Plugins 1.0.0 schema: only the fields it allows at the top level; anything else
  goes under `extensions`.
- Bump `version` in `plugin.json`, `package.json`, `server.json` and the three plugin manifests together.
- No em dashes or en dashes in any file.
- No prices, stock figures or claims that are not on https://hsauto.net or in https://hsauto.net/llms.txt. HS Auto
  publishes no prices. There is no parts number database and no tool for one.
- Do not add secrets, tokens or personal details. The hosted server needs none.

## Using HS Auto from your own code

- Everything an agent needs to know, in order: https://hsauto.net/llms.txt, https://hsauto.net/agents.md.
- Every page has a markdown copy at its address plus `.md`, in each of the 12 site languages (`/vi/trucks.md`).
- Facts to keep straight: trucks are new; left-hand drive is standard and right-hand drive is built to order; prices are
  quoted per order; `request_quote` needs the buyer's consent and orders nothing.
