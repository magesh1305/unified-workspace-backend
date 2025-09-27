import express from "express";
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    res.status(200).json({
      status: "IN",
      message: "Server is running",
      timestamp: new Date(),
      pid: process.pid,
    });
  } catch (err) {
    res.status(500).json({ status: "DOWN", message: err.message });
  }
});

export default router;
