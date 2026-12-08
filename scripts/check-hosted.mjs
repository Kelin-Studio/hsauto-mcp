#!/usr/bin/env node
// Smoke test for the hosted HS Auto MCP server. Read-only: request_quote is only ever called with dry_run true.
// Usage: node scripts/check-hosted.mjs [base url, default https://hsauto.net]
// Exits 1 if any check fails.

const BASE = (process.argv[2] ?? "https://hsauto.net").replace(/\/$/, "");
const LANGS = ["en", "zh", "vi", "th", "id", "ms", "tl", "sw", "ar", "bn", "ru", "my"];
const EXPECTED_TOOLS = ["search_trucks", "get_truck_model", "compare_trucks", "search_parts_guides", "get_export_info", "verify_company", "request_quote"];

let failures = 0;
let nextId = 1;
const check = (ok, label, detail = "") => {
  if (!ok) failures += 1;
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${!ok && detail ? `\n      ${detail}` : ""}`);
};

async function rpc(method, params) {
  const res = await fetch(`${BASE}/mcp`, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method, params }),
  });
  return { status: res.status, body: await res.json().catch(() => null) };
}

async function call(name, args) {
  const { body } = await rpc("tools/call", { name, arguments: args });
  const result = body?.result;
  return { result, isError: result?.isError === true, data: result?.structuredContent, text: result?.content?.[0]?.text ?? "" };
}

const init = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "hsauto-check", version: "1" } });
check(init.status === 200 && init.body?.result?.serverInfo?.name, "initialize answers with a server name", JSON.stringify(init.body));

const list = await rpc("tools/list", {});
const tools = list.body?.result?.tools ?? [];
check(EXPECTED_TOOLS.every((t) => tools.some((x) => x.name === t)) && tools.length === EXPECTED_TOOLS.length, "tools/list has exactly the 7 hosted tools", tools.map((t) => t.name).join(", "));
for (const t of tools) {
  const a = t.annotations ?? {};
  const write = t.name === "request_quote";
  check(
    typeof t.title === "string" && a.readOnlyHint === !write && a.destructiveHint === false && typeof a.idempotentHint === "boolean" && typeof a.openWorldHint === "boolean",
    `${t.name}: title and annotations are set (${write ? "write" : "read-only"})`,
    JSON.stringify(a),
  );
}

const get = await fetch(`${BASE}/mcp`);
check(get.status === 405, "GET /mcp answers 405 (stateless server)", String(get.status));

const search = await call("search_trucks", { query: "tractor", limit: 5 });
check(!search.isError && search.data?.total > 0 && search.data.trucks.every((t) => t.url?.startsWith("https://")), "search_trucks finds tractors with page links", search.text.slice(0, 200));
const firstId = search.data?.trucks?.[0]?.id;
const secondId = search.data?.trucks?.[1]?.id;
check(!(await call("search_trucks", { fuel: "lng", maker: "chenglong" })).isError, "search_trucks filters by fuel and maker");

if (firstId) {
  const model = await call("get_truck_model", { model: firstId });
  check(!model.isError && model.data?.id === firstId && model.data?.url, "get_truck_model returns one model in full", model.text.slice(0, 200));
}
if (firstId && secondId) {
  const cmp = await call("compare_trucks", { models: [firstId, secondId] });
  check(!cmp.isError && cmp.data?.models?.length === 2 && cmp.data?.rows?.length > 0, "compare_trucks puts two models side by side", cmp.text.slice(0, 200));
}
check((await call("get_truck_model", { model: "no-such-truck-xyz" })).isError, "get_truck_model reports an unknown model as a tool error");
check((await call("compare_trucks", { models: [firstId] })).isError || (await rpc("tools/call", { name: "compare_trucks", arguments: { models: [firstId] } })).body?.error, "compare_trucks rejects fewer than two models");

const guides = await call("search_parts_guides", { query: "brake" });
check(!guides.isError && guides.data?.total > 0, "search_parts_guides finds the brake guide", guides.text.slice(0, 200));
const exportInfo = await call("get_export_info", { country: "Ghana", topic: "overview" });
check(!exportInfo.isError && exportInfo.text.length > 50, "get_export_info answers for Ghana", exportInfo.text.slice(0, 200));
const company = await call("verify_company", {});
check(!company.isError && company.data?.unified_social_credit_code && company.data?.legal_name?.en, "verify_company returns the published company facts", company.text.slice(0, 200));

for (const lang of LANGS) {
  const s = await call("search_trucks", { query: "tractor", lang, limit: 2 });
  const g = await call("search_parts_guides", { query: "brake", lang, limit: 1 });
  const e = await call("get_export_info", { lang });
  const v = await call("verify_company", { lang });
  check(!s.isError && !g.isError && !e.isError && !v.isError && s.data?.total > 0, `lang ${lang}: four tools answer`, [s, g, e, v].filter((x) => x.isError).map((x) => x.text.slice(0, 120)).join(" | "));
}
const fallback = await call("get_export_info", { lang: "xx" });
check(!fallback.isError && fallback.data?.language === "en", "an unknown lang falls back to English", fallback.text.slice(0, 120));

const dry = await call("request_quote", { kind: "truck", name: "TEST DO NOT ANSWER (MCP check)", email: "test@example.invalid", country: "Ghana", model: firstId, message: "TEST DO NOT ANSWER (MCP check)", dry_run: true });
check(!dry.isError && dry.data?.sent === false && dry.data?.dry_run === true, "request_quote dry_run sends nothing", dry.text.slice(0, 200));
const noConsent = await call("request_quote", { name: "TEST DO NOT ANSWER (MCP check)", email: "test@example.invalid" });
check(noConsent.isError && noConsent.data?.sent === false, "request_quote without consent sends nothing", noConsent.text.slice(0, 200));

console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
