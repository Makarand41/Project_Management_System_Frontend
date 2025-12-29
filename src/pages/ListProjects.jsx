
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import api from "../services/api";
// import AdminSidebar from "../components/AdminSidebar";
// import AddProjectUsers from "./AddProjectUsers";

// export default function ListProjects() {
//   const navigate = useNavigate();
//   const [projects, setProjects] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [showModal, setShowModal] = useState(false);
//   const [selectedProject, setSelectedProject] = useState(null);

//   useEffect(() => {
//     fetchProjects();
//   }, []);

//   const fetchProjects = () => {
//     api.get("/auth/projects-list.php")
//       .then(res => setProjects(res.data.projects || []))
//       .catch(() => toast.error("Failed to load projects"))
//       .finally(() => setLoading(false));
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this project?")) return;

//     try {
//       await api.delete("/auth/project-delete.php", { data: { id } });
//       toast.success("Project deleted successfully");
//       fetchProjects();
//     } catch {
//       toast.error("Failed to delete project");
//     }
//   };

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <AdminSidebar />

//       {/* Main */}
//       <main className="flex-1 p-8 overflow-auto">
//         {/* Header */}
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="text-2xl font-bold">All Projects</h2>
//           <button
//             onClick={() => navigate("/admin")}
//             className="text-sm text-indigo-600 hover:underline"
//           >
//             ← Back to Dashboard
//           </button>
//         </div>

//         {loading ? (
//           <p>Loading...</p>
//         ) : projects.length === 0 ? (
//           <p>No projects found.</p>
//         ) : (
//           <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
//             <table className="min-w-full text-sm">
//               <thead className="bg-gray-50 border-b">
//                 <tr>
//                   <th className="px-6 py-3 text-left">Name</th>
//                   <th className="px-6 py-3 text-left">Priority</th>
//                   <th className="px-6 py-3 text-left">Start</th>
//                   <th className="px-6 py-3 text-left">End</th>
//                   <th className="px-6 py-3 text-left">Owner</th>
//                   <th className="px-6 py-3 text-left">Actions</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y">
//                 {projects.map(p => (
//                   <tr key={p.id} className="hover:bg-gray-50">
//                     <td className="px-6 py-3 font-medium">{p.name}</td>
//                     <td className="px-6 py-3">{p.priority}</td>
//                     <td className="px-6 py-3">{p.start_date || "-"}</td>
//                     <td className="px-6 py-3">{p.end_date || "-"}</td>
//                     <td className="px-6 py-3">{p.owner_name}</td>

//                     <td className="px-6 py-3 flex gap-2">
//                       <button
//                         onClick={() => navigate(`/admin/projects/${p.id}`)}
//                         className="px-3 py-1 bg-green-500 text-white rounded text-xs"
//                       >
//                         View
//                       </button>

//                       <button
//                         onClick={() => navigate(`/admin/projects/edit/${p.id}`)}
//                         className="px-3 py-1 bg-yellow-500 text-white rounded text-xs"
//                       >
//                         Edit
//                       </button>

//                       <button
//                         onClick={() => handleDelete(p.id)}
//                         className="px-3 py-1 bg-red-500 text-white rounded text-xs"
//                       >
//                         Delete
//                       </button>

//                       <button
//                         onClick={() => {
//                           setSelectedProject(p.id);
//                           setShowModal(true);
//                         }}
//                         className="px-3 py-1 bg-indigo-600 text-white rounded text-xs"
//                       >
//                         Users
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}

//         {/* Users Modal */}
//         {showModal && (
//           <AddProjectUsers
//             projectId={selectedProject}
//             onClose={() => setShowModal(false)}
//           />
//         )}
//       </main>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import AdminSidebar from "../components/AdminSidebar";

export default function ListProjects() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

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
     // await api.delete("/auth/project-delete.php", { data: { id } });
    await api.delete("/auth/project-delete.php", { 
  data: { id } 
});
      toast.success("Project deleted successfully");
      fetchProjects();
    } catch {
      toast.error("Failed to delete project");
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main */}
      <main className="flex-1 p-8 overflow-auto">
        {/* Header with Back Button */}
        <div className="mb-8">
          {/* Back to Dashboard Button */}
          <button
            onClick={() => navigate("/admin")}
            className="flex items-center text-sm text-gray-600 hover:text-gray-800 mb-4 group"
          >
            <svg 
              className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">All Projects</h1>
              <p className="text-gray-600 mt-1">Manage and oversee all your projects</p>
            </div>
            
            <button
              onClick={() => navigate("/admin/add-project")}
              className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Project
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : projects.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-700 mb-2">No projects yet</h3>
            <p className="text-gray-500 mb-6">Get started by creating your first project</p>
            <button
              onClick={() => navigate("/admin/add-project")}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium"
            >
              Create First Project
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">End Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                
                <tbody className="divide-y divide-gray-200">
                  {projects.map(p => (
                    <tr key={p.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{p.name}</div>
                      
                      </td>
                      
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          p.priority === 'HIGH' ? 'bg-red-100 text-red-800' :
                          p.priority === 'MEDIUM' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {p.priority}
                        </span>
                      </td>
                      
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {p.start_date || "-"}
                      </td>
                      
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {p.end_date || "-"}
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{p.owner_name}</div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => navigate(`/admin/projects/${p.id}`)}
                            className="px-3 py-1.5 text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition"
                            title="View Details"
                          >
                            View
                          </button>
                          
                          <button
                            onClick={() => navigate(`/admin/projects/edit/${p.id}`)}
                            className="px-3 py-1.5 text-xs bg-yellow-50 hover:bg-yellow-100 text-yellow-700 rounded-lg transition"
                            title="Edit Project"
                          >
                            Edit
                          </button>
                          
                          <button
                            onClick={() => handleDelete(p.id)}
                            className="px-3 py-1.5 text-xs bg-red-50 hover:bg-red-100 text-red-700 rounded-lg transition"
                            title="Delete Project"
                          >
                            Delete
                          </button>
                          
                          <button
                            onClick={() => navigate(`/admin/projects/${p.id}/users`)}
                            className="px-3 py-1.5 text-xs bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg transition"
                            title="Manage Users"
                          >
                            Users
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Footer with project count */}
            <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">
                  Showing <span className="font-medium">{projects.length}</span> project{projects.length !== 1 ? 's' : ''}
                </p>
                <div className="text-sm text-gray-500">
                  Last updated: {new Date().toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}