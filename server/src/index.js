import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import connectDB from "./db/index.js";
import { app } from "./app.js";

dotenv.config({ path: "./.env" });

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

const userSocketMap = {}; // { userId: socketId }

export const getReceiverSocketId = (receiverId) => {
  return userSocketMap[receiverId];
};

io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId;

  if (userId && userId !== "undefined") {
    userSocketMap[userId] = socket.id;
    console.log(`🟢 User connected: ${socket.id} (UID: ${userId})`);
  }

  // 1. Online Users Status
  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  // 2. Typing Indicator Logic
  socket.on("typing", ({ receiverId, senderId }) => {
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      // Send to specific user that someone is typing to them
      io.to(receiverSocketId).emit("displayTyping", senderId);
    }
  });

  socket.on("stopTyping", ({ receiverId }) => {
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("hideTyping");
    }
  });

  socket.on("disconnect", () => {
    if (userId) {
      console.log(`🔴 User disconnected: ${socket.id} (UID: ${userId})`);
      delete userSocketMap[userId];
    }
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

connectDB()
  .then(() => {
    const port = process.env.PORT || 8000;
    server.listen(port, () => {
      console.log(`🚀 Server & Socket.io running on port ${port}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection failed:", err);
  });

export { app, io, server };
