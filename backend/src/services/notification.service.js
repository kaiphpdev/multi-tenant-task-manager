import db from "../models/index.js";

const createNotification = async ({
  tenant_id,
  user_id,
  title,
  message,
  type,
}) => {
  await db.Notification.create({
    tenant_id,
    user_id,
    title,
    message,
    type,
  });
};

export { createNotification };
