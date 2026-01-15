// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/api";
// import { toast } from "react-toastify";
// import UserSidebar from "../components/UserSidebar";

// export default function MyProjects() {
//   const [projects, setProjects] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     api.get("/auth/user-projects.php")
//       .then(res => setProjects(res.data.projects || []))
//       .catch(() => toast.error("Failed to load projects"))
//       .finally(() => setLoading(false));
//   }, []);

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <UserSidebar />

//       {/* Main */}
//       <main className="flex-1 p-8 overflow-auto">

//         {/* 🔙 Back to Dashboard */}
//         <div className="mb-4">
//           <button
//             onClick={() => navigate("/user")}
//             className="flex items-center text-sm text-gray-600 hover:text-gray-800"
//           >
//             ← Back to Dashboard
//           </button>
//         </div>

//         {/* Header */}
//         <div className="mb-6">
//           <h2 className="text-2xl font-bold">My Assigned Projects</h2>
//           <p className="text-gray-600">Projects assigned to you</p>
//         </div>

//         {/* Content */}
//         {loading ? (
//           <p className="text-gray-500">Loading...</p>
//         ) : projects.length === 0 ? (
//           <div className="bg-white rounded-xl shadow-sm p-8 text-center">
//             <p className="text-gray-500 text-lg">
//               No projects assigned to you yet.
//             </p>
//             <p className="text-gray-400 text-sm mt-2">
//               Your admin will assign projects to you here.
//             </p>
//           </div>
//         ) : (
//           <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
//             <table className="min-w-full text-sm">
//               <thead className="bg-gray-50 border-b">
//                 <tr>
//                   <th className="px-6 py-3 text-left">Name</th>
//                   <th className="px-6 py-3 text-left">Priority</th>
//                   <th className="px-6 py-3 text-left">Status</th>
//                   <th className="px-6 py-3 text-left">Assigned By</th>
//                   <th className="px-6 py-3 text-left">Action</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y">
//                 {projects.map(p => (
//                   <tr key={p.id} className="hover:bg-gray-50">
//                     <td className="px-6 py-3 font-medium">
//                       {p.name}
//                     </td>

//                     <td className="px-6 py-3">
//                       <span
//                         className={`px-2 py-1 rounded-full text-xs ${
//                           p.priority === "HIGH"
//                             ? "bg-red-100 text-red-600"
//                             : p.priority === "MEDIUM"
//                             ? "bg-yellow-100 text-yellow-600"
//                             : "bg-green-100 text-green-600"
//                         }`}
//                       >
//                         {p.priority}
//                       </span>
//                     </td>

//                     <td className="px-6 py-3">
//                       <span
//                         className={`px-2 py-1 rounded-full text-xs ${
//                           p.status === "IN_PROGRESS"
//                             ? "bg-orange-100 text-orange-600"
//                             : p.status === "ASSIGNED"
//                             ? "bg-blue-100 text-blue-600"
//                             : p.status === "BLOCKED"
//                             ? "bg-red-100 text-red-600"
//                             : "bg-green-100 text-green-600"
//                         }`}
//                       >
//                         {p.status.replace("_", " ")}
//                       </span>
//                     </td>

//                     <td className="px-6 py-3">
//                       {p.owner_name}
//                     </td>

//                     <td className="px-6 py-3">
//                       <button
//                         onClick={() => navigate(`/user/projects/${p.id}`)}
//                         className="px-4 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-sm transition-colors"
//                       >
//                         View
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";
import UserSidebar from "../components/UserSidebar";

export default function MyProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/auth/user-projects.php")
      .then(res => setProjects(res.data.projects || []))
      .catch(() => toast.error("Failed to load projects"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      {/* Sidebar */}
      <UserSidebar />

      {/* Main */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-auto">

        {/* 🔙 Back to Dashboard */}
        <div className="mb-3 sm:mb-4">
          <button
            onClick={() => navigate("/user")}
            className="flex items-center text-xs sm:text-sm text-gray-600 hover:text-gray-800"
          >
            ← Back to Dashboard
          </button>
        </div>

        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold">My Assigned Projects</h2>
          <p className="text-gray-600 text-sm sm:text-base">Projects assigned to you</p>
        </div>

        {/* Content */}
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : projects.length === 0 ? (
          <div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-6 md:p-8 text-center">
            <p className="text-gray-500 text-base sm:text-lg">
              No projects assigned to you yet.
            </p>
            <p className="text-gray-400 text-xs sm:text-sm mt-1 sm:mt-2">
              Your admin will assign projects to you here.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden">
            {/* Mobile/Tablet Card View */}
            <div className="md:hidden divide-y">
              {projects.map(p => (
                <div key={p.id} className="p-4 hover:bg-gray-50">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-gray-800">{p.name}</h3>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        p.priority === "HIGH"
                          ? "bg-red-100 text-red-600"
                          : p.priority === "MEDIUM"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {p.priority}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500">Status:</span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        p.status === "IN_PROGRESS"
                          ? "bg-orange-100 text-orange-600"
                          : p.status === "ASSIGNED"
                          ? "bg-blue-100 text-blue-600"
                          : p.status === "BLOCKED"
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {p.status.replace("_", " ")}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-gray-500">Assigned By:</span>
                    <span className="text-sm font-medium">{p.owner_name}</span>
                  </div>
                  
                  <button
                    onClick={() => navigate(`/user/projects/${p.id}`)}
                    className="w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-sm transition-colors"
                  >
                    View Project
                  </button>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 md:px-6 py-3 text-left">Name</th>
                    <th className="px-4 md:px-6 py-3 text-left">Priority</th>
                    <th className="px-4 md:px-6 py-3 text-left">Status</th>
                    <th className="px-4 md:px-6 py-3 text-left">Assigned By</th>
                    <th className="px-4 md:px-6 py-3 text-left">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {projects.map(p => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="px-4 md:px-6 py-3 font-medium">
                        {p.name}
                      </td>

                      <td className="px-4 md:px-6 py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            p.priority === "HIGH"
                              ? "bg-red-100 text-red-600"
                              : p.priority === "MEDIUM"
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-green-100 text-green-600"
                          }`}
                        >
                          {p.priority}
                        </span>
                      </td>

                      <td className="px-4 md:px-6 py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            p.status === "IN_PROGRESS"
                              ? "bg-orange-100 text-orange-600"
                              : p.status === "ASSIGNED"
                              ? "bg-blue-100 text-blue-600"
                              : p.status === "BLOCKED"
                              ? "bg-red-100 text-red-600"
                              : "bg-green-100 text-green-600"
                          }`}
                        >
                          {p.status.replace("_", " ")}
                        </span>
                      </td>

                      <td className="px-4 md:px-6 py-3">
                        {p.owner_name}
                      </td>

                      <td className="px-4 md:px-6 py-3">
                        <button
                          onClick={() => navigate(`/user/projects/${p.id}`)}
                          className="px-3 md:px-4 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-xs md:text-sm transition-colors"
                        >
                          View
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