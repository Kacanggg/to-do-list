const express = require("express");
const router = express.Router();
const taskController = require("../controller/task");

router.get("/tasks", taskController.getAllTasks);
router.get("/tasks/:id", taskController.getTaskById);
router.post("/tasks", taskController.createTask);
router.put("/tasks/:id", taskController.updateTask);
router.patch("/tasks/:id/complete", taskController.markAsCompleted);
router.delete("/tasks/:id", taskController.deleteTask);
router.get("/tasks/status/completed", taskController.getCompletedTasks);
router.get("/tasks/status/pending", taskController.getPendingTasks);

module.exports = router;

