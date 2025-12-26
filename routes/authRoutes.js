import express from "express";
import {
  register,
  login,
  getProfile,
  updateProfile,
  deleteAccount
} from "../controllers/authController.js";

import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/profile", authenticateToken, getProfile);
router.put("/profile", authenticateToken, updateProfile);
router.delete("/profile", authenticateToken, deleteAccount);

export default router;


// import express from 'express';
// import { register, login, logout, profile } from '../controllers/authController.js';
// import { authenticateToken } from '../middleware/authMiddleware.js';

// const router = express.Router();

// router.post("/register", register);
// router.post("/login", login);
// router.post("/logout", logout);
// router.get("/profile", profile, authenticateToken);

// export default router;