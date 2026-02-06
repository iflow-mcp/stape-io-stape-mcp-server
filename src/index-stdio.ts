#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { API_APP_EU_STAPE_IO, API_APP_STAPE_IO } from "./constants/api.js";
import { tools } from "./tools/index.js";
import { getPackageVersion } from "./utils/index.js";

// Read environment variables for API key and region
const apiKey = process.env.STAPE_API_KEY || "";
const region = process.env.STAPE_REGION || "US";

const apiBaseUrl = region === "EU" ? API_APP_EU_STAPE_IO : API_APP_STAPE_IO;

// Create server instance
const server = new McpServer({
  name: "stape-mcp-server",
  version: getPackageVersion(),
  websiteUrl: "https://github.com/stape-io/stape-mcp-server",
});

// Register all tools
tools.forEach((register) => {
  // @ts-ignore
  register(server, { props: { apiKey, apiBaseUrl }, env: {} });
});

// Start stdio server
const transport = new StdioServerTransport();
server.connect(transport).catch(console.error);