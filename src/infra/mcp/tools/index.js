import { z } from "zod";
import GetUsersFactory from "../../factories/get-user";

export default class ToolRegistry {
  static #getTools() {
    return [
      {
        description: "Get all users",
        title: "Get Users",
        inputSchema: {
          id: z.number(),
        },
        Factory: GetUsersFactory,
      },
    ];
  }

  static #toolAdapter = (Factory) => async (args) => {
    const command = new Factory().create();
    try {
      const result = await command.execute(args);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (e) {
      return {
        content: [
          {
            type: "text",
            text: `Error: ${e.message} + \nStack: ${e.stack}`,
            isError: true,
          },
        ],
      };
    }
  };

  /**
   *
   * @param {import("@modelcontextprotocol/sdk/server/mcp.js").McpServer} server
   */
  static registerTools(server) {
    this.#getTools().forEach(({ description, inputSchema, title, Factory }) => {
      server.tool(title, description, inputSchema, this.#toolAdapter(Factory));
    });
  }
}
