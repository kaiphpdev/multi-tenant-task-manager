import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";

import validate from "../middlewares/validate.middleware.js";

import { addMemberSchema } from "../validations/projectMember.validation.js";

import {
  create,
  getAll,
  remove,
} from "../controllers/projectMember.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", validate(addMemberSchema), create);

router.get("/:projectId", getAll);

router.delete("/:id", remove);

export default router;
