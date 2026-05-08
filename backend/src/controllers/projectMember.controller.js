import asyncHandler from "../utils/asyncHandler.js";

import {
  addMember,
  getMembers,
  removeMember,
} from "../services/projectMember.service.js";

const create = asyncHandler(async (req, res) => {
  const data = await addMember(req.body, req.user);

  res.status(201).json({
    success: true,
    data,
  });
});

const getAll = asyncHandler(async (req, res) => {
  const data = await getMembers(req.params.projectId, req.user);

  res.json({
    success: true,
    data,
  });
});

const remove = asyncHandler(async (req, res) => {
  const data = await removeMember(req.params.id, req.user);

  res.json({
    success: true,
    data,
  });
});

export { create, getAll, remove };
