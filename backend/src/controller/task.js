const Task = require("../model/task");

const getAllTasks = (req, res) => {
  Task.getAllTasks((err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(200).json(result);
  });
};

const getTaskById = (req, res) => {
  const { id } = req.params;
  
  Task.getTaskById(id, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (result.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }
    
    res.status(200).json(result[0]);
  });
};

const createTask = (req, res) => {
  const { title, description, priority, dueDate } = req.body;
  
  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }
  
  Task.createTask(title, description, priority, dueDate, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    res.status(201).json({ message: "Task created successfully", taskId: result.insertId });
  });
};

const updateTask = (req, res) => {
  const { id } = req.params;
  const { title, description, priority, dueDate } = req.body;
  
  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }
  
  Task.updateTask(id, title, description, priority, dueDate, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }
    
    res.status(200).json({ message: "Task updated successfully" });
  });
};

const markAsCompleted = (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  
  Task.markAsCompleted(id, completed, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }
    
    res.status(200).json({ 
      message: `Task marked as ${completed ? 'completed' : 'pending'}` 
    });
  });
};

const deleteTask = (req, res) => {
  const { id } = req.params;
  
  Task.deleteTask(id, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }
    
    res.status(200).json({ message: "Task deleted successfully" });
  });
};

const getCompletedTasks = (req, res) => {
  Task.getCompletedTasks((err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(200).json(result);
  });
};

const getPendingTasks = (req, res) => {
  Task.getPendingTasks((err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(200).json(result);
  });
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  markAsCompleted,
  deleteTask,
  getCompletedTasks,
  getPendingTasks
};