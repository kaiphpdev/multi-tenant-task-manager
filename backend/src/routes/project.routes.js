import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";

import validate from "../middlewares/validate.middleware.js";

import {
  createProjectSchema,
  updateProjectSchema,
} from "../validations/project.validation.js";

import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../controllers/project.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", validate(createProjectSchema), create);

router.get("/", getAll);

router.get("/:id", getOne);

router.put("/:id", validate(updateProjectSchema), update);

router.delete("/:id", remove);

export default router;
