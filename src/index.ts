import express from "express";
import { connectDB } from "./db";
import authRoutes from "./routes/authRoutes";
import todoRoutes from "./routes/todoRoutes";
import { PORT } from "./config/env";

const app = express();
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/todos", todoRoutes);

connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
});
