import asyncHandler from "../utils/asyncHandler.js";

import db from "../models/index.js";

const getLogs = asyncHandler(async (req, res) => {

  const logs = await db.ActivityLog.findAll({
    where: {
      tenant_id: req.user.tenant_id,
    },

    include: [
      {
        model: db.User,
        attributes: ["id", "name", "email"],
      },
    ],

    order: [["id", "DESC"]],
  });

  res.json({
    success: true,
    data: logs,
  });
});

export {
  getLogs,
};