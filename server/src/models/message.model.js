import mongoose, { Schema } from "mongoose";

const messageSchema = new Schema(
  {
    senderId: {
      type: String, // Firebase UID
      required: true,
    },
    receiverId: {
      type: String, // Firebase UID
      required: true,
    },
    text: {
      type: String,
    },
    image: {
      type: String, // For Cloudinary image messages later
    },
  },
  { timestamps: true },
);

export const Message = mongoose.model("Message", messageSchema);
