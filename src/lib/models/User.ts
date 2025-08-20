import { Schema, model, models, Document } from "mongoose";

export type Role = "user" | "agent" | "admin";

export interface IUser extends Document {
  email: string;
  password: string; // hashed
  role: Role;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "agent", "admin"], default: "user" },
  },
  { timestamps: true }
);

export const User = models.User || model<IUser>("User", UserSchema);
