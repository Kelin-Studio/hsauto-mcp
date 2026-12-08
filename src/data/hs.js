/**
 * Harmonized System headings for trucks and truck parts (WCO nomenclature, HS 2022 edition).
 * Headings and the subheadings listed here are public WCO text, reworded short. No duty, tax or
 * customs figures live here, and none should be added. National tariff lines go beyond six digits
 * and differ by country, so every answer points the reader to their own tariff.
 * Add rows here, nowhere else. `words` are the search terms a person might type.
 */
export const HS = [
  { code: "8701", text: "Tractors (road tractors for semi-trailers, agricultural tractors)", words: ["tractor", "tractor head", "prime mover", "semi trailer tractor", "road tractor"] },
  { code: "8702", text: "Motor vehicles for ten or more persons, driver included (buses, coaches)", words: ["bus", "coach", "minibus", "passenger"] },
  { code: "8703", text: "Motor cars and other vehicles mainly for carrying persons", words: ["car", "suv", "pickup passenger", "van passenger"] },
  { code: "8704", text: "Motor vehicles for carrying goods (lorries, trucks, dump trucks, pickups)", words: ["truck", "lorry", "cargo", "dump", "tipper", "pickup", "van", "light truck", "heavy truck", "goods vehicle"] },
  { code: "8704.10", text: "Dumpers designed for off-highway use", words: ["dumper", "off highway", "mining truck", "rigid dump"] },
  { code: "8704.21", text: "Goods vehicles, diesel, gross vehicle weight 5 tonnes or less", words: ["diesel", "light truck", "5 tonne", "small truck"] },
  { code: "8704.22", text: "Goods vehicles, diesel, gross vehicle weight over 5 and up to 20 tonnes", words: ["diesel", "medium truck", "10 tonne", "15 tonne", "rigid truck"] },
  { code: "8704.23", text: "Goods vehicles, diesel, gross vehicle weight over 20 tonnes", words: ["diesel", "heavy truck", "25 tonne", "31 tonne", "6x4", "8x4"] },
  { code: "8704.31", text: "Goods vehicles, spark-ignition (petrol), gross vehicle weight 5 tonnes or less", words: ["petrol", "gasoline", "light truck"] },
  { code: "8704.32", text: "Goods vehicles, spark-ignition (petrol), gross vehicle weight over 5 tonnes", words: ["petrol", "gasoline", "medium truck"] },
  { code: "8704.90", text: "Other goods vehicles", words: ["other truck", "electric truck", "hybrid truck"] },
  { code: "8705", text: "Special-purpose motor vehicles (crane lorries, concrete mixers, fire engines, workshop vehicles)", words: ["crane truck", "mixer", "concrete mixer", "fire truck", "tanker special", "special purpose", "sweeper", "workshop vehicle"] },
  { code: "8706", text: "Chassis fitted with engines, for the vehicles of 8701 to 8705", words: ["chassis", "cab chassis", "bare chassis"] },
  { code: "8707", text: "Bodies, cabs included, for the vehicles of 8701 to 8705", words: ["cab", "body", "truck body", "cabin"] },
  { code: "8708", text: "Parts and accessories of the vehicles of 8701 to 8705", words: ["parts", "spare parts", "accessories", "truck parts"] },
  { code: "8708.10", text: "Bumpers and parts", words: ["bumper"] },
  { code: "8708.29", text: "Other body parts and accessories (doors, panels, mudguards, cab parts)", words: ["door", "panel", "mudguard", "fender", "grille", "cab part", "body part"] },
  { code: "8708.30", text: "Brakes and servo-brakes, and parts", words: ["brake", "brake pad", "brake shoe", "brake drum", "brake disc", "air brake", "brake chamber"] },
  { code: "8708.40", text: "Gear boxes and parts", words: ["gearbox", "gear box", "transmission", "gear"] },
  { code: "8708.50", text: "Drive axles with differential, and non-driving axles, and parts", words: ["axle", "drive axle", "differential", "rear axle", "front axle", "axle shaft", "half shaft"] },
  { code: "8708.70", text: "Road wheels and parts and accessories", words: ["wheel", "rim", "wheel hub", "road wheel", "steel wheel"] },
  { code: "8708.80", text: "Suspension systems and parts (shock absorbers, leaf springs)", words: ["suspension", "shock absorber", "leaf spring", "spring", "air spring", "stabiliser", "stabilizer"] },
  { code: "8708.91", text: "Radiators and parts", words: ["radiator", "cooling", "intercooler"] },
  { code: "8708.92", text: "Silencers and exhaust pipes, and parts", words: ["silencer", "muffler", "exhaust", "exhaust pipe"] },
  { code: "8708.93", text: "Clutches and parts", words: ["clutch", "clutch plate", "clutch cover", "clutch disc", "release bearing"] },
  { code: "8708.94", text: "Steering wheels, steering columns and steering boxes, and parts", words: ["steering", "steering wheel", "steering box", "steering column", "tie rod"] },
  { code: "8708.99", text: "Other parts and accessories of motor vehicles", words: ["other parts", "propeller shaft", "cardan shaft", "universal joint", "bracket"] },
  { code: "8709", text: "Self-propelled works trucks for short-distance transport (forklifts excluded, see 8427)", words: ["works truck", "platform truck", "tow tractor"] },
  { code: "8716", text: "Trailers and semi-trailers, and other vehicles not mechanically propelled", words: ["trailer", "semi trailer", "semitrailer", "flatbed trailer", "tipping trailer", "tank trailer"] },
  { code: "8408.20", text: "Compression-ignition (diesel) engines for the vehicles of chapter 87", words: ["engine", "diesel engine", "yuchai", "cummins", "weichai", "engine assembly"] },
  { code: "8409.99", text: "Parts for compression-ignition engines and other engines (pistons, liners, valves, heads)", words: ["piston", "cylinder liner", "liner", "cylinder head", "valve", "gasket", "turbocharger", "engine part", "crankshaft", "camshaft"] },
  { code: "4011.20", text: "New pneumatic rubber tyres for buses or lorries", words: ["tyre", "tire", "truck tyre", "truck tire", "radial tyre"] },
  { code: "8421.23", text: "Oil or petrol filters for internal combustion engines", words: ["oil filter", "fuel filter", "filter"] },
  { code: "8421.31", text: "Intake air filters for internal combustion engines", words: ["air filter", "intake filter"] },
  { code: "8507.10", text: "Lead-acid accumulators of a kind used for starting piston engines", words: ["battery", "starter battery", "lead acid"] },
  { code: "8511", text: "Electrical ignition or starting equipment for engines, generators and cut-outs (starters, alternators)", words: ["starter", "starter motor", "alternator", "generator", "glow plug"] },
  { code: "8512", text: "Electrical lighting, signalling and windscreen-wiping equipment for vehicles", words: ["headlight", "headlamp", "tail light", "lamp", "light", "wiper", "horn", "indicator"] },
  { code: "8483", text: "Transmission shafts, bearing housings, gears and gearing, clutches and shaft couplings", words: ["shaft", "bearing housing", "coupling", "flywheel"] },
];

export const HS_NOTE =
  "Headings from the WCO Harmonized System, for orientation only. The code that applies is set by the tariff of the importing country, which goes beyond six digits. No duty or tax figures are given. Confirm the exact line with your customs broker.";
