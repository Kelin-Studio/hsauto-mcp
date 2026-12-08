# Third party notices

HS Auto MCP contains no code copied from any other project. Everything under `src/`, `skills/` and `tests/` is written
for this repository and released under the MIT licence in `LICENSE`.

The free local tools are written from public standards and plain arithmetic. Where a standard fixes a rule, the tool
follows the rule and the source is named here. The wording of each tool description is our own.

| Tool | Public source followed | What is ours |
|---|---|---|
| `vin_decode` | ISO 3779 (VIN structure), the check digit method published in 49 CFR 565 | Code, tests and the maker table |
| `incoterms_explain` | The public ICC summary of Incoterms 2020 (which party arranges and pays each leg, where risk passes) | Wording and structure |
| `landed_cost` | Plain addition and percentage arithmetic | Code and tests. Rates are always typed by the user. |
| `axle_load` | Static equilibrium of a loaded vehicle (moments about an axle) | Code and tests |
| `shipping_fit` | ISO 668 internal container dimensions, public vehicle dimension conventions | Code and tests |
| `unit_convert` | SI and customary unit definitions | Code and tests |
| `hs_code_helper` | WCO Harmonized System chapter and heading titles | Selection of vehicle headings and wording |

## Projects looked at and not copied

The survey is in `docs/oss-survey.md`. Licences were checked on 8 Dec 2026. Nothing from these projects is included:

- sunrise-php/vin, opencars/vin-decoder-api, frankely/vin-decoder (MIT): read for structure, not copied.
- datasets/ICC-Incoterms (no licence stated): not copied.
- codeding-101/COCUDTT (Apache-2.0): not copied. If code from it is added later, its licence text and a note of what
  changed will be added here.
- Projects under GPL, AGPL or LGPL, and projects with no licence: not read and not copied.

## Trademarks

"Incoterms" is a trademark of the International Chamber of Commerce. HS Auto is not affiliated with the ICC. Truck maker
names in the VIN table identify the maker of a vehicle and do not imply any partnership.
