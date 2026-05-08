import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";

import {
  getLogs,
} from "../controllers/activityLog.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getLogs);

export default router;