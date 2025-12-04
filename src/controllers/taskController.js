const Task = require("../models/Task");

exports.getTasks = async (req, res) => {
  const tasks = await Task.findAll({ order: [["createdAt", "DESC"]] });
  res.json(tasks);
};

exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body; // Accept description
    if (!title) return res.status(400).json({ message: "Title is required" });

    const task = await Task.create({ title, description });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.toggleTask = async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });

  task.status = task.status === "pending" ? "done" : "pending";
  await task.save();
  res.json(task);
};

exports.deleteTask = async (req, res) => {
  await Task.destroy({ where: { id: req.params.id } });
  res.json({ message: "Task deleted" });
};
