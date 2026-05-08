import db from "../models/index.js";

const uploadAttachment = async (
  file,
  body,
  user
) => {

  // Check task belongs to tenant
  const task = await db.Task.findOne({
    where: {
      id: body.task_id,
      tenant_id: user.tenant_id,
    },
  });

  if (!task) {
    throw new Error("Task not found");
  }

  const attachment = await db.Attachment.create({
    task_id: body.task_id,

    uploaded_by: user.id,

    file: file.filename,
  });

  return attachment;
};

const getAttachments = async (
  taskId,
  user
) => {

  // Tenant-safe task check
  const task = await db.Task.findOne({
    where: {
      id: taskId,
      tenant_id: user.tenant_id,
    },
  });

  if (!task) {
    throw new Error("Task not found");
  }

  const attachments = await db.Attachment.findAll({
    where: {
      task_id: taskId,
    },

    order: [["id", "DESC"]],
  });

  return attachments;
};

const deleteAttachment = async (
  id,
  user
) => {

  const attachment = await db.Attachment.findOne({
    include: [
      {
        model: db.Task,
        where: {
          tenant_id: user.tenant_id,
        },
      },
    ],

    where: {
      id,
    },
  });

  if (!attachment) {
    throw new Error("Attachment not found");
  }

  await attachment.destroy();

  return {
    message: "Attachment deleted",
  };
};

export {
  uploadAttachment,
  getAttachments,
  deleteAttachment,
};