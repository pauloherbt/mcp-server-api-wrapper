import express from 'express';
import { requestHandler } from '../../mcp/handlers/mcp-request';

const router = express.Router();

router.post('/', requestHandler);

export default router;