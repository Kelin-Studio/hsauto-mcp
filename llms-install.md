# HS Auto MCP: install for Cline and other agents

HS Auto is a remote MCP server. There is nothing to clone, build or install, and no API key.

Add this to the Cline MCP settings (`cline_mcp_settings.json`):

```json
{
  "mcpServers": {
    "hsauto": {
      "url": "https://hsauto.net/mcp",
      "type": "streamableHttp"
    }
  }
}
```

Tools: `search_trucks`, `get_truck_model`, `compare_trucks`, `search_parts_guides`, `get_export_info`, `verify_company` (all read-only) and `request_quote` (sends a quote request to HS Auto's sales team, only after the buyer agrees).

Every tool takes `lang`: en, zh, vi, th, id, ms, tl, sw, ar, bn, ru, my.

Check it works: ask "Which Dongfeng Chenglong tractor heads are available with LNG engines?" The answer should list models such as the Chenglong H7 and H5V tractors with a page link each.
