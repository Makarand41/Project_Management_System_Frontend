

// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom"; // Changed imports
// import api from "../services/api";
// import { toast } from "react-toastify";
// import AdminSidebar from "../components/AdminSidebar"; // Added sidebar for page

// export default function AddProjectUsers() { // Removed onClose prop
//   const { id } = useParams(); // Get projectId from URL
//   const navigate = useNavigate();
  
//   const [project, setProject] = useState(null); // Added project details
//   const [users, setUsers] = useState([]);
//   const [assignedUsers, setAssignedUsers] = useState([]);
//   const [selected, setSelected] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [loadingAssigned, setLoadingAssigned] = useState(true);
//   const [loadingProject, setLoadingProject] = useState(true);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   useEffect(() => {
//     if (id) {
//       loadData();
//       loadProjectDetails();
//     }
//   }, [id]);

//   const loadProjectDetails = () => {
//     api.get(`/auth/project-view.php?id=${id}`)
//       .then(res => {
//         setProject(res.data.project);
//       })
//       .catch(() => toast.error("Failed to load project details"))
//       .finally(() => setLoadingProject(false));
//   };

//   const loadData = () => {
//     // Load all users for selection
//     api.get("/auth/users-list.php")
//       .then(res => {
//         // Sort users alphabetically by name
//         const sortedUsers = (res.data.users || []).sort((a, b) => 
//           a.name.localeCompare(b.name)
//         );
//         setUsers(sortedUsers);
//       })
//       .catch(() => toast.error("Failed to load users"))
//       .finally(() => setLoading(false));

//     // Load already assigned users for this project
//     api.get(`/auth/project-users.php?project_id=${id}`)
//       .then(res => {
//         const assigned = res.data.users || [];
//         setAssignedUsers(assigned);
        
//         // Pre-select already assigned users
//         const assignedIds = assigned.map(u => u.id);
//         setSelected(assignedIds);
//       })
//       .catch(() => toast.error("Failed to load assigned users"))
//       .finally(() => setLoadingAssigned(false));
//   };

//   const toggleUser = (id) => {
//     setSelected(prev =>
//       prev.includes(id)
//         ? prev.filter(u => u !== id)
//         : [...prev, id]
//     );
//   };

//   const toggleDropdown = () => {
//     setIsDropdownOpen(!isDropdownOpen);
//   };

//   // REMOVE USER FUNCTIONALITY
//   const handleRemoveUser = async (userId, userName) => {
//     if (!window.confirm(`Are you sure you want to remove "${userName}" from this project?`)) {
//       return;
//     }

//     try {
//       await api.post("/auth/remove-user.php", {
//         project_id: id,
//         user_id: userId
//       });

//       // Update local state
//       setAssignedUsers(prev => prev.filter(u => u.id !== userId));
//       setSelected(prev => prev.filter(selectedId => selectedId !== userId));
      
//       toast.success("User removed successfully");
      
//       // Refresh assigned users list
//       loadData();
//     } catch (error) {
//       toast.error("Failed to remove user");
//     }
//   };

//   const handleAssign = async () => {
//     try {
//       await api.post("/auth/project-users-add.php", {
//         project_id: id,
//         user_ids: selected
//       });

//       toast.success("Users updated successfully");
//       navigate(`/admin/projects/${id}`); // Redirect back to project details
//     } catch {
//       toast.error("Failed to update users");
//     }
//   };

//   const isUserAssigned = (userId) => {
//     return assignedUsers.some(u => u.id === userId);
//   };

//   const getSelectedUsersNames = () => {
//     if (selected.length === 0) return "Select users...";
    
//     const selectedNames = selected.map(selectedId => {
//       const user = users.find(u => u.id === selectedId);
//       return user ? user.name : "";
//     }).filter(name => name);
    
//     if (selectedNames.length === 0) return "Select users...";
//     if (selectedNames.length > 2) {
//       return `${selectedNames.slice(0, 2).join(", ")} +${selectedNames.length - 2} more`;
//     }
//     return selectedNames.join(", ");
//   };

