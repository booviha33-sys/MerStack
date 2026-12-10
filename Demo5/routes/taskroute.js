
import express from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Allowed status and priority values
const validStatuses = ["pending", "in-progress", "completed"];
const validPriorities = ["low", "medium", "high"];

// ==================================================
// CREATE TASK
// POST /api/tasks
// ==================================================
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    // Validate title
    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required"
      });
    }

    // Validate status
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status"
      });
    }

    // Validate priority
    if (priority && !validPriorities.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority"
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description || "",
      status: status || "pending",
      priority: priority || "medium",
      dueDate: dueDate || null,
      createdBy: req.userId
    });

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      ...task.toObject()
    });

  } catch (error) {
    console.error("Create Task Error:", error);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create task"
    });
  }
});

// ==================================================
// GET ALL TASKS
// GET /api/tasks
// GET /api/tasks?status=pending
// ==================================================
router.get("/", authMiddleware, async (req, res) => {
  try {
    const filter = {
      createdBy: req.userId
    };

    // Optional status filter
    if (req.query.status) {
      if (!validStatuses.includes(req.query.status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid status"
        });
      }

      filter.status = req.query.status;
    }

    const tasks = await Task.find(filter).sort({
      createdAt: -1
    });

    return res.status(200).json(tasks);

  } catch (error) {
    console.error("Get Tasks Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch tasks"
    });
  }
});

// ==================================================
// GET TASK BY ID
// GET /api/tasks/:id
// ==================================================
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    const task = await Task.findOne({
      _id: id,
      createdBy: req.userId
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    return res.status(200).json(task);

  } catch (error) {
    console.error("Get Task Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch task"
    });
  }
});

// ==================================================
// UPDATE TASK
// PUT /api/tasks/:id
// ==================================================
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority, dueDate } = req.body;

    // Validate task ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    const updateData = {};

    // Validate and update title
    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Task title cannot be empty"
        });
      }

      updateData.title = title.trim();
    }

    // Update description
    if (description !== undefined) {
      updateData.description = description;
    }

    // Validate and update status
    if (status !== undefined) {
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid status"
        });
      }

      updateData.status = status;
    }

    // Validate and update priority
    if (priority !== undefined) {
      if (!validPriorities.includes(priority)) {
        return res.status(400).json({
          success: false,
          message: "Invalid priority"
        });
      }

      updateData.priority = priority;
    }

    // Update due date
    if (dueDate !== undefined) {
      updateData.dueDate = dueDate;
    }

    // Check for empty update
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided"
      });
    }

    const updatedTask = await Task.findOneAndUpdate(
      {
        _id: id,
        createdBy: req.userId
      },
      updateData,
      {
        returnDocument: "after",
        runValidators: true
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task updated successfully",
      ...updatedTask.toObject()
    });

  } catch (error) {
    console.error("Update Task Error:", error);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update task"
    });
  }
});

// ==================================================
// DELETE TASK
// DELETE /api/tasks/:id
// ==================================================
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    // Validate task ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    const deletedTask = await Task.findOneAndDelete({
      _id: id,
      createdBy: req.userId
    });

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });

  } catch (error) {
    console.error("Delete Task Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete task"
    });
  }
});

export default router;
