---
name: get-started
description: Find new Dongfeng Chenglong and Foton Auman trucks and truck parts from HS Auto and ask for a quote. Use when the user wants to buy or import a Chinese truck, needs Foton, Dongfeng or Yuchai parts, or asks about shipping, documents or the supplier.
---

# Finding a truck or part with HS Auto

1. For a truck, call `search_trucks` with the type, drive layout, fuel or power the user wants, then `get_truck_model` for the models that fit, and `compare_trucks` for two to four.
2. For parts, call `search_parts_guides` and tell the user what to send: the part number, photos, the VIN or the engine plate.
3. For shipping, documents, payment terms or a country, call `get_export_info`.
4. To check who HS Auto is, call `verify_company`.

Prices are quoted per order and are never listed: do not state or estimate one. To get a quote, ask the user first, show the request with `dry_run` true, then call `request_quote` with `consent` true once they agree. It orders nothing and takes no payment; HS Auto replies by email or WhatsApp within one working day.

Always give the user the page link of every model or guide you mention.
