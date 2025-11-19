import express from "express";
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} from "../controllers/taskController.js";

const router = express.Router();

router.post("/", createTask);         // CREATE
router.get("/", getTasks);            // READ ALL
router.get("/:id", getTaskById);      // READ ONE
router.put("/:id", updateTask);       // UPDATE
router.delete("/:id", deleteTask);    // DELETE


export default router;
