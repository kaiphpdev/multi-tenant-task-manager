import { DataTypes } from "sequelize";

const ProjectMemberModel = (sequelize) => {
  return sequelize.define(
    "ProjectMember",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },

      project_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      role: {
        type: DataTypes.ENUM("owner", "member"),
        defaultValue: "member",
      },
    },
    {
      tableName: "project_members",

      timestamps: true,

      underscored: true,

      indexes: [
        {
          unique: true,
          fields: ["project_id", "user_id"],
        },
      ],
    },
  );
};

export default ProjectMemberModel;
