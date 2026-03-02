import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../model/userModel";
import Token from "../model/tokenModel";

const generateAccessToken = (user: any) =>
  jwt.sign(
    { userId: user._id, role: user.role },
    process.env.JWT_SECRET as string,
    { expiresIn: "15m" },
  );

const generateRefreshToken = (user: any) =>
  jwt.sign({ userId: user._id }, process.env.JWT_REFRESH_SECRET as string, {
    expiresIn: "7d",
  });

export const registerUser = async (data: any) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  return User.create({ ...data, password: hashedPassword });
};

export const loginUser = async (email: string, password: string) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid credentials");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  await Token.create({
    userId: user._id,
    refreshToken,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  return { accessToken, refreshToken };
};

export const refreshAccessToken = async (refreshToken: string) => {
  const stored = await Token.findOne({ refreshToken });
  if (!stored) throw new Error("Invalid refresh token");

  const decoded: any = jwt.verify(
    refreshToken,
    process.env.JWT_REFRESH_SECRET as string,
  );

  const user = await User.findById(decoded.userId);
  if (!user) throw new Error("User not found");

  return generateAccessToken(user);
};

export const logoutUser = async (refreshToken: string) => {
  await Token.findOneAndDelete({ refreshToken });
};
