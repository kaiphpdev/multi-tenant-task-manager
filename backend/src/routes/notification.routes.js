import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";

import {
  getNotifications,
  markAsRead,
} from "../controllers/notification.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getNotifications);

router.put("/:id/read", markAsRead);

export default router;
