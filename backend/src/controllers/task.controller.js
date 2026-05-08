import asyncHandler from "../utils/asyncHandler.js";

import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from "../services/task.service.js";

const create = asyncHandler(async (req, res) => {
  const data = await createTask(req.body, req.user);

  res.status(201).json({
    success: true,
    data,
  });
});

const getAll = asyncHandler(async (req, res) => {
  const data = await getTasks(req.query, req.user);

  res.json({
    success: true,
    data,
  });
});

const getOne = asyncHandler(async (req, res) => {
  const data = await getTaskById(req.params.id, req.user);

  res.json({
    success: true,
    data,
  });
});

const update = asyncHandler(async (req, res) => {
  const data = await updateTask(req.params.id, req.body, req.user);

  res.json({
    success: true,
    data,
  });
});

const remove = asyncHandler(async (req, res) => {
  const data = await deleteTask(req.params.id, req.user);

  res.json({
    success: true,
    data,
  });
});

export { create, getAll, getOne, update, remove };
