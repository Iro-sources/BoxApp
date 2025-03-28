import { Request, Response } from "express";
import * as authService from "../services/authService";

/**
 * Create a new user
 */
export const createUser = async (req: Request, res: Response): Promise<void> => {
  const userData = req.body as authService.RegisterUserRequest;

  try {
    // Check if user already exists
    const userExists = await authService.checkUserExists(userData.email);
    if (userExists) {
      res.status(400).json({ error: "User already exists!" });
      return;
    }

    // Register the user
    const userId = await authService.registerUser(userData);

    res.status(201).json({ message: "User created successfully", userId });
  } catch (error) {
    console.error("Error inserting user:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

/**
 * Login a user
 */
export const loginUser = async (req: Request, res: Response): Promise<void> => {
  const credentials = req.body as authService.LoginUserRequest;

  try {
    // Attempt to login the user
    const loginResult = await authService.loginUser(credentials);

    if (!loginResult) {
      res.status(400).json({ error: "Invalid email or password" });
      return;
    }

    res.json(loginResult);
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