//   // Loading state
//   if (loading || loadingAssigned || loadingProject) {
//     return (
//       <div className="flex h-screen bg-gray-100">
//         <AdminSidebar />
//         <main className="flex-1 p-8 flex items-center justify-center">
//           <div className="text-center">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
//             <p className="mt-4 text-gray-600">Loading project users...</p>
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
//         {/* Header with Back Button */}
//         <div className="mb-8">
//           <button
//             onClick={() => navigate(`/admin/projects`)} // Back to ListProjects
//             className="flex items-center text-sm text-gray-600 hover:text-gray-800 mb-4 group"
//           >
//             <svg 
//               className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" 
//               fill="none" 
//               stroke="currentColor" 
//               viewBox="0 0 24 24"
//             >
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
//             </svg>
//             Back to All Projects
//           </button>

//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-2xl font-bold text-gray-800">
//                 Manage Users: {project?.name || "Project"}
//               </h1>
//               <p className="text-gray-600 mt-1">
//                 Assign or remove users from this project
//               </p>
//             </div>
            
//             <button
//               onClick={() => navigate(`/admin/projects/${id}`)}
//               className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
//             >
//               View Project Details
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Left Column: Already Assigned Users */}
//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-lg font-semibold flex items-center">
//                 <span className="mr-2">👥</span> Currently Assigned Users
//               </h2>
//               <span className="text-sm bg-gray-100 text-gray-800 px-3 py-1 rounded-full">
//                 {assignedUsers.length} user{assignedUsers.length !== 1 ? 's' : ''}
//               </span>
//             </div>
            
//             {assignedUsers.length === 0 ? (
//               <div className="text-center py-8 border border-dashed border-gray-300 rounded-lg">
//                 <p className="text-gray-500 mb-2">No users assigned yet</p>
//                 <p className="text-sm text-gray-400">Add users using the panel on the right</p>
//               </div>
//             ) : (
//               <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
//                 {assignedUsers.map(u => (
//                   <div key={`assigned-${u.id}`} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition">
//                     <div>
//                       <p className="font-medium text-gray-800">{u.name}</p>
//                       <p className="text-sm text-gray-500 mt-1">{u.email}</p>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <span className="text-xs bg-gray-200 text-gray-800 px-3 py-1.5 rounded-full">
//                         Assigned
//                       </span>
//                       <button
//                         type="button"
//                         onClick={() => handleRemoveUser(u.id, u.name)}
//                         className="text-sm text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1.5 rounded-lg transition"
//                         title="Remove from project"
//                       >
//                         Remove
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Right Column: Add Users */}
//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <h2 className="text-lg font-semibold mb-6">Add Users to Project</h2>
            
//             {/* User Selection Dropdown */}
//             <div className="mb-6">
//               <h4 className="text-sm font-medium text-gray-700 mb-3">Select Users</h4>
              
//               {/* Custom Dropdown */}
//               <div className="relative">
//                 {/* Dropdown Trigger */}
//                 <button
//                   type="button"
//                   onClick={toggleDropdown}
//                   className="w-full px-4 py-3 text-left border border-gray-300 rounded-lg bg-white flex items-center justify-between hover:bg-gray-50 transition"
//                 >
//                   <span className={selected.length === 0 ? "text-gray-500" : "text-gray-800"}>
//                     {getSelectedUsersNames()}
//                   </span>
//                   <svg 
//                     className={`w-5 h-5 text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
//                     fill="none" 
//                     stroke="currentColor" 
//                     viewBox="0 0 24 24"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                   </svg>
//                 </button>

//                 {/* Dropdown Menu */}
//                 {isDropdownOpen && (
//                   <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
//                     {loading ? (
//                       <div className="px-4 py-3 text-gray-500">Loading users...</div>
//                     ) : (
//                       <div className="py-1">
//                         {/* Select All Option */}
//                         <div 
//                           className="px-4 py-3 hover:bg-gray-100 cursor-pointer border-b"
//                           onClick={() => {
//                             if (selected.length === users.length) {
//                               setSelected([]); // Deselect all
//                             } else {
//                               const allIds = users.map(u => u.id);
//                               setSelected(allIds); // Select all
//                             }
//                           }}
//                         >
//                           <div className="flex items-center">
//                             <div className={`w-5 h-5 border rounded mr-3 flex items-center justify-center ${selected.length === users.length ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300'}`}>
//                               {selected.length === users.length && (
//                                 <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
//                                 </svg>
//                               )}
//                             </div>
//                             <span className="font-medium">
//                               {selected.length === users.length ? "Deselect All" : "Select All"}
//                             </span>
//                           </div>
//                         </div>

