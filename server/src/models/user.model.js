import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    uid: {
      type: String,
      required: true,
      unique: true, // This matches the Firebase UID
      index: true,
    },
    username: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    avatar: {
      type: String, // URL from Firebase or Cloudinary
    },
    status: {
      type: String,
      default: "Offline",
    },
  },
  { timestamps: true },
);

export const User = mongoose.model("User", userSchema);
