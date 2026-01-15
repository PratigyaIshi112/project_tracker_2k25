import bcrypt from "bcrypt";
import { User, UserDocument } from "../models/User";
import { signToken } from "../utils/jwt";

export const signup = async (
  name: string,
  email: string,
  password: string
): Promise<{ user: UserDocument; token: string }> => {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new Error("Email already registered");
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  const token = signToken({ userId: user.id });
  return { user, token };
};

export const login = async (
  email: string,
  password: string
): Promise<{ user: UserDocument; token: string }> => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    throw new Error("Invalid credentials");
  }

  const token = signToken({ userId: user.id });
  return { user, token };
};

export const getUserById = async (id: string): Promise<UserDocument | null> => {
  return User.findById(id);
};
