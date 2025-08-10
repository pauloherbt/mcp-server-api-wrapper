import express from "express";
import { handler } from "../../handlers/http";
import GetUserFactory from "../../factories/get-user";

const router = express.Router();

router.get("/", handler(new GetUserFactory()));

export default router;
