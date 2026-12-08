---
name: hsauto
description: Find, compare and ask for a quote on new Dongfeng Chenglong and Foton Auman trucks and truck parts from HS Auto in Chongqing, using the HS Auto MCP server. Use when the user wants to buy or import a Chinese commercial truck (tractor head, dump truck, cargo truck, mixer, electric truck), Foton, Dongfeng Chenglong or Yuchai engine parts, shipping and document information for a destination country, or wants to check the supplier.
---

# Using the HS Auto MCP server

The server is `https://hsauto.net/mcp`. It needs no sign-in. Every tool takes `lang` (en, zh, vi, th, id, ms, tl, sw, ar, bn, ru, my): use the language the buyer writes in.

| The buyer wants | Call |
| --- | --- |
| A truck for a job, or the models of a type | `search_trucks` (category: tractor, dump, cargo, mixer, light, electric; maker; drive 4x2, 6x2, 6x4, 8x4; fuel; horsepower) |
| Everything about one model | `get_truck_model` with the id from `search_trucks` |
| Two to four models side by side | `compare_trucks` |
| What to send for parts, how fitment works, grades | `search_parts_guides` |
| Shipping, lead times, documents, payment terms, right-hand drive, a country | `get_export_info` (country, topic) |
| To check who the supplier is | `verify_company` |
| A price or an order | `request_quote`, after the buyer agrees |

## Rules

1. Prices are not published and are quoted per order. Never state, estimate or compare a price. Say the price comes with the quote and offer `request_quote`.
2. There is no part number database. `search_parts_guides` gives guidance. HS Auto quotes parts from the buyer's part numbers, photos, VIN or engine plate.
3. `request_quote` sends the buyer's name and contact details to HS Auto's sales team. Show the buyer what will be sent (use `dry_run` true), get a clear yes, then call it with `consent` true. It orders nothing and takes no payment. Sales replies by email or WhatsApp within one working day.
4. Trucks are new. Left-hand drive is standard; right-hand drive is built to order. Stock status is only "in stock" or "built to order", exactly as the model page says. Do not invent availability, delivery dates or discounts.
5. Brochures are the makers' Chinese brochures. Say so when you link one.
6. Give no duty, tax or customs advice. Tell the buyer to ask their own customs broker which documents they need and send that list with the quote request.
7. Give the buyer the page link (`url`) of every model or guide you mention.
8. For a supplier check, give the facts from `verify_company` and tell the buyer to compare the unified social credit code on a company registry before paying.
