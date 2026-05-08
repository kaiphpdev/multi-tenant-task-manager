import { DataTypes } from "sequelize";

const TaskModel = (sequelize) => {
  return sequelize.define(
    "Task",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },

      tenant_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      project_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      description: {
        type: DataTypes.TEXT,
      },

      status: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },

      priority: {
        type: DataTypes.INTEGER,
        defaultValue: 2,
      },

      assigned_to: {
        type: DataTypes.INTEGER,
      },

      created_by: {
        type: DataTypes.INTEGER,
      },

      due_date: {
        type: DataTypes.DATE,
      },
    },
    {
      tableName: "tasks",
      timestamps: true,
      paranoid: true,
      underscored: true,
    }
  );
};

export default TaskModel;