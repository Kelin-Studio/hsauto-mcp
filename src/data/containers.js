/**
 * Typical internal and door sizes of general purpose sea containers, in mm.
 * ISO 668 fixes the external size (and the minimum door opening); the internal figures are the typical
 * values makers publish and vary by a few tens of mm, so results are an estimate with a safety margin.
 */
export const CONTAINERS = {
  "20ft": { name: "20 ft standard", length: 5898, width: 2352, height: 2393, door_width: 2340, door_height: 2280 },
  "40ft": { name: "40 ft standard", length: 12032, width: 2352, height: 2393, door_width: 2340, door_height: 2280 },
  "40hc": { name: "40 ft high cube", length: 12032, width: 2352, height: 2698, door_width: 2340, door_height: 2585 },
};
