import express from "express";
import Inspection from "../models/Inspection";

const router = express.Router();

/* GET ALL INSPECTIONS */
router.get("/", async (_req, res) => {
  try {
    const inspections = await Inspection.find().sort({
      createdAt: -1,
    });
    res.json(inspections);
  } catch {
    res.status(500).json({
      message: "Failed to fetch inspections",
    });
  }
});

/* CREATE INSPECTIONAdmin */
router.post("/", async (req, res) => {
  const { name, asset, inspector, dueDate } = req.body;

  if (!name || !asset || !inspector || !dueDate) {
    return res.status(400).json({
      message: "Missing required fields",
    });
  }

  try {
    const inspection = await Inspection.create({
      name,
      asset,
      inspector,
      dueDate,
      status: "Scheduled",
    });

    res.status(201).json(inspection);
  } catch {
    res.status(500).json({
      message: "Failed to schedule inspection",
    });
  }
});

/* =======================
   SUBMIT INSPECTION
   User
======================= */
router.patch("/:id", async (req, res) => {
  const { remarks, hasIssue } = req.body;

  try {
    const updated = await Inspection.findByIdAndUpdate(
      req.params.id,
      {
        remarks,
        status: hasIssue ? "Action Required" : "Completed",
      },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Inspection not found",
      });
    }

    res.json(updated);
  } catch {
    res.status(500).json({
      message: "Failed to submit inspection",
    });
  }
});

export default router;
