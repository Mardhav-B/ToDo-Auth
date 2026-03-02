import { Document } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role?: "admin" | "user";
}

export interface IUserDocument extends IUser, Document {}
