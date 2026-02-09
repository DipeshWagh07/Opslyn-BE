import express from "express";
import User from "../models/User";

const router = express.Router();

/* GET ALL USERS (ADMIN) */
router.get("/", async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch {
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

/* GET CURRENT USER */
router.get("/me", async (req, res) => {
  try {
    // TEMP: frontend will send userId in headers
    const userId = req.headers["x-user-id"];

    if (!userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch {
    res.status(500).json({ message: "Failed to fetch user" });
  }
});

export default router;
