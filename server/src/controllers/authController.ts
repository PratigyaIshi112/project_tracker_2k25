import { Request, Response } from "express";
import * as authService from "../services/authService";

export const signup = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  try {
    const { user, token } = await authService.signup(name, email, password);
    return res.status(201).json({ user, token });
  } catch (err: any) {
    return res.status(400).json({ message: err?.message || "Unable to sign up" });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const { user, token } = await authService.login(email, password);
    return res.status(200).json({ user, token });
  } catch (err: any) {
    return res.status(400).json({ message: err?.message || "Invalid credentials" });
  }
};

export const me = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const user = await authService.getUserById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ user });
  } catch (err: any) {
    return res.status(500).json({ message: "Unable to fetch user" });
  }
};
