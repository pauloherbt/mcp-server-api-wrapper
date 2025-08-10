import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import ToolRegistry from "../tools/index.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

const getServer = () => {
    const server = new McpServer({
        name: "MCP API Wrapper",
        version: "1.0.0",
        description: "A wrapper for MCP API",
    });
    
    ToolRegistry.registerTools(server);

    return server;
}

export const requestHandler = async (req, res) => {
  
  try {
    const server = getServer(); 
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    res.on('close', () => {
      console.log('Request closed');
      transport.close();
      server.close();
    });
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error('Error handling MCP request:', error);
    if (!res.headersSent) {
      res.status(500).json({
        jsonrpc: '2.0',
        error: {
          code: -32603,
          message: 'Internal server error',
        },
        id: null,
      });
    }
  }
};