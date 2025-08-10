# API WRAPPER MCP SERVER

This project consists in an api to manage tasks (CRUD) built with DDD + Command factory pattern.  
Also have a MCP Server exposing all task operations by tools concept, enabling to LLMs execute them.

## How to use:

To run api:  
``npm run start``  

To run mcp server  
``npm run start:mcp``  

Once you have mcp server running local, just connect to it in your client by: 
```json
{
  "mcpServers": {
    "my-server": {
      "command": "npx mcp-remote",
      "args": ["http://localhost:4000"]
    }
  }
}
```

## Tools

- Node
- Model Context Protocol
- Express
