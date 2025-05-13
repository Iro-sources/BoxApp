import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { userRepo } from "../entities";

export interface RegisterUserRequest {
  fullname: string;
  username: string;
  email: string;
  phone_number: string;
  date_of_birth: string;
  password: string;
}

export interface LoginUserRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  token?: string; // Made optional since it's not returned during registration now
  userId: number;
}

const JWT_SECRET = "your-secret-key";

/**
 * Check if a user with the given email already exists
 */
export const checkUserExists = async (email: string): Promise<boolean> => {
  const user = await userRepo.findOne({ where: { email } });
  return !!user;
};

/**
 * Register a new user
 */
export const registerUser = async (
  userData: RegisterUserRequest
): Promise<LoginResponse> => {
  // Hash the password
  const hashedPassword = await bcrypt.hash(userData.password, 10);

  // Save user to DB
  const user = await userRepo.save({
    fullname: userData.fullname,
    username: userData.username,
    email: userData.email,
    phone_number: userData.phone_number,
    date_of_birth: userData.date_of_birth,
    password: hashedPassword,
  });

  // ✅ Commented out token generation during registration
  // const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
  //   expiresIn: "2h",
  // });

  return {
    message: "Registration successful",
    // token,
    userId: user.id,
  };
};


/**
 * Login a user
 */
export const loginUser = async (
  credentials: LoginUserRequest
): Promise<LoginResponse | null> => {
  // Find the user by email
  const user = await userRepo.findOne({ where: { email: credentials.email } });

  if (!user) {
    return null;
  }

  // Check if the password matches
  const isMatch = await bcrypt.compare(credentials.password, user.password);

  if (!isMatch) {
    return null;
  }

  // Generate a JWT token
  const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: "2h",
  });

  return {
    message: "Login successful",
    token,
    userId: user.id,
  };
};
