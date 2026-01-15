


import { useState } from "react";

export default function Tasks({
  tasks,
  teamMembers = [],
  onAddTask,
   currentUser,  
  onUpdateTask,
  onDeleteTask
}) {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const [editTask, setEditTask] = useState(null);
  const [deleteTaskId, setDeleteTaskId] = useState(null);

  /* ➕ ADD TASK */
  const handleSubmit = async () => {
    if (!taskTitle.trim()) return;

    const success = await onAddTask(
      taskTitle,
      taskDesc,
      assignedTo ? Number(assignedTo) : null
    );

    if (success) {
      setTaskTitle("");
      setTaskDesc("");
      setAssignedTo("");
    }
  };

  /* ✏️ UPDATE TASK */
  const handleUpdate = async () => {
    const success = await onUpdateTask({
      ...editTask,
      assigned_to: editTask.assigned_to
        ? Number(editTask.assigned_to)
        : null
    });

    if (success) setEditTask(null);
  };

  /* 🗑 CONFIRM DELETE */
  const confirmDelete = async () => {
    const success = await onDeleteTask(deleteTaskId);
    if (success) setDeleteTaskId(null);
  };

  return (
    <section className="mb-8 relative">
      <h3 className="text-xl font-semibold mb-3">Tasks</h3>

      {/* ➕ ADD TASK */}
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
          rows="2"
        />

        <select
          value={assignedTo}
          onChange={e => setAssignedTo(e.target.value)}
          className="w-full border rounded px-3 py-2"
        >
          <option value="">Unassigned</option>
          {teamMembers.map(u => (
            <option key={u.id} value={u.id}>{u.name}</option>
          ))}
        </select>

        <button
          onClick={handleSubmit}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Add Task
        </button>
      </div>

      {/* 📋 TASK LIST */}
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks created.</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map(t => (
            <li key={t.id} className="bg-white p-4 rounded-lg shadow-sm">
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold">{t.title}</p>

                  {t.description && (
                    <p className="text-sm text-gray-600 mt-1">{t.description}</p>
                  )}

                  <p className="text-xs text-gray-500 mt-1">
                    Created by {t.created_by_name}
                  </p>

                  <p className="text-xs">
                    Assigned to: <b>{t.assigned_to_name || "Unassigned"}</b>
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    Created: {new Date(t.created_at).toLocaleString()}
                    {t.updated_at && (
                      <> · Updated: {new Date(t.updated_at).toLocaleString()}</>
                    )}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-600">
                    {t.status}
                  </span>

                  <button
                    type="button"
                    onClick={() => setEditTask({ ...t })}
                    className="text-sm px-3 py-1 border rounded hover:bg-gray-100"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTaskId(t.id)}
                    className="text-sm px-3 py-1 border border-red-500 text-red-600 rounded hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* ✏️ EDIT MODAL */}
      {editTask && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md space-y-4">
            <h3 className="text-lg font-semibold">Edit Task</h3>

            <input
              value={editTask.title}
              onChange={e => setEditTask({ ...editTask, title: e.target.value })}
              className="w-full border rounded px-3 py-2"
            />

            <textarea
              value={editTask.description || ""}
              onChange={e =>
                setEditTask({ ...editTask, description: e.target.value })
              }
              className="w-full border rounded px-3 py-2"
              rows="2"
            />

            <select
              value={editTask.status}
              onChange={e =>
                setEditTask({ ...editTask, status: e.target.value })
              }
              className="w-full border rounded px-3 py-2"
            >
              <option value="TODO">TODO</option>
              <option value="IN_PROGRESS">IN PROGRESS</option>
              <option value="DONE">DONE</option>
            </select>

            <select
              value={editTask.assigned_to ?? ""}
              onChange={e =>
                setEditTask({
                  ...editTask,
                  assigned_to: e.target.value
                    ? Number(e.target.value)
                    : null
                })
              }
              className="w-full border rounded px-3 py-2"
            >
              <option value="">Unassigned</option>
              {teamMembers.map(u => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditTask(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-indigo-600 text-white rounded"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🗑 DELETE CONFIRM MODAL */}
      {deleteTaskId !== null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-sm space-y-4">
            <h3 className="text-lg font-semibold text-red-600">
              Delete Task?
            </h3>

            <p className="text-sm text-gray-600">
              This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteTaskId(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}


