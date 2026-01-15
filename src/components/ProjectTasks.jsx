// import { useEffect, useState } from "react";
// import api from "../services/api";
// import { toast } from "react-toastify";

// export default function ProjectTasks({ projectId }) {
//   const [tasks, setTasks] = useState([]);
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");

//   useEffect(() => {
//     fetchTasks();
//   }, [projectId]);

//   const fetchTasks = () => {
//     api.get(`/auth/project-tasks.php?project_id=${projectId}`)
//       .then(res => setTasks(res.data.tasks || []));
//   };

//   const handleAddTask = async () => {
//     if (!title.trim()) return toast.error("Title required");

//     await api.post("/auth/task-create.php", {
//       project_id: projectId,
//       title,
//       description
//     });

//     setTitle("");
//     setDescription("");
//     fetchTasks();
//   };

//   return (
//     <div className="mt-6 sm:mt-8">
//       <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Tasks</h3>

//       {/* Add Task */}
//       <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
//         <input
//           value={title}
//           onChange={e => setTitle(e.target.value)}
//           placeholder="Task title"
//           className="w-full border px-3 py-1.5 sm:py-2 rounded text-sm sm:text-base"
//         />

//         <textarea
//           value={description}
//           onChange={e => setDescription(e.target.value)}
//           placeholder="Description (optional)"
//           className="w-full border px-3 py-1.5 sm:py-2 rounded text-sm sm:text-base"
//           rows="2"
//         />

//         <button
//           onClick={handleAddTask}
//           className="bg-indigo-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded text-sm sm:text-base"
//         >
//           Add Task
//         </button>
//       </div>

//       {/* Task List */}
//       {tasks.length === 0 ? (
//         <p className="text-sm sm:text-base">No tasks yet</p>
//       ) : (
//         <ul className="space-y-2 sm:space-y-3">
//           {tasks.map(t => (
//             <li key={t.id} className="border p-2 sm:p-3 rounded">
//               <p className="font-medium text-sm sm:text-base">{t.title}</p>
//               {t.description && <p className="text-xs sm:text-sm mt-1">{t.description}</p>}
//               <p className="text-xs text-gray-500 mt-1 sm:mt-2">
//                 Created by {t.created_by_name} • {new Date(t.created_at).toLocaleString()}
//               </p>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function ProjectTasks({ projectId }) {
  const [tasks, setTasks] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const [editTask, setEditTask] = useState(null);
  const [deleteTaskId, setDeleteTaskId] = useState(null);

  /* 🔄 LOAD DATA */
  useEffect(() => {
    fetchTasks();
    fetchTeamMembers();
  }, [projectId]);

  const fetchTasks = () => {
    api
      .get(`/auth/project-tasks.php?project_id=${projectId}`)
      .then(res => setTasks(res.data.tasks || []))
      .catch(() => toast.error("Failed to load tasks"));
  };

  const fetchTeamMembers = () => {
    api
      .get(`/auth/project-users.php?project_id=${projectId}`)
      .then(res => setTeamMembers(res.data.users || []));
  };

  /* ➕ ADD TASK */
  const handleAddTask = async () => {
    if (!taskTitle.trim()) return toast.error("Task title required");

    try {
      await api.post("/auth/task-create.php", {
        project_id: projectId,
        title: taskTitle,
        description: taskDesc,
        assigned_to: assignedTo ? Number(assignedTo) : null
      });

      toast.success("Task added");
      setTaskTitle("");
      setTaskDesc("");
      setAssignedTo("");
      fetchTasks();
    } catch {
      toast.error("Failed to add task");
    }
  };

  /* ✏️ UPDATE TASK */
  const handleUpdateTask = async () => {
    try {
      await api.post("/auth/task-update.php", {
        task_id: editTask.id,
        title: editTask.title,
        description: editTask.description,
        status: editTask.status,
        assigned_to: editTask.assigned_to
          ? Number(editTask.assigned_to)
          : null
      });

      toast.success("Task updated");
      setEditTask(null);
      fetchTasks();
    } catch {
      toast.error("Failed to update task");
    }
  };

  /* 🗑 DELETE TASK */
  const confirmDelete = async () => {
    try {
      await api.post("/auth/task-delete.php", {
        task_id: deleteTaskId
      });

      toast.success("Task deleted");
      setDeleteTaskId(null);
      fetchTasks();
    } catch {
      toast.error("Failed to delete task");
    }
  };

  return (
    <section className="space-y-6">
      {/* ➕ ADD TASK */}
      <div className="bg-white p-4 rounded-lg shadow-sm space-y-3">
        <input
          placeholder="Task title"
          value={taskTitle}
          onChange={e => setTaskTitle(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />

        <textarea
          placeholder="Task description"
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
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleAddTask}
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
                    <p className="text-sm text-gray-600 mt-1">
                      {t.description}
                    </p>
                  )}

                  <p className="text-xs text-gray-500 mt-1">
                    Created by {t.created_by_name}
                  </p>

                  <p className="text-xs">
                    Assigned to:{" "}
                    <b>{t.assigned_to_name || "Unassigned"}</b>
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
                    onClick={() => setEditTask({ ...t })}
                    className="px-3 py-1 text-sm border rounded hover:bg-gray-100"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => setDeleteTaskId(t.id)}
                    className="px-3 py-1 text-sm border border-red-500 text-red-600 rounded hover:bg-red-50"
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
              onChange={e =>
                setEditTask({ ...editTask, title: e.target.value })
              }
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
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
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
                onClick={handleUpdateTask}
                className="px-4 py-2 bg-indigo-600 text-white rounded"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🗑 DELETE CONFIRM MODAL */}
      {deleteTaskId && (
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
