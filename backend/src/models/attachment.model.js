import { DataTypes } from "sequelize";

const AttachmentModel = (sequelize) => {
  return sequelize.define(
    "Attachment",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },

      task_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      uploaded_by: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      file: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "attachments",

      timestamps: true,

      paranoid: true,

      underscored: true,
    },
  );
};

export default AttachmentModel;
