

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import AdminSidebar from "../components/AdminSidebar";

export default function ListProjects() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Filters
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = () => {
    api.get("/auth/projects-list.php")
      .then(res => setProjects(res.data.projects || []))
      .catch(() => toast.error("Failed to load projects"))
      .finally(() => setLoading(false));
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;

    try {
      await api.delete("/auth/project-delete.php", { data: { id } });
      toast.success("Project deleted successfully");
      fetchProjects();
    } catch {
      toast.error("Failed to delete project");
    }
  };

  const statusBadge = (status) => {
    switch (status) {
      case "PLANNING": return "bg-gray-100 text-gray-700";
      case "IN_PROGRESS": return "bg-yellow-100 text-yellow-700";
      case "BLOCKED": return "bg-red-100 text-red-700";
      case "COMPLETED": return "bg-green-100 text-green-700";
      case "CANCELLED": return "bg-gray-200 text-gray-600";
      default: return "bg-blue-100 text-blue-700";
    }
  };

  // 🔹 FILTER LOGIC
  const filteredProjects = projects.filter(p => {
    const statusMatch =
      statusFilter === "ALL" || p.status === statusFilter;
    const priorityMatch =
      priorityFilter === "ALL" || p.priority === priorityFilter;
    return statusMatch && priorityMatch;
  });

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      <AdminSidebar />

      <main className="flex-1 p-4 sm:p-6 overflow-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <button
            onClick={() => navigate("/admin")}
            className="text-xs sm:text-sm text-gray-600 hover:text-gray-800 mb-2 sm:mb-4"
          >
            ← Back to Dashboard
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold">All Projects</h1>
              <p className="text-gray-600 text-sm sm:text-base">Manage and oversee projects</p>
            </div>

            <button
              onClick={() => navigate("/admin/add-project")}
              className="bg-indigo-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base self-start sm:self-auto"
            >
              + New Project
            </button>
          </div>
        </div>

        {/* 🔹 FILTER BAR */}
        <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm mb-4 sm:mb-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
          <div className="w-full sm:w-auto">
            <label className="block text-xs text-gray-500 mb-1">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full border rounded px-3 py-1.5 sm:py-2 text-sm"
            >
              <option value="ALL">All</option>
              <option value="PLANNING">Planning</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="BLOCKED">Blocked</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          <div className="w-full sm:w-auto">
            <label className="block text-xs text-gray-500 mb-1">Priority</label>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full border rounded px-3 py-1.5 sm:py-2 text-sm"
            >
              <option value="ALL">All</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="URGENT">Urgent</option>
            </select>
          </div>

          <button
            onClick={() => {
              setStatusFilter("ALL");
              setPriorityFilter("ALL");
            }}
            className="text-sm text-indigo-600 mt-2 sm:mt-6 self-start sm:self-auto"
          >
            Clear
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-6 sm:py-10">
            <div className="animate-spin h-8 w-8 sm:h-10 sm:w-10 border-b-2 border-indigo-600 rounded-full"></div>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="bg-white p-6 sm:p-8 md:p-10 rounded-lg sm:rounded-xl text-center">
            <p className="text-gray-500 text-sm sm:text-base">No projects found</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden">
            {/* Mobile/Tablet Card View */}
            <div className="md:hidden divide-y">
              {filteredProjects.map(p => (
                <div key={p.id} className="p-3 sm:p-4 hover:bg-gray-50">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-gray-900 text-sm sm:text-base">{p.name}</h3>
                    <span className={`px-2 py-1 text-xs rounded ${statusBadge(p.status)}`}>
                      {p.status.replace("_", " ")}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                    <div>
                      <span className="text-gray-500 text-xs">Priority:</span>
                      <div className="mt-1">
                        <span className="px-2 py-1 text-xs rounded bg-indigo-100 text-indigo-700">
                          {p.priority}
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-500 text-xs">Owner:</span>
                      <div className="font-medium mt-1">{p.owner_name}</div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    <button
                      onClick={() => navigate(`/admin/projects/${p.id}`)}
                      className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded"
                    >
                      View
                    </button>
                    <button
                      onClick={() => navigate(`/admin/projects/edit/${p.id}`)}
                      className="px-2 py-1 text-xs bg-yellow-100 text-yellow-700 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 lg:px-6 py-3 text-left text-xs uppercase">Name</th>
                    <th className="px-4 lg:px-6 py-3 text-left text-xs uppercase">Priority</th>
                    <th className="px-4 lg:px-6 py-3 text-left text-xs uppercase">Status</th>
                    <th className="px-4 lg:px-6 py-3 text-left text-xs uppercase">Owner</th>
                    <th className="px-4 lg:px-6 py-3 text-left text-xs uppercase">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {filteredProjects.map(p => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="px-4 lg:px-6 py-4 font-medium text-sm lg:text-base">{p.name}</td>

                      <td className="px-4 lg:px-6 py-4">
                        <span className="px-2 py-1 text-xs rounded bg-indigo-100 text-indigo-700">
                          {p.priority}
                        </span>
                      </td>

                      <td className="px-4 lg:px-6 py-4">
                        <span className={`px-2 py-1 text-xs rounded ${statusBadge(p.status)}`}>
                          {p.status.replace("_", " ")}
                        </span>
                      </td>

                      <td className="px-4 lg:px-6 py-4 text-sm lg:text-base">{p.owner_name}</td>

                      <td className="px-4 lg:px-6 py-4 space-x-2">
                        <button
                          onClick={() => navigate(`/admin/projects/${p.id}`)}
                          className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded"
                        >
                          View
                        </button>
                        <button
                          onClick={() => navigate(`/admin/projects/edit/${p.id}`)}
                          className="px-3 py-1 text-xs bg-yellow-100 text-yellow-700 rounded"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}