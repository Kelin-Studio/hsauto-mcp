# HS Auto

<img src="assets/logo.png" width="72" alt="HS Auto logo" align="right">

HS Auto is the export brand of a Chongqing truck dealer, service and logistics group. This plugin puts it inside your AI app: ask for a truck, a comparison, how shipping and documents work for your country or what to send for a parts quote, and it answers from HS Auto's own pages in 12 languages. It covers new Dongfeng Chenglong and Foton Auman trucks and parts for Foton, Dongfeng Chenglong and Yuchai engines, for buyers in Southeast Asia, Africa, the Middle East and Central Asia.

Works with ChatGPT, Claude, Claude Code, Codex, Gemini CLI, Cursor, VS Code and Cline. The hosted server needs no account, no key and nothing installed. The free tools run on your own machine.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Latest release](https://img.shields.io/github/v/release/Kelin-Studio/hsauto-mcp)](https://github.com/Kelin-Studio/hsauto-mcp/releases)
[![Glama](https://glama.ai/mcp/servers/Kelin-Studio/hsauto-mcp/badge)](https://glama.ai/mcp/servers/Kelin-Studio/hsauto-mcp)
[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-net.hsauto%2Fmcp-0b4aa2)](https://registry.modelcontextprotocol.io/v0/servers?search=net.hsauto/mcp)

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/install-mcp?name=hsauto&config=eyJ1cmwiOiJodHRwczovL2hzYXV0by5uZXQvbWNwIn0=)
[![Install in VS Code](https://img.shields.io/badge/VS%20Code-Install%20server-0098FF?logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=hsauto&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A//hsauto.net/mcp%22%7D)

<p align="center"><img src="assets/demo.gif" width="720" alt="Three questions answered from the live HS Auto server: LNG tractor heads, a company check and shipping to Ghana"></p>

## Install

The server address is `https://hsauto.net/mcp` (no sign-in).

| App | How |
| --- | --- |
| ChatGPT | Settings > Apps > Advanced > Developer mode, create an app with the address, **No authentication**. [Steps](docs/chatgpt.md) |
| Claude | Settings > Connectors > **Add custom connector**, paste the address. [Steps](docs/claude.md) |
| Claude Code | The two commands below |
| Codex | `codex mcp add hsauto --url https://hsauto.net/mcp`. [Steps](docs/codex.md) |
| Gemini CLI | `gemini extensions install https://github.com/Kelin-Studio/hsauto-mcp --ref release` |
| Cursor | The button above, or `.mcp.json` from this repo. [Steps](docs/cursor.md) |
| VS Code and GitHub Copilot | The button above, or `.vscode/mcp.json`: `{"servers":{"hsauto":{"type":"http","url":"https://hsauto.net/mcp"}}}` |
| Copilot Studio | Add a tool > **Model Context Protocol**, server URL `https://hsauto.net/mcp`, authentication **None** |
| Cline and other MCP apps | Remote server URL `https://hsauto.net/mcp`. [Steps](docs/other-clients.md), or [llms-install.md](llms-install.md) |
| Any Agent Plugins client | This repo is an [Agent Plugins](https://agent-plugins.org) package: `plugin.json` + `mcp.json` + `skills/` |

Claude Code:

```
/plugin marketplace add Kelin-Studio/hsauto-mcp#release
/plugin install hsauto@hsauto
```

## Try it

- "Which Dongfeng Chenglong tractor heads come with LNG engines?"
- "Compare the Chenglong H7 and the Foton Auman Xinghui tractor."
- "What do I need to send to get a quote for brake parts for an Auman truck?"
- "How does HS Auto ship to Ghana, and which documents come with the truck?"
- "Is HS Auto a real company? I want to check before I pay a deposit."

## Skills

Install with `npx skills add Kelin-Studio/hsauto-mcp`:

- `hsauto`: which tool to call for which question, and the rules (no prices, consent before sending).
- `truck-import-brief`: turns "I need a truck from China" into a one-page importer's brief and a shortlist.
- `parts-quote-brief`: identifies a part from the engine plate, VIN and old part number and writes the parts list for the quote.


## Free tools (run locally, no account)

Seven small calculators and checkers for truck importers. They run on your machine, call no server and need no key. Add them next to the hosted server:

```
claude mcp add hsauto-free -- npx -y github:Kelin-Studio/hsauto-mcp
```

Any MCP app that runs a local command works the same way: command `npx`, arguments `-y github:Kelin-Studio/hsauto-mcp`. Or clone this repo and run `node bin/hsauto-mcp.js`.

| Tool | What it does |
| --- | --- |
| `vin_decode` | Splits a 17 character VIN into maker code, region, check digit, model year candidates, plant code and serial. Names a maker only for codes in a small confirmed table |
| `incoterms_explain` | One Incoterms 2020 rule, or all eleven side by side: where risk passes and who arranges export clearance, carriage, insurance and import clearance |
| `landed_cost` | Adds goods, freight, insurance, duty, tax and other charges you type into a landed cost. Arithmetic only, no rates built in |
| `axle_load` | Front and rear axle load from the empty axle weights, wheelbase and where the payload sits. Checks against limits you type, none built in |
| `shipping_fit` | Whether a crate or part fits a 20ft, 40ft or 40ft high cube container, how many containers, with a handling margin |
| `unit_convert` | Torque, power, mass, length and volume: N·m to lb·ft, kW to hp or PS, kg to lb, mm to in, litres to US or imperial gallons |
| `hs_code_helper` | The Harmonized System heading for a truck or a part from plain words or a code. Heading text only, no duty or tax figures |

The code is plain ES modules with no dependencies, one file per tool in [`src/tools/`](src/tools), with tests in [`test/`](test). [AGENTS.md](AGENTS.md) says how to run, test and rebuild each one. They were rebuilt from public standards and specs, see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Hosted tools

Every tool takes `lang`: `en`, `zh`, `vi`, `th`, `id`, `ms`, `tl`, `sw`, `ar`, `bn`, `ru` or `my`. The text comes from the website's own pages in that language.

| Tool | Writes | What it does |
| --- | --- | --- |
| `search_trucks` | no | Find models by type, maker, drive layout, fuel, horsepower or words; each result has key specs, availability and a page link |
| `get_truck_model` | no | One model in full: key specs, versions, the maker's specification table, features, availability, right-hand-drive status, brochure links, FAQs |
| `compare_trucks` | no | Two to four models side by side on their key specs and availability |
| `search_parts_guides` | no | Guides for filters, fuel system, turbochargers, cooling, clutch and gearbox, brakes, suspension, electrical and cab parts, and for Foton, Dongfeng Chenglong and Yuchai parts: what to send for a quote, fitment, wear signs, part grades |
| `get_export_info` | no | Ports and shipping methods, lead times, documents, payment terms, right-hand drive, and the market page for a country |
| `verify_company` | no | The facts HS Auto publishes about the company: legal name in Chinese and English, unified social credit code, addresses, dealer authorisation numbers and dates, ISO 9001 |
| `request_quote` | yes | Sends a quote request to HS Auto's sales team, the same request as the website's quote form. Needs the buyer's consent; `dry_run` previews it |

What it deliberately does not do:

- **No prices.** HS Auto quotes each order, so no tool lists or estimates a price.
- **No part number lookup.** The guides say what to send; parts are quoted from your part numbers, photos, VIN or engine plate.
- **No orders or payments.** `request_quote` sends a request and nothing else. HS Auto replies by email or WhatsApp within one working day.

`request_quote` is limited to 3 requests an hour per address and ignores a repeat of the same request within an hour.

## Privacy and access

The hosted server needs no sign-in and stores nothing about you. Every tool is read-only except `request_quote`, which sends the name and contact details you give it to HS Auto's sales team, only after you agree, and orders nothing. Privacy policy: https://hsauto.net/privacy

## Versions and development

`main` is the working branch. `release` holds the latest tagged release; the Claude Code marketplace and the Gemini CLI extension install from it. Releases are listed under [Releases](https://github.com/Kelin-Studio/hsauto-mcp/releases).

## Links

- Site: https://hsauto.net
- Developers page: https://hsauto.net/developers
- For agents: [AGENTS.md](AGENTS.md), [llms-install.md](llms-install.md), https://hsauto.net/llms.txt, https://hsauto.net/agents.md
- Server card: https://hsauto.net/.well-known/mcp/server-card.json
- Every page has a markdown copy: add `.md`, for example https://hsauto.net/trucks/chenglong/h7.md
- MCP Registry name: `net.hsauto/mcp`
- ChatGPT app package: [`chatgpt-plugin/`](chatgpt-plugin/)
- Contact: sales@hsauto.net
- Licence: [MIT](LICENSE). Third party code: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)

The hosted server runs inside the HS Auto website. This repo holds the client configuration, skills, plugin manifests and the free local tools.
