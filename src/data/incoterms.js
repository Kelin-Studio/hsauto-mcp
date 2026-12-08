/**
 * Incoterms 2020 in our own words: the point where the seller's job ends, where risk passes to the buyer,
 * and which party arranges and pays each leg. Written from the public ICC summary of the eleven rules.
 * "Incoterms" is a trademark of the International Chamber of Commerce.
 *
 * Legs, in order: export clearance, main carriage (the long sea, air or road leg), insurance, import clearance.
 * Values: "seller", "buyer" or "none" (nobody is required to arrange it).
 */
export const INCOTERMS = {
  EXW: { name: "Ex Works", modes: "any", risk_passes: "when the goods are placed at the buyer's disposal at the seller's premises, not loaded", export_clearance: "buyer", main_carriage: "buyer", insurance: "none", import_clearance: "buyer", note: "The seller does the least. The buyer even handles export clearance and loading, so FCA is often better." },
  FCA: { name: "Free Carrier", modes: "any", risk_passes: "when the goods are handed to the carrier named by the buyer at the agreed place", export_clearance: "seller", main_carriage: "buyer", insurance: "none", import_clearance: "buyer", note: "If the place is the seller's premises, the seller loads. Elsewhere the buyer's carrier unloads." },
  CPT: { name: "Carriage Paid To", modes: "any", risk_passes: "when the goods are handed to the first carrier, even though the seller pays for the carriage to the named place", export_clearance: "seller", main_carriage: "seller", insurance: "none", import_clearance: "buyer", note: "Cost and risk pass at different points." },
  CIP: { name: "Carriage and Insurance Paid To", modes: "any", risk_passes: "when the goods are handed to the first carrier", export_clearance: "seller", main_carriage: "seller", insurance: "seller", import_clearance: "buyer", note: "The seller buys insurance for the buyer (all risks cover under the 2020 rules)." },
  DAP: { name: "Delivered at Place", modes: "any", risk_passes: "when the goods are ready for unloading at the named place of destination", export_clearance: "seller", main_carriage: "seller", insurance: "none", import_clearance: "buyer", note: "The buyer unloads and clears import." },
  DPU: { name: "Delivered at Place Unloaded", modes: "any", risk_passes: "when the goods are unloaded at the named place of destination", export_clearance: "seller", main_carriage: "seller", insurance: "none", import_clearance: "buyer", note: "The only rule where the seller unloads." },
  DDP: { name: "Delivered Duty Paid", modes: "any", risk_passes: "when the goods are ready for unloading at the named place, import cleared", export_clearance: "seller", main_carriage: "seller", insurance: "none", import_clearance: "seller", note: "The seller does the most, including import clearance at destination." },
  FAS: { name: "Free Alongside Ship", modes: "sea and inland waterway", risk_passes: "when the goods are placed alongside the ship at the named port of shipment", export_clearance: "seller", main_carriage: "buyer", insurance: "none", import_clearance: "buyer", note: "Not suited to containers or vehicles driven on board, use FCA." },
  FOB: { name: "Free On Board", modes: "sea and inland waterway", risk_passes: "when the goods are on board the ship at the named port of shipment", export_clearance: "seller", main_carriage: "buyer", insurance: "none", import_clearance: "buyer", note: "Common for bulk cargo. For containers and RoRo vehicles handed over at a terminal, FCA fits better." },
  CFR: { name: "Cost and Freight", modes: "sea and inland waterway", risk_passes: "when the goods are on board the ship at the port of shipment", export_clearance: "seller", main_carriage: "seller", insurance: "none", import_clearance: "buyer", note: "The seller pays the freight to the destination port, but risk has already passed at loading." },
  CIF: { name: "Cost, Insurance and Freight", modes: "sea and inland waterway", risk_passes: "when the goods are on board the ship at the port of shipment", export_clearance: "seller", main_carriage: "seller", insurance: "seller", import_clearance: "buyer", note: "The seller buys minimum cover (Institute Cargo Clauses C) for the buyer." },
};
