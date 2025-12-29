import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function ProjectTasks({ projectId }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchTasks();
  }, [projectId]);

  const fetchTasks = () => {
    api.get(`/auth/project-tasks.php?project_id=${projectId}`)
      .then(res => setTasks(res.data.tasks || []));
  };

  const handleAddTask = async () => {
    if (!title.trim()) return toast.error("Title required");

    await api.post("/auth/task-create.php", {
      project_id: projectId,
      title,
      description
    });

    setTitle("");
    setDescription("");
    fetchTasks();
  };

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-3">Tasks</h3>

      {/* Add Task */}
      <div className="space-y-2 mb-4">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Task title"
          className="w-full border px-3 py-2 rounded"
        />

        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Description (optional)"
          className="w-full border px-3 py-2 rounded"
        />

        <button
          onClick={handleAddTask}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Add Task
        </button>
      </div>

      {/* Task List */}
      {tasks.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map(t => (
            <li key={t.id} className="border p-3 rounded">
              <p className="font-medium">{t.title}</p>
              {t.description && <p className="text-sm">{t.description}</p>}
              <p className="text-xs text-gray-500">
                Created by {t.created_by_name} • {new Date(t.created_at).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
