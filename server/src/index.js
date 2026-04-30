import dotenv from "dotenv";

// MUST call this before importing any files that depend on process.env
dotenv.config({
  path: "./.env",
});

// Now import the rest of your app
import connectDB from "./db/index.js";
import { app } from "./app.js";

connectDB()
  .then(() => {
    app.on("error", (err) => {
      console.log("Error in Express app:", err);
    });

    const port = process.env.PORT || 8000;
    app.listen(port, () => {
      console.log(`🚀 Server is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection failed:", err);
  });
