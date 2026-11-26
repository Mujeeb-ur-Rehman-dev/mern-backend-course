import Task from "../models/Task.js";

// 1. READ ALL (Only logged-in user's tasks) — GET /api/tasks
export const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. READ ONE (Only if owned by logged-in user) — GET /api/tasks/:id
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({ error: "Task not found." });
    }

    res.status(200).json({ task });
  } catch (error) {
    res.status(400).json({ error: "Invalid task ID format." });
  }
};

// 3. CREATE (Attach logged-in user's ID) — POST /api/tasks
export const createTask = async (req, res) => {
  try {
    const { title, priority } = req.body;

    const newTask = await Task.create({
      title,
      priority,
      user: req.user._id,
    });

    res.status(201).json({
      message: "Task saved to MongoDB!",
      task: newTask,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 4. UPDATE (Only if owned by logged-in user) — PUT /api/tasks/:id
export const updateTask = async (req, res) => {
  try {
    const updatedTask = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ error: "Task not found." });
    }

    res.status(200).json({
      message: "Task updated in MongoDB!",
      task: updatedTask,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 5. DELETE (Only if owned by logged-in user) — DELETE /api/tasks/:id
export const deleteTask = async (req, res) => {
  try {
    const deletedTask = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!deletedTask) {
      return res.status(404).json({ error: "Task not found." });
    }

    res.status(200).json({
      message: "Task deleted from MongoDB!",
      deletedTask,
    });
  } catch (error) {
    res.status(400).json({ error: "Invalid task ID format." });
  }
};