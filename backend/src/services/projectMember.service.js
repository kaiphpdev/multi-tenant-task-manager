import db from "../models/index.js";

const addMember = async (body, user) => {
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

  // Check user belongs to tenant
  const memberUser = await db.User.findOne({
    where: {
      id: body.user_id,
      tenant_id: user.tenant_id,
    },
  });

  if (!memberUser) {
    throw new Error("User not found");
  }

  // Duplicate check
  const existingMember = await db.ProjectMember.findOne({
    where: {
      project_id: body.project_id,
      user_id: body.user_id,
    },
  });

  if (existingMember) {
    throw new Error("User already added");
  }

  const member = await db.ProjectMember.create({
    project_id: body.project_id,
    user_id: body.user_id,
    role: body.role || "member",
  });

  return member;
};

const getMembers = async (projectId, user) => {
  // Tenant-safe project check
  const project = await db.Project.findOne({
    where: {
      id: projectId,
      tenant_id: user.tenant_id,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  const members = await db.ProjectMember.findAll({
    where: {
      project_id: projectId,
    },

    include: [
      {
        model: db.User,
        attributes: ["id", "name", "email"],
      },
    ],
  });

  return members;
};

const removeMember = async (id, user) => {
  const member = await db.ProjectMember.findOne({
    include: [
      {
        model: db.Project,
        where: {
          tenant_id: user.tenant_id,
        },
      },
    ],

    where: {
      id,
    },
  });

  if (!member) {
    throw new Error("Member not found");
  }

  await member.destroy();

  return {
    message: "Member removed successfully",
  };
};

export { addMember, getMembers, removeMember };
