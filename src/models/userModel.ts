import mongoose from "mongoose";

export interface Users extends Document {
  username: string,
  password: string
}

const userSchema = new mongoose.Schema<Users>({
  username: {
    type: String,
    unique: true
  },
  password: String
});

export const UserModel = mongoose.model<Users>("User", userSchema);