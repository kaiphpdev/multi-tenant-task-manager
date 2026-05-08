import asyncHandler from "../utils/asyncHandler.js";

import { registerUser, loginUser } from "../services/auth.service.js";

const register = asyncHandler(async (req, res) => {
  const data = await registerUser(req.body);

  res.status(201).json({
    success: true,
    data,
  });
});

const login = asyncHandler(async (req, res) => {
  const data = await loginUser(req.body);

  res.json({
    success: true,
    data,
  });
});

export { register, login };
