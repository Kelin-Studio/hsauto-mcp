---
name: parts-quote-brief
description: Prepare a parts quote request for Foton, Dongfeng Chenglong or Yuchai engine parts from HS Auto: identify the part from the engine plate, VIN and old part number, collect photos and quantities, pick the grade, and write the parts list for the quote. Use when a user needs spare parts for a Chinese truck or engine and wants the supplier to confirm fitment.
---

# Parts quote brief

HS Auto quotes parts from what the buyer sends: a part number, photos, the VIN or the engine plate. There is no part number lookup, so the work is to collect those details well.

## 1. Identify the truck and engine

- Foton Auman, Aumark or Tunland, or Dongfeng Chenglong (H7, H5, M3): ask for the model and year, and the VIN from the chassis plate or the registration papers.
- Engine parts: ask for a photo of the engine plate. The model code starts with the family (YC6, YC4 and so on) and the serial number identifies the build. A photo is safer than typing, because one wrong letter can mean a wrong part.
- Clutch and gearbox parts: ask for the gearbox plate.

Call `search_parts_guides` with the system (for example "brake pads", "turbocharger", "filters") or the truck or engine family, and read its "What to send", "Fitment" and "Wear signs" sections for that category. Use them to ask the buyer the right follow-up questions.

## 2. Build the parts list

One line per part, in this form:

`<part number exactly as printed, or a description> | <quantity> | <grade wanted, if any> | <note>`

- Copy part numbers exactly as printed, with every hyphen and letter. One part can carry several numbers: the maker's, the factory's and a cross reference. Say which is which if more than one is printed.
- Ask for photos of the old part from two angles, with a ruler or a hand for scale, and the plate or VIN.
- Grades: maker brand, OEM source or aftermarket. HS Auto states the grade on every quote line. For brakes, steering, fuel system and engine internals the site recommends OEM source or better. Do not promise a grade the buyer has not asked for.
- Many parts in one request is better: one shipment of many lines usually costs less in freight per part.
- Ask how soon the parts are needed. Urgent small parts can go by air, heavy ones by sea.
- Ask for the destination country and port.

## 3. Send it

Put the list in `parts`, the truck or engine in `model`, and the port in `port`, then call `request_quote` with `kind` set to `parts`. First show the request with `dry_run` true. Send with `consent` true only after the buyer says yes. HS Auto confirms fitment and the grade before the buyer pays, and replies by email or WhatsApp within one working day.

Never state a part price. Tell the buyer the quote comes back with the grade, packing, route, lead time and validity on every line.
