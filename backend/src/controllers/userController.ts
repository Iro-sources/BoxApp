import { Request, Response } from "express";
import * as userService from "../services/userService";

/**
 * Get all users
 */
export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (error) {
    console.error("Error retrieving users:", error);
    res.status(500).json({ message: "Error retrieving users", error });
  }
};

/**
 * Get the profile of the authenticated user
 */
export const getProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = (req as any).user;
    const profile = await userService.getUserProfile(user.userId);
    
    if (!profile) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    
    res.json(profile);
  } catch (error) {
    console.error("Error retrieving profile:", error);
    res.status(500).json({ message: "Error retrieving profile", error });
  }
};
