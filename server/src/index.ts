import express from "express";
import cors from "cors";
import routes from "./routes/index";
import { env } from "./config/env";
import { connectDB } from "./config/db";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", routes);

app.use((_req, res) => {
  return res.status(404).json({ message: "Route not found" });
});

const start = async () => {
  await connectDB();
  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
};

start().catch((err) => {
  console.error("Failed to start server", err);
  process.exit(1);
});
