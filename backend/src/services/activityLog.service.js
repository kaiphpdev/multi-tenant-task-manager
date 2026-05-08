import db from "../models/index.js";

const createActivityLog = async ({
  tenant_id,
  user_id,
  action,
  entity_type,
  entity_id,
  metadata = {},
}) => {

  await db.ActivityLog.create({
    tenant_id,
    user_id,
    action,
    entity_type,
    entity_id,
    metadata,
  });
};

export {
  createActivityLog,
};