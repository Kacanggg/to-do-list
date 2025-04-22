const koneksi = require("./db");

const getAllTasks = (callback) => {
  const q = "SELECT * FROM tasks ORDER BY due_date ASC, priority DESC";
  koneksi.query(q, callback);
};

const getTaskById = (id, callback) => {
  const q = "SELECT * FROM tasks WHERE id = ?";
  koneksi.query(q, [id], callback);
};

const createTask = (title, description, priority, dueDate, callback) => {
  const q =
    "INSERT INTO tasks (title, description, priority, due_date) VALUES (?, ?, ?, ?)";
  koneksi.query(q, [title, description, priority, dueDate], callback);
};

const updateTask = (id, title, description, priority, dueDate, callback) => {
  const q =
    "UPDATE tasks SET title = ?, description = ?, priority = ?, due_date = ? WHERE id = ?";
  koneksi.query(q, [title, description, priority, dueDate, id], callback);
};

const markAsCompleted = (id, isCompleted, callback) => {
  const q = "UPDATE tasks SET is_completed = ? WHERE id = ?";
  koneksi.query(q, [isCompleted, id], callback);
};

const deleteTask = (id, callback) => {
  const q = "DELETE FROM tasks WHERE id = ?";
  koneksi.query(q, [id], callback);
};

const getCompletedTasks = (callback) => {
  const q = "SELECT * FROM tasks WHERE is_completed = true";
  koneksi.query(q, callback);
};

const getPendingTasks = (callback) => {
  const q = "SELECT * FROM tasks WHERE is_completed = false";
  koneksi.query(q, callback);
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  markAsCompleted,
  deleteTask,
  getCompletedTasks,
  getPendingTasks,
};
