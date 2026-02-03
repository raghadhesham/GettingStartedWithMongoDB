import { Router } from "express";
const logRouter = Router();
import { createCappedLogs } from "../collection/collection.services.js";
import { AddLogs } from "./logs.services.js";
logRouter.post("/capped", createCappedLogs)
logRouter.post("/", AddLogs)
export default logRouter;