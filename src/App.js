import React, { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [insight, setInsight] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
    status: "Open",
  });
  const [editTask, setEditTask] = useState(null);

  // ✅ Ensure this points to your deployed backend route
  const API_URL = "https://task-manager-backend-1-xshm.onrender.com/tasks";

  const fetchTasks = async () => {
    try {
      const { data } = await axios.get(API_URL);
      setTasks(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const fetchInsights = async () => {
    try {
      const { data } = await axios.get(
        `https://task-manager-backend-1-xshm.onrender.com/tasks/insights`
      );
      setInsight(data.message || "No insights available");
    } catch (error) {
      console.error("Error fetching insights:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, formData);
      setFormData({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: "",
        status: "Open",
      });
      fetchTasks();
      fetchInsights();
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`${API_URL}/${editTask.id}`, formData);
      setEditTask(null);
      setFormData({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: "",
        status: "Open",
      });
      fetchTasks();
      fetchInsights();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const startEdit = (task) => {
    setEditTask(task);
    setFormData({
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.due_date,
      status: task.status,
    });
  };

  // ✅ Run once on mount
  useEffect(() => {
    fetchTasks();
    fetchInsights();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Task Manager</h1>

      {/* Task Form */}
      <form
        onSubmit={editTask ? handleUpdate : handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md max-w-xl mx-auto mb-8"
      >
        <h2 className="text-xl font-semibold mb-4">
          {editTask ? "Update Task" : "Create Task"}
        </h2>

        <input
          type="text"
          placeholder="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="border p-2 w-full mb-3 rounded"
          required
        />

        <textarea
          placeholder="Description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="border p-2 w-full mb-3 rounded"
        />

        <div className="flex gap-3 mb-3">
          <select
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            className="border p-2 rounded w-1/3"
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            className="border p-2 rounded w-1/3"
          >
            <option>Open</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>

          <input
            type="date"
            value={formData.dueDate}
            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
            className="border p-2 rounded w-full"
          />
        </div>

        <button
          type="submit"
          className={`${
            editTask ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"
          } text-white py-2 px-4 rounded`}
        >
          {editTask ? "Update Task" : "Add Task"}
        </button>
      </form>

      {/* Task List */}
      <div className="bg-white p-6 rounded-2xl shadow-md w-full mx-auto mb-8">
        <h2 className="text-xl font-semibold mb-4">Task List</h2>
        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks available</p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b">
                <th className="p-2">Title</th>
                <th className="p-2">Description</th>
                <th className="p-2">Priority</th>
                <th className="p-2">Due Date</th>
                <th className="p-2">Status</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{task.title}</td>
                  <td className="p-2">{task.description}</td>
                  <td className="p-2">{task.priority}</td>
                  <td className="p-2">{task.due_date}</td>
                  <td className="p-2">{task.status}</td>
                  <td className="p-2">
                    <button
                      onClick={() => startEdit(task)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Insights */}
      <div className="bg-blue-50 p-6 rounded-2xl shadow-md max-full mx-auto">
        <h2 className="text-xl font-semibold mb-2">Smart Insights</h2>
        <p className="text-gray-700">{insight}</p>
      </div>
    </div>
  );
}
