import { Op } from "sequelize";

import db from "../models/index.js";
import { createActivityLog } from "./activityLog.service.js";
import { createNotification } from "./notification.service.js";

const createTask = async (body, user) => {
  // Check project belongs to tenant
  const project = await db.Project.findOne({
    where: {
      id: body.project_id,
      tenant_id: user.tenant_id,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  if (task.assigned_to) {
    const task = await db.Task.create({
      tenant_id: user.tenant_id,
      project_id: body.project_id,
      title: body.title,
      description: body.description,
      assigned_to: body.assigned_to,
      created_by: user.id,
      status: body.status || 1,
      priority: body.priority || 2,
      due_date: body.due_date,
    });

    await createActivityLog({
      tenant_id: user.tenant_id,
      user_id: user.id,
      action: "CREATE_TASK",
      entity_type: "task",
      entity_id: task.id,

      metadata: {
        created_fields: body,
      },
    });

    await createNotification({
      tenant_id: user.tenant_id,

      user_id: task.assigned_to,

      title: "New Task Assigned",

      message: `You have been assigned task: ${task.title}`,

      type: "TASK_ASSIGNED",
    });
  }

  return task;
};

const getTasks = async (query, user) => {
  const page = Number(query.page) || 1;

  const limit = Number(query.limit) || 10;

  const offset = (page - 1) * limit;

  const where = {
    tenant_id: user.tenant_id,
  };

  // Filters
  if (query.project_id) {
    where.project_id = query.project_id;
  }

  if (query.status) {
    where.status = query.status;
  }

  if (query.priority) {
    where.priority = query.priority;
  }

  if (query.assigned_to) {
    where.assigned_to = query.assigned_to;
  }

  // Search
  if (query.search) {
    where.title = {
      [Op.like]: `%${query.search}%`,
    };
  }

  const tasks = await db.Task.findAndCountAll({
    where,

    include: [
      {
        model: db.User,
        as: "assignee",
        attributes: ["id", "name", "email"],
      },
    ],

    order: [["id", "DESC"]],

    limit,
    offset,
  });

  return {
    total: tasks.count,
    page,
    limit,
    rows: tasks.rows,
  };
};

const getTaskById = async (id, user) => {
  const task = await db.Task.findOne({
    where: {
      id,
      tenant_id: user.tenant_id,
    },

    include: [
      {
        model: db.User,
        as: "assignee",
        attributes: ["id", "name", "email"],
      },
    ],
  });

  if (!task) {
    throw new Error("Task not found");
  }

  return task;
};

const updateTask = async (id, body, user) => {
  const task = await db.Task.findOne({
    where: {
      id,
      tenant_id: user.tenant_id,
    },
  });

  if (!task) {
    throw new Error("Task not found");
  }

  await task.update(body);

  await createActivityLog({
    tenant_id: user.tenant_id,
    user_id: user.id,
    action: "UPDATE_TASK",
    entity_type: "task",
    entity_id: task.id,

    metadata: {
      updated_fields: body,
    },
  });

  if (body.assigned_to && body.assigned_to !== task.assigned_to) {
    await createNotification({
      tenant_id: user.tenant_id,

      user_id: body.assigned_to,

      title: "Task Assigned",

      message: `You have been assigned task: ${task.title}`,

      type: "TASK_ASSIGNED",
    });
  }

  return task;
};

const deleteTask = async (id, user) => {
  const task = await db.Task.findOne({
    where: {
      id,
      tenant_id: user.tenant_id,
    },
  });

  if (!task) {
    throw new Error("Task not found");
  }

  await createActivityLog({
    tenant_id: user.tenant_id,
    user_id: user.id,
    action: "DELETE_TASK",
    entity_type: "task",
    entity_id: task.id,

    metadata: {
      deleted_fields: task,
    },
  });

  await task.destroy();

  return {
    message: "Task deleted successfully",
  };
};

export { createTask, getTasks, getTaskById, updateTask, deleteTask };
