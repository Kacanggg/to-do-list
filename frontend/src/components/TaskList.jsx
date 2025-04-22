import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const API_URL = "http://localhost:3000/api";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchTasks();
  }, [filter]);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      let url = `${API_URL}/tasks`;
      if (filter === "completed") {
        url = `${API_URL}/tasks/status/completed`;
      } else if (filter === "pending") {
        url = `${API_URL}/tasks/status/pending`;
      }

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      Swal.fire({
        title: "Error!",
        text: "Failed to load tasks",
        icon: "error",
        confirmButtonText: "OK",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async (id, currentStatus) => {
    try {
      const response = await fetch(`${API_URL}/tasks/${id}/complete`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ completed: !currentStatus }),
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      // Update task status in local state
      setTasks(
        tasks.map((task) =>
          task.id === id ? { ...task, is_completed: !currentStatus } : task
        )
      );

      Swal.fire({
        title: "Success!",
        text: `Task marked as ${!currentStatus ? "completed" : "pending"}`,
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Error updating task:", error);
      Swal.fire({
        title: "Error!",
        text: "Failed to update task status",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await fetch(`${API_URL}/tasks/${id}`, {
            method: "DELETE",
          });

          if (!response.ok) {
            throw new Error("Failed to delete task");
          }

          // Remove task from local state
          setTasks(tasks.filter((task) => task.id !== id));

          Swal.fire({
            title: "Deleted!",
            text: "Your task has been deleted",
            icon: "success",
            timer: 1500,
            showConfirmButton: false,
          });
        } catch (error) {
          console.error("Error deleting task:", error);
          Swal.fire({
            title: "Error!",
            text: "Failed to delete task",
            icon: "error",
            confirmButtonText: "OK",
          });
        }
      }
    });
  };

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case "high":
        return "bg-danger";
      case "medium":
        return "bg-warning";
      case "low":
        return "bg-info";
      default:
        return "bg-secondary";
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "No due date";
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Tasks</h2>
        <div className="btn-group">
          <button
            className={`btn ${
              filter === "all" ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`btn ${
              filter === "pending" ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setFilter("pending")}
          >
            Pending
          </button>
          <button
            className={`btn ${
              filter === "completed" ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : tasks.length === 0 ? (
        <div className="alert alert-info">
          No tasks found.{" "}
          <Link to="/add" className="alert-link">
            Add a new task
          </Link>
          .
        </div>
      ) : (
        <div className="list-group">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="list-group-item list-group-item-action"
            >
              <div className="d-flex w-100 justify-content-between align-items-center">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={task.is_completed}
                    onChange={() =>
                      handleToggleComplete(task.id, task.is_completed)
                    }
                    id={`task-${task.id}`}
                  />
                  <label
                    className={`form-check-label ${
                      task.is_completed
                        ? "text-decoration-line-through text-muted"
                        : ""
                    }`}
                    htmlFor={`task-${task.id}`}
                  >
                    <h5 className="mb-1">{task.title}</h5>
                  </label>
                </div>
                <div className="d-flex align-items-center">
                  <span
                    className={`badge ${getPriorityBadgeClass(
                      task.priority
                    )} me-2`}
                  >
                    {task.priority || "medium"}
                  </span>
                  <small className="text-muted me-3">
                    Due: {formatDate(task.due_date)}
                  </small>
                  <div className="btn-group">
                    <Link
                      to={`/edit/${task.id}`}
                      className="btn btn-sm btn-outline-primary"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="btn btn-sm btn-outline-danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
              {task.description && (
                <p className="mb-1 mt-2 text-muted">{task.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
