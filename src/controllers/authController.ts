import { Request, Response } from "express";
import {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
} from "../services/authService";

export const register = async (req: Request, res: Response) => {
  const user = await registerUser(req.body);
  res.status(201).json({ success: true, data: user });
};

export const login = async (req: Request, res: Response) => {
  const tokens = await loginUser(req.body.email, req.body.password);
  res.json(tokens);
};

export const refresh = async (req: Request, res: Response) => {
  const accessToken = await refreshAccessToken(req.body.refreshToken);
  res.json({ accessToken });
};

export const logout = async (req: Request, res: Response) => {
  await logoutUser(req.body.refreshToken);
  res.json({ message: "Logged out successfully" });
};
