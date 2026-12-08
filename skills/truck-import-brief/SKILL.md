---
name: truck-import-brief
description: Write an importer's brief for buying a new Chinese truck from HS Auto: the job, drive side, emission standard, body, engine and fuel, destination port, documents and pre-shipment inspection, then shortlist models and prepare the quote request. Use when a user is starting to import a truck from China and does not yet know what to ask for.
---

# Importer's brief for a new Chinese truck

Goal: turn "I need a truck from China" into a one-page brief and a shortlist, so the first quote already fits.

## 1. Ask what is missing

Ask only for what the user has not said. One short message, not a form.

- The job: what is carried, how heavy (gross weight and payload), over what roads (highway, quarry, site, city).
- Truck type: tractor head, dump truck, cargo truck, mixer, light truck or electric.
- Quantity.
- Drive side of the destination country. Left-hand drive is standard; right-hand drive is built to order and takes longer.
- Emission standard the market needs, and fuel: diesel, LNG or electric.
- Body: tipper size, box length, mixer drum size, fifth wheel.
- Destination port and country, and the date the truck is needed.
- Any engine or gearbox the buyer already runs and wants to match.

## 2. Shortlist

1. `search_trucks` with the job translated into filters (category, drive layout, fuel, horsepower). Show at most three models.
2. `get_truck_model` for each: read the versions table and the specification, and note the availability: in stock or built to order.
3. `compare_trucks` when two models are close.
4. `get_export_info` with the country and topic `shipping`, then `documents`, for ports, lead times and the papers that travel with the truck.

## 3. The brief

Write it in this order, in the buyer's language:

1. The job and the roads.
2. Shortlisted models with their page links, and why each fits.
3. Drive side, emission standard, fuel, body and options to confirm with the seller.
4. Destination port, shipping method (RoRo or flat rack for trucks) and the shipping term to ask for (FOB or CIF).
5. Documents to ask for: commercial invoice, packing list, bill of lading, the truck's chassis and engine numbers and the maker's certificate, plus anything the buyer's customs broker or bank lists.
6. Checks before shipment: the truck is inspected at HS Auto's Chongqing service centre; ask for photos and the inspection result.
7. Payment as HS Auto states it: T/T with a 30 percent deposit and the balance before shipment, or a letter of credit at sight.
8. Questions for the seller that the pages do not answer.

## 4. Send it

Offer `request_quote` with the model, quantity, port and the brief as `message`. First show the request with `dry_run` true. Send with `consent` true only after the buyer says yes.

Never quote or estimate a price, duty or tax. Before the buyer pays, point them to `verify_company` and remind them to check the credit code on a company registry.
