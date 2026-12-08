# HS Auto: open-source survey for the free local tools

Surveyed 8 Dec 2026 with `gh search repos` (stars, licence key and last push come from the GitHub API).
Firecrawl credits were out that day, so nothing was fetched from the web beyond GitHub.
Rule used: MIT, Apache 2.0, BSD and ISC may be adapted with attribution in `THIRD_PARTY_NOTICES.md`; GPL, AGPL and
LGPL are not copied (reimplement from the public spec); no licence means do not copy.

## VIN decoding

| Repo | What it does | Licence | Stars | Last push | Use |
|---|---|---|---|---|---|
| sunrise-php/vin | VIN decoder for PHP, ISO 3779 | MIT | 88 | 2026-12-04 | Read for structure only. We write our own from the ISO 3779 layout and the public check-digit rule. Nothing copied. |
| opencars/vin-decoder-api | VIN decoding API (Go) | MIT | 44 | 2026-11-30 | Read only. Its data is generic, not Chinese trucks. |
| frankely/vin-decoder | VIN decoder (JS) | MIT | 58 | 2024-04-01 | Stale. Not used. |
| mickeyl/LTSupportAutomotive | iOS OBD2 and VIN library | MIT | 258 | 2024-07-05 | Wrong platform. Not used. |
| evillero/vin_decoder | Flipper Zero decoder | GPL-3.0 | 40 | 2025-02-11 | GPL: not read, not copied. |
| auto-dot-dev/sdk | Auto.dev SDK and MCP (hosted data) | not stated | 4 | 2026-12-03 | Hosted service, needs an account. Competes with the idea, not the "free and local" promise. |
| cardog-ai/mcp-server | Vehicle listings, VIN decode (hosted) | not stated | 1 | 2026-03-21 | Same. |

Decision: write `vin_decode` from the public spec (ISO 3779: WMI 3 chars, VDS 5, check digit position 9, model year
position 10, plant position 11, serial 12 to 17; check digit by the 49 CFR 565 weights; I, O, Q never appear). The WMI
table for Chinese truck makers only holds WMIs that are confirmed from a maker's own published data; anything else
returns "unknown maker" and says so.

## Incoterms and landed cost

| Repo | What it does | Licence | Stars | Last push | Use |
|---|---|---|---|---|---|
| datasets/ICC-Incoterms | Incoterms data package | none stated | 14 | 2026-07-27 | No licence on the repo: not copied. Incoterms 2020 rules are described from the public ICC summary in our own words. |
| codeding-101/COCUDTT | Compare buyer and seller cost over 11 terms (Chinese UI) | Apache-2.0 | 1 | 2026-11-05 | Could be adapted; the logic is plain arithmetic. We rebuild it as `landed_cost` with user-typed rates. |
| AccioWork/incoterms-calculator | Incoterms comparison page | none stated | 2 | 2026-05-26 | Not copied. |
| ekacin/Incoterms2020-Escrow | Hackathon escrow | Apache-2.0 | 1 | 2026-07-19 | Not relevant. |
| Om-Talaviya/claude-trade-skills | Export compliance skills for Claude Code | MIT | 3 | 2026-09-12 | Reference for skill layout only. India GST content is not ours. |

Decision: `incoterms_explain` (who pays and bears risk at each leg for the 11 terms, our own wording from the public ICC
summary) and `landed_cost` (the user types the cost lines and any duty or tax percentages; the tool only adds and
multiplies and says it is arithmetic, not customs advice). No rates are built in.

## HS code helper

| Repo | What it does | Licence | Stars | Last push | Use |
|---|---|---|---|---|---|
| dcd887/hs-code-mcp-server | China HS lookup and tax calculation MCP | MIT | 0 | 2026-10-10 | Bundles duty data: we do not want duty figures. Not used. |
| ShantanuTaro/HS-Code-Lookup-for-Customs | CBP rulings lookup | MIT | 2 | 2026-09-08 | US specific. Not used. |
| 632317117/hs-code-lookup | Parse and validate HS codes with MFN rates | other | 0 | 2026-09-05 | Licence unclear, includes rates. Not used. |

Decision: `hs_code_helper` is a plain lookup of the HS chapter and heading names for vehicle goods (8701 tractors, 8704
goods vehicles, 8708 parts and so on, from the WCO nomenclature headings), with the six-digit structure explained. No
duty rates, no classification advice.

## Truck loads, containers, units

| Repo | What it does | Licence | Stars | Last push | Use |
|---|---|---|---|---|---|
| convert-units/convert-units | Unit conversion library | not recognised by GitHub (check file) | 854 | 2026-12-03 | We need four conversions (torque, power, payload, length). Written directly, no dependency. |
| rehatter/containerLoadingCalculator | Boxes into a sea container | none stated | 4 | 2015-05-25 | Not copied. Container internal sizes are public ISO 668 figures. |
| dongqiai/loadsaver | CBM and container loading | none stated | 0 | 2025-11-24 | Not copied. |

Decision: `axle_load` (payload and axle split from wheelbase and load position, plain statics), `shipping_fit`
(does a vehicle of given size fit a 20 ft, 40 ft or 40 ft high cube container or RoRo deck; ISO 668 internal sizes) and
`unit_convert` (Nm and lb ft, kW and hp in both mechanical and metric, kg and lb, mm and in).

## MCP servers for the same domain

The Official Registry and GitHub show only hosted VIN decoders (Auto.dev, Cardog). No open, local, zero-dependency
trade and truck toolkit was found. That gap is what the HS Auto free tools fill.

## Result

Nothing is copied from any repo above, so `THIRD_PARTY_NOTICES.md` records "no third party code" and lists the public
specs used (ISO 3779, 49 CFR 565, ISO 668, ICC Incoterms 2020 summary, WCO headings) with the wording rule.
Candidates to adapt later if a tool outgrows plain arithmetic: COCUDTT (Apache-2.0).
