import express from "express";
import {
  createNote,
  getNotes,
  updateNote,
  deleteNote
} from "../controllers/noteController.js";

import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticateToken);

router.post("/", createNote);
router.get("/", getNotes);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;