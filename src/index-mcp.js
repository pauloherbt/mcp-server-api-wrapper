import express from 'express';
import mcpRouter from './infra/routes/mcp';

const app = express();

app.use('/mcp', mcpRouter);

app.listen(4000, () => {
    console.log('MCP Server is running on port 4000');
});
