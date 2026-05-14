import { Request, Response } from "express";
import { signUpUser, loginUser } from "../services/auth";
import { sendSuccess, sendError } from "../utils/response";
import { SignUpRequest, LoginRequest } from "../models/types";

export const signUp = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password }: SignUpRequest = req.body;
    if (!name || !email || !password) {
      sendError(res, "Name, email and password are required");
      return;
    }
    if (password.length < 8) {
      sendError(res, "Password must be at least 8 characters");
      return;
    }
    const result = await signUpUser({ name, email, password });
    sendSuccess(res, result, "Account created successfully!", 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Signup failed";
    sendError(res, message);
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password }: LoginRequest = req.body;
    if (!email || !password) {
      sendError(res, "Email and password are required");
      return;
    }
    const result = await loginUser({ email, password });
    sendSuccess(res, result, "Login successful!");
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";
    sendError(res, message, 401);
  }
};
