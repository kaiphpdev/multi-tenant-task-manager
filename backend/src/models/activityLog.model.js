import { DataTypes } from "sequelize";

const ActivityLogModel = (sequelize) => {
  return sequelize.define(
    "ActivityLog",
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

      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      action: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      entity_type: {
        type: DataTypes.STRING,
      },

      entity_id: {
        type: DataTypes.INTEGER,
      },

      metadata: {
        type: DataTypes.JSON,
      },
    },
    {
      tableName: "activity_logs",

      timestamps: true,

      underscored: true,
    },
  );
};

export default ActivityLogModel;
