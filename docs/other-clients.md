# HS Auto in Cline and other MCP apps

Any app that supports remote MCP servers over Streamable HTTP can connect:

- Server URL: `https://hsauto.net/mcp`
- Authentication: none
- Transport: Streamable HTTP (stateless JSON, no SSE stream)

Cline: ask it to install the server and point it at [llms-install.md](../llms-install.md).

Apps that only run local stdio servers can bridge the address with `npx mcp-remote https://hsauto.net/mcp`.
