import { User, userRepo } from "../entities";

/**
 * Get all users from the database
 */
export const getAllUsers = async (): Promise<User[]> => {
  const users = await userRepo.find();
  return users;
};

/**
 * Get a user profile by ID
 */
export const getUserProfile = async (userId: number): Promise<User | null> => {
  const user = await userRepo.findOne({ where: { id: userId } });

  if (!user) {
    return null;
  }

  return user;
};
