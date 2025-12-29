

// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import api from "../services/api";
// import { toast } from "react-toastify";
// import AdminSidebar from "../components/AdminSidebar";

// export default function EditProject() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     start_date: "",
//     end_date: "",
//     budget: ""
//   });

//   const [loading, setLoading] = useState(true);

//   // 🔹 Load project data
//   useEffect(() => {
//     api.get(`/auth/project-view.php?id=${id}`)
//       .then((res) => {
//         const p = res.data.project;
//         setForm({
//           name: p.name || "",
//           description: p.description || "",
//           start_date: p.start_date || "",
//           end_date: p.end_date || "",
//           budget: p.budget || ""
//         });
//       })
//       .catch(() => toast.error("Failed to load project"))
//       .finally(() => setLoading(false));
//   }, [id]);

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await api.post("/auth/project-update.php", {
//         id,
//         ...form
//       });

//       toast.success("Project updated successfully");
//       navigate("/admin/projects");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Update failed");
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex h-screen bg-gray-100">
//         <AdminSidebar />
//         <main className="flex-1 p-8 flex items-center justify-center">
//           <div className="text-center">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
//             <p className="mt-4 text-gray-600">Loading project details...</p>
//           </div>
//         </main>
//       </div>
//     );
//   }

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <AdminSidebar />

//       {/* Main Content */}
//       <main className="flex-1 p-8 overflow-auto">
//         <div className="max-w-3xl mx-auto">
//           {/* Header */}
//           <div className="mb-8">
//             <button
//               onClick={() => navigate("/admin/projects")}
//               className="flex items-center text-sm text-gray-600 hover:text-gray-800 mb-4"
//             >
//               <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
//               </svg>
//               Back to Projects
//             </button>
//             <h1 className="text-2xl font-bold text-gray-800">Edit Project</h1>
//             <p className="text-gray-600 mt-1">Update project information below</p>
//           </div>

//           {/* Form */}
//           <div className="bg-white rounded-xl shadow-sm overflow-hidden">
//             <div className="p-8">
//               <form onSubmit={handleSubmit} className="space-y-6">
                
//                 {/* Project Name */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Project Name *
//                   </label>
//                   <input
//                     name="name"
//                     value={form.name}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
//                     placeholder="Enter project name"
//                   />
//                 </div>

//                 {/* Description */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Description
//                   </label>
//                   <textarea
//                     name="description"
//                     value={form.description}
//                     onChange={handleChange}
//                     rows={4}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
//                     placeholder="Add project description..."
//                   />
//                 </div>

//                 {/* Date Range */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Project Timeline
//                   </label>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-xs text-gray-500 mb-1">Start Date</label>
//                       <input
//                         type="date"
//                         name="start_date"
//                         value={form.start_date}
//                         onChange={handleChange}
//                         className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs text-gray-500 mb-1">End Date</label>
//                       <input
//                         type="date"
//                         name="end_date"
//                         value={form.end_date}
//                         onChange={handleChange}
//                         className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 {/* Budget */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Budget
//                   </label>
//                   <div className="relative">
//                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                       <span className="text-gray-500">$</span>
//                     </div>
//                     <input
//                       type="number"
//                       name="budget"
//                       value={form.budget}
//                       onChange={handleChange}
//                       className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//                       placeholder="0.00"
//                       min="0"
//                       step="0.01"
//                     />
//                   </div>
                 
//                 </div>

//                 {/* Divider */}
//                 <div className="border-t pt-6">
//                   <div className="flex justify-end space-x-3">
//                     <button
//                       type="button"
//                       onClick={() => navigate("/admin/projects")}
//                       className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition font-medium"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       type="submit"
//                       className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
//                     >
//                       Update Project
//                     </button>
//                   </div>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";
import AdminSidebar from "../components/AdminSidebar";

export default function EditProject() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    priority: "MEDIUM",
    status: "ASSIGNED", // Changed from empty to default
    start_date: "",
    end_date: "",
    budget: ""
  });

  const [loading, setLoading] = useState(true);

  // 🔹 Load project data
  useEffect(() => {
    api.get(`/auth/project-view.php?id=${id}`)
      .then((res) => {
        const p = res.data.project;
        setForm({
          name: p.name || "",
          description: p.description || "",
          priority: p.priority || "MEDIUM",
          status: p.status || "ASSIGNED",
          start_date: p.start_date || "",
          end_date: p.end_date || "",
          budget: p.budget || ""
        });
      })
      .catch(() => toast.error("Failed to load project"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/project-update.php", {
        id,
        ...form
      });

      toast.success("Project updated successfully");
      navigate("/admin/projects");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-100">
        <AdminSidebar />
        <main className="flex-1 p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading project details...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => navigate("/admin/projects")}
              className="flex items-center text-sm text-gray-600 hover:text-gray-800 mb-4"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Projects
            </button>
            <h1 className="text-2xl font-bold text-gray-800">Edit Project</h1>
            <p className="text-gray-600 mt-1">Update project information below</p>
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Project Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Name *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    placeholder="Enter project name"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
                    placeholder="Add project description..."
                  />
                </div>

                {/* Status & Priority */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Status Dropdown */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status *
                    </label>
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                    >
                      <option value="PLANNING">📋 Planning</option>
                      <option value="IN_PROGRESS">🚀 In Progress</option>
                      <option value="BLOCKED">🚫 Blocked</option>
                      <option value="COMPLETED">✅ Completed</option>
                      <option value="CANCELLED">❌ Cancelled</option>
                    </select>
                  </div>

                  {/* Priority Dropdown */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority *
                    </label>
                    <select
                      name="priority"
                      value={form.priority}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                    >
                      <option value="LOW">🟢 Low</option>
                      <option value="MEDIUM">🟡 Medium</option>
                      <option value="HIGH">🟠 High</option>
                      <option value="URGENT">🔴 Urgent</option>
                    </select>
                  </div>
                </div>

                {/* Date Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Timeline
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Start Date</label>
                      <input
                        type="date"
                        name="start_date"
                        value={form.start_date}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">End Date</label>
                      <input
                        type="date"
                        name="end_date"
                        value={form.end_date}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Budget
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500">$</span>
                    </div>
                    <input
                      type="number"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t pt-6">
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => navigate("/admin/projects")}
                      className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Update Project
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}