---
name: free-tools
description: Seven local helpers for truck importers, no server and no account. Use to decode a VIN, explain an Incoterm, add up a landed cost from figures the user gives, check axle load, check whether a part fits a container, convert torque, power, mass, length or volume, or find the Harmonized System heading for a truck or part.
---

# HS Auto free tools

These run on this computer. They call no server and need no key. Two ways to use them:

1. As an MCP server: `npx -y github:Kelin-Studio/hsauto-mcp` (tools appear as `vin_decode`, `incoterms_explain`, `landed_cost`,
   `axle_load`, `shipping_fit`, `unit_convert`, `hs_code_helper`).
2. As a script, from this repo's root, when no MCP server is connected:
   `node scripts/run.mjs <tool> '<json arguments>'`, for example
   `node scripts/run.mjs unit_convert '{"value":1000,"from":"nm","to":"lbft"}'`.

## Which tool for which question

- "What does this VIN say?" -> `vin_decode`. It names a maker only for a code in its table, otherwise it says so. Do
  not fill the gap from memory.
- "Who pays for what under FOB, CIF, DAP?" -> `incoterms_explain`. Leave `code` out to compare all eleven.
- "What does it cost landed?" -> `landed_cost`. Ask the user for every figure, including duty and tax percentages.
  The tool has no rates and neither do you.
- "Will it be over the axle limit?" -> `axle_load`. Ask for the wheelbase, empty axle weights, payload and where it
  sits. Ask for the legal limit too; none is built in.
- "Will this fit in a container?" -> `shipping_fit`.
- "Convert this torque, power, weight, length or volume" -> `unit_convert`.
- "What HS code is a brake pad?" -> `hs_code_helper`. It gives the heading text only. Say that the importing
  country's tariff decides the final line and that a customs broker confirms it. Give no duty or tax figure.

## Rules

- Report the tool's numbers as they are. Do not round them again or mix in your own.
- If a tool returns an error, read it to the user and ask for the missing value.
- For a truck, a quote or parts help, use the hosted server `https://hsauto.net/mcp` and the `hsauto` skill.