//                         {/* User List */}
//                         {users.map(u => (
//                           <div
//                             key={u.id}
//                             className="px-4 py-3 hover:bg-gray-100 cursor-pointer flex items-center justify-between"
//                             onClick={() => toggleUser(u.id)}
//                           >
//                             <div className="flex items-center">
//                               <div className={`w-5 h-5 border rounded mr-3 flex items-center justify-center ${selected.includes(u.id) ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300'}`}>
//                                 {selected.includes(u.id) && (
//                                   <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
//                                   </svg>
//                                 )}
//                               </div>
//                               <div>
//                                 <p className="font-medium">{u.name}</p>
//                                 <p className="text-xs text-gray-500 mt-1">Role: {u.role}</p>
//                               </div>
//                             </div>
                            
//                             {isUserAssigned(u.id) && (
//                               <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
//                                 Currently Assigned
//                               </span>
//                             )}
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* Selected Count */}
//               <div className="flex justify-between items-center mt-3">
//                 <p className="text-sm text-gray-600">
//                   Selected: <span className="font-semibold">{selected.length}</span> of {users.length} user{users.length !== 1 ? 's' : ''}
//                 </p>
//                 <p className="text-sm text-gray-500">
//                   {selected.filter(id => !isUserAssigned(id)).length} new user{selected.filter(id => !isUserAssigned(id)).length !== 1 ? 's' : ''} to add
//                 </p>
//               </div>
//             </div>

//             {/* Selected Users Preview */}
//             {selected.length > 0 && (
//               <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
//                 <h5 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
//                   <span className="mr-2">📋</span> Selected Users
//                 </h5>
//                 <div className="flex flex-wrap gap-2">
//                   {selected.map(selectedId => {
//                     const user = users.find(u => u.id === selectedId);
//                     if (!user) return null;
                    
//                     return (
//                       <div 
//                         key={`selected-${selectedId}`} 
//                         className="flex items-center bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm"
//                       >
//                         <span className="text-sm font-medium mr-2">{user.name}</span>
//                         <button
//                           type="button"
//                           onClick={() => toggleUser(selectedId)}
//                           className="text-gray-500 hover:text-red-600 transition"
//                         >
//                           ×
//                         </button>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             )}

//             {/* Actions */}
//             <div className="flex justify-between items-center pt-6 border-t">
//               <div>
//                 <p className="text-sm text-gray-600">
//                   Changes will affect {Math.abs(selected.length - assignedUsers.length)} user{Math.abs(selected.length - assignedUsers.length) !== 1 ? 's' : ''}
//                 </p>
//               </div>
//               <div className="flex gap-3">
//                 <button
//                   type="button"
//                   onClick={() => navigate(`/admin/projects`)}
//                   className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition font-medium"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="button"
//                   onClick={handleAssign}
//                   className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition font-medium"
//                 >
//                   Update Users
//                 </button>
//               </div>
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

