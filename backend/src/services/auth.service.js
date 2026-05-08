import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import db from "../models/index.js";

const registerUser = async (body) => {
  const { name, email, password, company } = body;

  const existingUser = await db.User.findOne({
    where: { email },
  });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  const transaction = await db.sequelize.transaction();

  try {
    // Create tenant
    const tenant = await db.Tenant.create(
      {
        name: company,
        slug: company.toLowerCase().replace(/\s+/g, "-"),
      },
      { transaction },
    );

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await db.User.create(
      {
        tenant_id: tenant.id,
        name,
        email,
        password: hashedPassword,
        role: "admin",
      },
      { transaction },
    );

    await transaction.commit();

    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  } catch (err) {
    await transaction.rollback();
    throw err;
  }
};

const loginUser = async (body) => {
  const { email, password } = body;

  const user = await db.User.findOne({
    where: { email },
  });

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    {
      id: user.id,
      tenant_id: user.tenant_id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    },
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

export { registerUser, loginUser };
