import { CONTAINERS } from "../data/containers.js";
import { num, ToolError } from "../lib.js";

/**
 * Does an item fit through the door and inside a general purpose container, and how many go in one?
 * Counts use floor packing in a single layer on the floor (the item may be turned 90 degrees), with
 * extra layers only when the user says the item can be stacked. Sizes come from `data/containers.js`.
 */
export function shippingFit(a) {
  const item = { l: num(a, "length_mm", { min: 1 }), w: num(a, "width_mm", { min: 1 }), h: num(a, "height_mm", { min: 1 }) };
  const quantity = Math.max(1, Math.floor(num(a, "quantity", { min: 1, optional: true }) ?? 1));
  const margin = num(a, "margin_mm", { min: 0, max: 500, optional: true }) ?? 50;
  const stackable = a.stackable === true;

  const results = Object.entries(CONTAINERS).map(([id, c]) => {
    const iw = c.width - margin;
    const ih = c.height - margin;
    const il = c.length - margin;
    const through = item.w <= c.door_width - margin && item.h <= c.door_height - margin;
    const fitsOne = item.l <= il && item.w <= iw && item.h <= ih && through;
    /* Floor packing, item as given or turned 90 degrees; the better of the two. */
    const along = (len, wid) => (len <= il && wid <= iw ? Math.floor(il / len) * Math.floor(iw / wid) : 0);
    const perLayer = Math.max(along(item.l, item.w), along(item.w, item.l));
    const layers = stackable ? Math.max(1, Math.floor(ih / item.h)) : 1;
    const perContainer = fitsOne ? perLayer * layers : 0;
    const why = [];
    if (item.h > ih) why.push(`height ${item.h} mm is over the usable ${ih} mm inside`);
    if (item.w > c.door_width - margin) why.push(`width ${item.w} mm is over the usable door width ${c.door_width - margin} mm`);
    if (item.h > c.door_height - margin) why.push(`height ${item.h} mm is over the usable door height ${c.door_height - margin} mm`);
    if (item.l > il && item.w > il) why.push(`length ${item.l} mm is over the usable ${il} mm inside`);
    return {
      container: id,
      name: c.name,
      fits_one: fitsOne,
      per_container: perContainer,
      containers_needed: perContainer ? Math.ceil(quantity / perContainer) : null,
      ...(fitsOne ? {} : { reasons: why.length ? why : ["does not fit with this margin"] }),
    };
  });

  const options = results.filter((r) => r.fits_one).sort((x, y) => x.containers_needed - y.containers_needed);
  return {
    item_mm: { length: item.l, width: item.w, height: item.h },
    quantity,
    margin_mm: margin,
    stackable,
    containers: results,
    suggestion: options.length ? `${options[0].name}: ${options[0].containers_needed} container(s)` : "No standard container takes this item as given. Ask about open top, flat rack or roll-on roll-off shipping.",
    note: "Typical internal sizes (ISO 668 fixes the outside size, makers' inside sizes vary). Weight limits are not checked. Confirm with your forwarder.",
  };
}

export default {
  name: "shipping_fit",
  title: "Check if cargo fits a container",
  description:
    "Check whether an item (truck cab, engine, pallet, crate) fits through the door and inside a 20 ft, 40 ft or 40 ft high cube container, and how many fit in one. Uses typical internal sizes with a margin you can change. Weight is not checked. Runs locally.",
  inputSchema: {
    type: "object",
    properties: {
      length_mm: { type: "number", description: "Item length, mm." },
      width_mm: { type: "number", description: "Item width, mm." },
      height_mm: { type: "number", description: "Item height, mm." },
      quantity: { type: "integer", description: "How many items. Default 1." },
      margin_mm: { type: "number", description: "Clearance kept on every side, mm. Default 50." },
      stackable: { type: "boolean", description: "Whether items may be stacked. Default false." },
    },
    required: ["length_mm", "width_mm", "height_mm"],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  run(args) {
    if (!args || typeof args !== "object") throw new ToolError("Arguments are required.");
    return shippingFit(args);
  },
};
