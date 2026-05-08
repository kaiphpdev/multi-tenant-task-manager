import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";

import uploadMiddleware from "../middlewares/upload.middleware.js";

import {
  upload,
  getAll,
  remove,
} from "../controllers/attachment.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", uploadMiddleware.single("file"), upload);

router.get("/:taskId", getAll);

router.delete("/:id", remove);

export default router;
