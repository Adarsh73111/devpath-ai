import express, { Application, Request, Response } from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";

dotenv.config();

const app: Application = express();
const PORT: number = parseInt(process.env.PORT || "3000");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);

app.get("/health", (req: Request, res: Response) => {
  res.json({
    success: true,
    message: "DevPath AI API is running!",
    version: "1.0.0",
    timestamp: new Date().toISOString()
  });
});

app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.method} ${req.path} not found`
  });
});

app.listen(PORT, () => {
  console.log(`🚀 DevPath AI server running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
});

export default app;
