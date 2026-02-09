import express from "express";
import Asset from "../models/Asset";
import WorkOrder from "../models/WorkOrder";
import Inspection from "../models/Inspection";

const router = express.Router();

/* DASHBOARD METRICS */
router.get("/", async (_req, res) => {
  try {
    const [assets, workOrders, inspections] = await Promise.all([
      Asset.find(),
      WorkOrder.find(),
      Inspection.find(),
    ]);

    const totalAssets = assets.length;

    const openWorkOrders = workOrders.filter(
      (wo) => wo.status === "Open" || wo.status === "In Progress"
    ).length;

    const inspectionsDue = inspections.filter(
      (i) => i.status === "Scheduled"
    ).length;

    const completedThisMonth =
      workOrders.filter((wo) => wo.status === "Completed").length +
      inspections.filter((i) => i.status === "Completed").length;

    res.json({
      totalAssets,
      openWorkOrders,
      inspectionsDue,
      completedThisMonth,
      workOrdersByStatus: {
        Open: workOrders.filter((w) => w.status === "Open").length,
        "In Progress": workOrders.filter(
          (w) => w.status === "In Progress"
        ).length,
        Completed: workOrders.filter(
          (w) => w.status === "Completed"
        ).length,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to load dashboard data",
    });
  }
});

export default router;
