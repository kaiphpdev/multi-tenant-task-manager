import asyncHandler from "../utils/asyncHandler.js";

import {
  uploadAttachment,
  getAttachments,
  deleteAttachment,
} from "../services/attachment.service.js";

const upload = asyncHandler(async (req, res) => {

  const data = await uploadAttachment(
    req.file,
    req.body,
    req.user
  );


  res.status(201).json({
    success: true,
    data,
  });
});

const getAll = asyncHandler(async (req, res) => {

  const data = await getAttachments(
    req.params.taskId,
    req.user
  );

  res.json({
    success: true,
    data,
  });
});

const remove = asyncHandler(async (req, res) => {

  const data = await deleteAttachment(
    req.params.id,
    req.user
  );

  res.json({
    success: true,
    data,
  });
});

export {
  upload,
  getAll,
  remove,
};