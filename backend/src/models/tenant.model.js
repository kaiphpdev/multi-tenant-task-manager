import { DataTypes } from "sequelize";

const TenantModel = (sequelize) => {
  return sequelize.define(
    "Tenant",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      slug: {
        type: DataTypes.STRING,
        unique: true,
      },

      status: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
    },
    {
      tableName: "tenants",
      timestamps: true,
      paranoid: true,
      underscored: true,
    }
  );
};

export default TenantModel;