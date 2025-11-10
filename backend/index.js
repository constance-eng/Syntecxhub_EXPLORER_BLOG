import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/connectionDB.js";
import userRoutes from "./routes/user.routes.js";
import blogRoutes from "./routes/blog.routes.js";

dotenv.config();

const app = express();

// middlewares
app.use(express.json());
app.use(cors());

// serve uploaded images
app.use("/images", express.static("uploads"));

// API ENDPOINTS
app.use("/user", userRoutes);
app.use("/blog", blogRoutes);

app.get("/", (req, res) => {
  res.send("Backend is working");
});

// connect to DB first, then start server
const PORT = 4000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to DB", err);
  });
