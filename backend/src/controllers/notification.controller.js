import asyncHandler from "../utils/asyncHandler.js";

import db from "../models/index.js";

const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await db.Notification.findAll({
    where: {
      tenant_id: req.user.tenant_id,
      user_id: req.user.id,
    },

    order: [["id", "DESC"]],
  });

  res.json({
    success: true,
    data: notifications,
  });
});

const markAsRead = asyncHandler(async (req, res) => {
  const notification = await db.Notification.findOne({
    where: {
      id: req.params.id,
      tenant_id: req.user.tenant_id,
      user_id: req.user.id,
    },
  });

  if (!notification) {
    throw new Error("Notification not found");
  }

  await notification.update({
    is_read: true,
  });

  res.json({
    success: true,
    message: "Notification marked as read",
  });
});

export { getNotifications, markAsRead };
