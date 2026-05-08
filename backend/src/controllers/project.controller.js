import asyncHandler from "../utils/asyncHandler.js";

import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../services/project.service.js";

const create = asyncHandler(async (req, res) => {
  const data = await createProject(req.body, req.user);

  res.status(201).json({
    success: true,
    data,
  });
});

const getAll = asyncHandler(async (req, res) => {
  const data = await getProjects(req.user);

  res.json({
    success: true,
    data,
  });
});

const getOne = asyncHandler(async (req, res) => {
  const data = await getProjectById(req.params.id, req.user);

  res.json({
    success: true,
    data,
  });
});

const update = asyncHandler(async (req, res) => {
  const data = await updateProject(req.params.id, req.body, req.user);

  res.json({
    success: true,
    data,
  });
});

const remove = asyncHandler(async (req, res) => {
  const data = await deleteProject(req.params.id, req.user);

  res.json({
    success: true,
    data,
  });
});

export { create, getAll, getOne, update, remove };
