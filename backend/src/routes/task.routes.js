import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";

import validate from "../middlewares/validate.middleware.js";

import {
  createTaskSchema,
  updateTaskSchema,
} from "../validations/task.validation.js";

import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../controllers/task.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", validate(createTaskSchema), create);

router.get("/", getAll);

router.get("/:id", getOne);

router.put("/:id", validate(updateTaskSchema), update);

router.delete("/:id", remove);

export default router;
