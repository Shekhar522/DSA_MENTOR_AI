import express from "express";
// import { registerUser } from "../controllers/auth.controller.js";
import { registerUser, loginUser } from "../controllers/auth.controller.js";
import protect from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});
export default router;