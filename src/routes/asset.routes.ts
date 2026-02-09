import express from "express";
import Asset from "../models/Asset";

const router = express.Router();

/* GET ALL ASSETS */
router.get("/", async (_req, res) => {
  try {
    const assets = await Asset.find().sort({ createdAt: -1 });
    res.json(assets);
  } catch {
    res.status(500).json({ message: "Failed to fetch assets" });
  }
});

/* CREATE ASSET */
router.post("/", async (req, res) => {
  const { name, type, location, status } = req.body;

  if (!name || !type || !location) {
    return res.status(400).json({ message: "Missing fields" });
  }

  try {
    const asset = await Asset.create({
      name,
      type,
      location,
      status,
    });

    res.status(201).json(asset);
  } catch {
    res.status(500).json({ message: "Failed to create asset" });
  }
});

export default router;
