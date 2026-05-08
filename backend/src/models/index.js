import sequelize from "../config/db.js";

import TenantModel from "./tenant.model.js";
import UserModel from "./user.model.js";
import ProjectModel from "./project.model.js";
import TaskModel from "./task.model.js";
import ProjectMemberModel from "./projectMember.model.js";
import ActivityLogModel from "./activityLog.model.js";
import AttachmentModel from "./attachment.model.js";
import NotificationModel from "./notification.model.js";

const Tenant = TenantModel(sequelize);
const User = UserModel(sequelize);
const Project = ProjectModel(sequelize);
const Task = TaskModel(sequelize);

const ProjectMember = ProjectMemberModel(sequelize);
const ActivityLog = ActivityLogModel(sequelize);
const Attachment = AttachmentModel(sequelize);
const Notification = NotificationModel(sequelize);

// Tenant → Users
Tenant.hasMany(User, {
  foreignKey: "tenant_id",
});

User.belongsTo(Tenant, {
  foreignKey: "tenant_id",
});

// Tenant → Projects
Tenant.hasMany(Project, {
  foreignKey: "tenant_id",
});

Project.belongsTo(Tenant, {
  foreignKey: "tenant_id",
});

// Project → Tasks
Project.hasMany(Task, {
  foreignKey: "project_id",
});

Task.belongsTo(Project, {
  foreignKey: "project_id",
});

// User → Tasks Assigned
User.hasMany(Task, {
  foreignKey: "assigned_to",
  as: "assignedTasks",
});

Task.belongsTo(User, {
  foreignKey: "assigned_to",
  as: "assignee",
});

// User → Tasks Created
User.hasMany(Task, {
  foreignKey: "created_by",
  as: "createdTasks",
});

Task.belongsTo(User, {
  foreignKey: "created_by",
  as: "creator",
});

// Project → Members
Project.hasMany(ProjectMember, {
  foreignKey: "project_id",
});

ProjectMember.belongsTo(Project, {
  foreignKey: "project_id",
});

// User → Project Members
User.hasMany(ProjectMember, {
  foreignKey: "user_id",
});

ProjectMember.belongsTo(User, {
  foreignKey: "user_id",
});

// User → Activity Logs
User.hasMany(ActivityLog, {
  foreignKey: "user_id",
});

ActivityLog.belongsTo(User, {
  foreignKey: "user_id",
});

// Task → Attachments
Task.hasMany(Attachment, {
  foreignKey: "task_id",
});

Attachment.belongsTo(Task, {
  foreignKey: "task_id",
});

// User → Attachments
User.hasMany(Attachment, {
  foreignKey: "uploaded_by",
});

Attachment.belongsTo(User, {
  foreignKey: "uploaded_by",
});

// User → Notifications
User.hasMany(Notification, {
  foreignKey: "user_id",
});

Notification.belongsTo(User, {
  foreignKey: "user_id",
});

const db = {
  sequelize,
  Tenant,
  User,
  Project,
  Task,
  ProjectMember,
  ActivityLog,
  Attachment,
  Notification,
};

export default db;
