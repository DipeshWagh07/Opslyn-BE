import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

// ROUTES
import authRoutes from "./routes/auth.routes";
import assetRoutes from "./routes/asset.routes";
import workOrderRoutes from "./routes/workOrder.routes";
import inspectionRoutes from "./routes/inspection.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import usersRoutes from "./routes/user.routes";

dotenv.config();

const app = express();

/* MIDDLEWARE */
app.use(cors());
app.use(express.json());

/* DEBUG LOGGER  */
app.use((req, _res, next) => {
  console.log(`➡️  ${req.method} ${req.path}`);
  next();
});

/* ROUTES */
app.use("/api/auth", authRoutes);
app.use("/api/assets", assetRoutes);
app.use("/api/work-orders", workOrderRoutes);
app.use("/api/inspections", inspectionRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/users", usersRoutes);

/* HEALTH CHECK */
app.get("/health", (_req, res) => {
  res.json({ status: "OK" });
});

/* DATABASE */
mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => {
    console.log("✅ MongoDB connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
  });

/* SERVER */
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
