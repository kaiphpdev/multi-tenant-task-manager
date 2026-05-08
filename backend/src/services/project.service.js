import db from "../models/index.js";
import { createActivityLog } from "./activityLog.service.js";

const createProject = async (body, user) => {
  const existingProject = await db.Project.findOne({
    where: {
      tenant_id: user.tenant_id,
      name: body.name,
    },
  });

  if (existingProject) {
    throw new Error("Project name already exists");
  }

  const project = await db.Project.create({
    tenant_id: user.tenant_id,
    name: body.name,
    description: body.description,
    created_by: user.id,
  });

  await createActivityLog({
    tenant_id: user.tenant_id,
    user_id: user.id,
    action: "CREATE_PROJECT",
    entity_type: "project",
    entity_id: project.id,

    metadata: {
      name: project.name,
    },
  });

  return project;
};

const getProjects = async (user) => {
  const projects = await db.Project.findAll({
    where: {
      tenant_id: user.tenant_id,
    },

    order: [["id", "DESC"]],
  });

  return projects;
};

const getProjectById = async (id, user) => {
  const project = await db.Project.findOne({
    where: {
      id,
      tenant_id: user.tenant_id,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  return project;
};

const updateProject = async (id, body, user) => {
  const project = await db.Project.findOne({
    where: {
      id,
      tenant_id: user.tenant_id,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  await project.update(body);

  await createActivityLog({
    tenant_id: user.tenant_id,
    user_id: user.id,
    action: "UPDATE_PROJECT",
    entity_type: "project",
    entity_id: project.id,

    metadata: {
      updated_fields: body,
    },
  });

  return project;
};

const deleteProject = async (id, user) => {
  const project = await db.Project.findOne({
    where: {
      id,
      tenant_id: user.tenant_id,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  await project.destroy();

  await createActivityLog({
    tenant_id: user.tenant_id,
    user_id: user.id,
    action: "DELETE_PROJECT",
    entity_type: "project",
    entity_id: project.id,

    metadata: {
      name: project.name,
    },
  });

  return {
    message: "Project deleted successfully",
  };
};

export {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
};
