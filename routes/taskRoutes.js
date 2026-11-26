import express from "express";
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect ALL routes below this line
router.use(protect);

// Routes for /api/tasks
router.get("/", getAllTasks);
router.post("/", createTask);

// Routes for /api/tasks/:id
router.get("/:id", getTaskById);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;