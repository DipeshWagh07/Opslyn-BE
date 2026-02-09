import express from "express";
import WorkOrder from "../models/WorkOrder";

const router = express.Router();

/* GET ALL WORK ORDERS Admin + User */
router.get("/", async (_req, res) => {
  try {
    const workOrders = await WorkOrder.find().sort({
      createdAt: -1,
    });
    res.json(workOrders);
  } catch {
    res.status(500).json({ message: "Failed to fetch work orders" });
  }
});

/* CREATE WORK ORDER Admin */
router.post("/", async (req, res) => {
  const { title, asset, assignedTo, dueDate } = req.body;

  if (!title || !asset || !assignedTo || !dueDate) {
    return res.status(400).json({
      message: "Missing required fields",
    });
  }

  try {
    const workOrder = await WorkOrder.create({
      title,
      asset,
      assignedTo,
      dueDate,
      status: "Open",
    });

    res.status(201).json(workOrder);
  } catch {
    res.status(500).json({
      message: "Failed to create work order",
    });
  }
});

/* UPDATE WORK ORDER = User (status + notes) */
router.patch("/:id", async (req, res) => {
  const { status, notes } = req.body;

  try {
    const updated = await WorkOrder.findByIdAndUpdate(
      req.params.id,
      {
        status,
        notes,
      },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Work order not found",
      });
    }

    res.json(updated);
  } catch {
    res.status(500).json({
      message: "Failed to update work order",
    });
  }
});

export default router;