export default function AddProjectUsers() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [project, setProject] = useState(null);
  const [users, setUsers] = useState([]);
  const [assignedUsers, setAssignedUsers] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingAssigned, setLoadingAssigned] = useState(true);
  const [loadingProject, setLoadingProject] = useState(true);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    if (id) {
      loadData();
      loadProjectDetails();
    }
  }, [id]);

  const loadProjectDetails = () => {
    api.get(`/auth/project-view.php?id=${id}`)
      .then(res => {
        setProject(res.data.project);
      })
      .catch(() => toast.error("Failed to load project details"))
      .finally(() => setLoadingProject(false));
  };

  const loadData = () => {
    api.get("/auth/users-list.php")
      .then(res => {
        const sortedUsers = (res.data.users || []).sort((a, b) => 
          a.name.localeCompare(b.name)
        );
        setUsers(sortedUsers);
      })
      .catch(() => toast.error("Failed to load users"))
      .finally(() => setLoading(false));

    api.get(`/auth/project-users.php?project_id=${id}`)
      .then(res => {
        const assigned = res.data.users || [];
        setAssignedUsers(assigned);
        
        const assignedIds = assigned.map(u => u.id);
        setSelected(assignedIds);
      })
      .catch(() => toast.error("Failed to load assigned users"))
      .finally(() => setLoadingAssigned(false));
  };

  const toggleUser = (id) => {
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(u => u !== id)
        : [...prev, id]
    );
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleRemoveUser = async (userId, userName) => {
    if (!window.confirm(`Are you sure you want to remove "${userName}" from this project?`)) {
      return;
    }

    try {
      await api.post("/auth/remove-user.php", {
        project_id: id,
        user_id: userId
      });

      setAssignedUsers(prev => prev.filter(u => u.id !== userId));
      setSelected(prev => prev.filter(selectedId => selectedId !== userId));
      
      toast.success("User removed successfully");
      
      loadData();
    } catch (error) {
      toast.error("Failed to remove user");
    }
  };

  const handleAssign = async () => {
    try {
      await api.post("/auth/project-users-add.php", {
        project_id: id,
        user_ids: selected
      });

      toast.success("Users updated successfully");
      navigate(`/admin/projects/${id}`);
    } catch {
      toast.error("Failed to update users");
    }
  };

  const isUserAssigned = (userId) => {
    return assignedUsers.some(u => u.id === userId);
  };

  const getSelectedUsersNames = () => {
    if (selected.length === 0) return "Select users...";
    
    const selectedNames = selected.map(selectedId => {
      const user = users.find(u => u.id === selectedId);
      return user ? user.name : "";
    }).filter(name => name);
    
    if (selectedNames.length === 0) return "Select users...";
    if (selectedNames.length > 2) {
      return `${selectedNames.slice(0, 2).join(", ")} +${selectedNames.length - 2} more`;
    }
    return selectedNames.join(", ");
  };

  if (loading || loadingAssigned || loadingProject) {
    return (
      <div className="flex flex-col md:flex-row h-screen bg-gray-100">
        <AdminSidebar />
        <main className="flex-1 p-4 sm:p-6 md:p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 sm:h-10 sm:h-12 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-3 sm:mt-4 text-gray-600 text-sm sm:text-base">Loading project users...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      <AdminSidebar />

      <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-auto">
        <div className="mb-6 sm:mb-8">
          <button
            onClick={() => navigate(`/admin/projects`)}
            className="flex items-center text-xs sm:text-sm text-gray-600 hover:text-gray-800 mb-3 sm:mb-4 group"
          >
            <svg 
              className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 group-hover:-translate-x-1 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to All Projects
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
                Manage Users: {project?.name || "Project"}
              </h1>
              <p className="text-gray-600 text-sm sm:text-base mt-1">
                Assign or remove users from this project
              </p>
            </div>
            
            <button
              onClick={() => navigate(`/admin/projects/${id}`)}
              className="px-3 py-1.5 sm:px-4 sm:py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm sm:text-base"
            >
              View Project Details
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          <div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-base sm:text-lg font-semibold flex items-center mb-2 sm:mb-0">
                <span className="mr-2">👥</span> Currently Assigned Users
              </h2>
              <span className="text-xs sm:text-sm bg-gray-100 text-gray-800 px-2 py-1 sm:px-3 sm:py-1 rounded-full self-start sm:self-auto">
                {assignedUsers.length} user{assignedUsers.length !== 1 ? 's' : ''}
              </span>
            </div>
            
            {assignedUsers.length === 0 ? (
              <div className="text-center py-6 sm:py-8 border border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500 text-sm sm:text-base mb-2">No users assigned yet</p>
                <p className="text-xs sm:text-sm text-gray-400">Add users using the panel on the right</p>
              </div>
            ) : (
              <div className="space-y-2 sm:space-y-3 max-h-80 sm:max-h-96 overflow-y-auto pr-1 sm:pr-2">
                {assignedUsers.map(u => (
                  <div key={`assigned-${u.id}`} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 border rounded-lg hover:bg-gray-50 transition">
                    <div className="mb-2 sm:mb-0">
                      <p className="font-medium text-gray-800 text-sm sm:text-base">{u.name}</p>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">{u.email}</p>
                    </div>
                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <span className="text-xs bg-gray-200 text-gray-800 px-2 py-1 sm:px-3 sm:py-1.5 rounded-full">
                        Assigned
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveUser(u.id, u.name)}
                        className="text-xs sm:text-sm text-red-600 hover:text-red-800 hover:bg-red-50 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg transition"
                        title="Remove from project"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Add Users to Project</h2>
            
            <div className="mb-4 sm:mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2 sm:mb-3">Select Users</h4>
              
              <div className="relative">
                <button
                  type="button"
                  onClick={toggleDropdown}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 text-left border border-gray-300 rounded-lg bg-white flex items-center justify-between hover:bg-gray-50 transition text-sm sm:text-base"
                >
                  <span className={selected.length === 0 ? "text-gray-500" : "text-gray-800"}>
                    {getSelectedUsersNames()}
                  </span>
                  <svg 
                    className={`w-4 h-4 sm:w-5 sm:h-5 text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isDropdownOpen && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 sm:max-h-60 overflow-y-auto">
                    {loading ? (
                      <div className="px-3 sm:px-4 py-3 text-gray-500 text-sm">Loading users...</div>
                    ) : (
                      <div className="py-1">
                        <div 
                          className="px-3 sm:px-4 py-2 sm:py-3 hover:bg-gray-100 cursor-pointer border-b"
                          onClick={() => {
                            if (selected.length === users.length) {
                              setSelected([]);
                            } else {
                              const allIds = users.map(u => u.id);
                              setSelected(allIds);
                            }
                          }}
                        >
                          <div className="flex items-center">
                            <div className={`w-4 h-4 sm:w-5 sm:h-5 border rounded mr-2 sm:mr-3 flex items-center justify-center ${selected.length === users.length ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300'}`}>
                              {selected.length === users.length && (
                                <svg className="w-2 h-2 sm:w-3 sm:h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </div>
                            <span className="font-medium text-sm sm:text-base">
                              {selected.length === users.length ? "Deselect All" : "Select All"}
                            </span>
                          </div>
                        </div>

                        {users.map(u => (
                          <div
                            key={u.id}
                            className="px-3 sm:px-4 py-2 sm:py-3 hover:bg-gray-100 cursor-pointer flex items-center justify-between"
                            onClick={() => toggleUser(u.id)}
                          >
                            <div className="flex items-center">
                              <div className={`w-4 h-4 sm:w-5 sm:h-5 border rounded mr-2 sm:mr-3 flex items-center justify-center ${selected.includes(u.id) ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300'}`}>
                                {selected.includes(u.id) && (
                                  <svg className="w-2 h-2 sm:w-3 sm:h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                  </svg>
                                )}
                              </div>
                              <div>
                                <p className="font-medium text-sm sm:text-base">{u.name}</p>
                                <p className="text-xs text-gray-500 mt-0.5 sm:mt-1">Role: {u.role}</p>
                              </div>
                            </div>
                            
                            {isUserAssigned(u.id) && (
                              <span className="text-xs bg-blue-100 text-blue-800 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded whitespace-nowrap">
                                Assigned
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-2 sm:mt-3 gap-1 sm:gap-0">
                <p className="text-xs sm:text-sm text-gray-600">
                  Selected: <span className="font-semibold">{selected.length}</span> of {users.length} user{users.length !== 1 ? 's' : ''}
                </p>
                <p className="text-xs sm:text-sm text-gray-500">
                  {selected.filter(id => !isUserAssigned(id)).length} new user{selected.filter(id => !isUserAssigned(id)).length !== 1 ? 's' : ''} to add
                </p>
              </div>
            </div>

            {selected.length > 0 && (
              <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gray-50 rounded-lg border">
                <h5 className="text-sm font-medium text-gray-700 mb-2 sm:mb-3 flex items-center">
                  <span className="mr-1 sm:mr-2">📋</span> Selected Users
                </h5>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {selected.map(selectedId => {
                    const user = users.find(u => u.id === selectedId);
                    if (!user) return null;
                    
                    return (
                      <div 
                        key={`selected-${selectedId}`} 
                        className="flex items-center bg-white border border-gray-300 rounded-full px-2.5 py-1.5 sm:px-4 sm:py-2 shadow-sm text-xs sm:text-sm"
                      >
                        <span className="font-medium mr-1 sm:mr-2 truncate max-w-[80px] sm:max-w-none">{user.name}</span>
                        <button
                          type="button"
                          onClick={() => toggleUser(selectedId)}
                          className="text-gray-500 hover:text-red-600 transition text-sm"
                        >
                          ×
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-4 sm:pt-6 border-t gap-3 sm:gap-0">
              <div className="mb-2 sm:mb-0">
                <p className="text-xs sm:text-sm text-gray-600">
                  Changes will affect {Math.abs(selected.length - assignedUsers.length)} user{Math.abs(selected.length - assignedUsers.length) !== 1 ? 's' : ''}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => navigate(`/admin/projects`)}
                  className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition font-medium text-sm sm:text-base order-2 sm:order-1"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleAssign}
                  className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition font-medium text-sm sm:text-base order-1 sm:order-2"
                >
                  Update Users
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}