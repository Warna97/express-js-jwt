import express from "express";
import { signup, login } from "../controllers/authController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import prisma from "../config/prisma.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

// Protected example
router.get("/me", authenticate, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.userId } });
  res.json(user);
});

export default router;
