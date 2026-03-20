import express from "express";
import cors from "cors";
import { requestLogger } from "./api/v1/middleware/logger";
import apiRoutes from "./api/v1/routes";
import { errorHandler } from "./api/v1/middleware/errorHandler";

const app = express();

app.use(requestLogger);
app.use(cors());
app.use(express.json());

app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

app.use("/api/v1", apiRoutes);

app.use(errorHandler);

export default app;
