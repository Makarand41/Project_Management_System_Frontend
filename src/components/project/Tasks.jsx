import { useState } from "react";

export default function Tasks({ tasks, onAddTask }) {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");

  const handleSubmit = async () => {
    if (!taskTitle.trim()) return;
    const success = await onAddTask(taskTitle, taskDesc);
    if (success) {
      setTaskTitle("");
      setTaskDesc("");
    }
  };

  return (
    <section className="mb-8">
      <h3 className="text-xl font-semibold mb-3">Tasks</h3>

      {/* Add Task */}
      <div className="bg-white p-4 rounded-lg shadow-sm mb-4 space-y-3">
        <input
          placeholder="Task title"
          value={taskTitle}
          onChange={e => setTaskTitle(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />

        <textarea
          placeholder="Task description (optional)"
          value={taskDesc}
          onChange={e => setTaskDesc(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />

        <button
          onClick={handleSubmit}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Add Task
        </button>
      </div>

      {/* Task List */}
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks created.</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map(t => (
            <li
              key={t.id}
              className="bg-white p-4 rounded-lg shadow-sm flex justify-between"
            >
              <div>
                <p className="font-semibold">{t.title}</p>
                {t.description && (
                  <p className="text-sm text-gray-600">{t.description}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  Created by {t.created_by_name}
                </p>
              </div>

              <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-600">
                {t.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}