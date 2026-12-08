/**
 * World Manufacturer Identifier (first three VIN characters) for makers we are sure of.
 * An entry is added only when the code is confirmed by a public source; any other code is
 * reported as "not in this table" rather than guessed. Add rows here, nowhere else.
 */
export const WMI = {
  LFW: "FAW Jiefang",
  LFB: "FAW (buses)",
  LFT: "FAW (trailers)",
  LGB: "Dongfeng Motor",
  LJC: "JAC",
  LZG: "Shaanxi Automobile Group",
};

/** Region of the first VIN character (ISO 3779 allocation by range). */
export const REGIONS = [
  ["A", "H", "Africa"],
  ["J", "R", "Asia"],
  ["S", "Z", "Europe"],
  ["1", "5", "North America"],
  ["6", "7", "Oceania"],
  ["8", "9", "South America"],
];

/** Country for the first two characters, only where we are sure. L = China is allocated as a whole. */
export const COUNTRIES = { L: "China" };
