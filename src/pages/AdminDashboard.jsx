// import { useEffect, useState } from "react";
// import api from "../services/api";
// import AdminSidebar from "../components/AdminSidebar";
// import { useNavigate } from "react-router-dom";
// import RecentProjects from "../components/RecentProjects";

// export default function AdminDashboard() {
//   const navigate = useNavigate();
//   const [stats, setStats] = useState({
//     total: 0,
//     planning: 0,
//     in_progress: 0,
//     blocked: 0,
//     completed: 0,
//     cancelled: 0,
//     assigned: 0 // Keep for backward compatibility
//   });

//   const [recentProjects, setRecentProjects] = useState([]);

//   useEffect(() => {
//     api.get("/auth/admin-recent-projects.php")
//       .then(res => setRecentProjects(res.data.projects || []))
//       .catch(() => console.error("Failed to load recent projects"));
//   }, []);

//   useEffect(() => {
//     api.get("/auth/admin-dashboard-stats.php")
//       .then(res => {
//         setStats(res.data.stats);
//       })
//       .catch(() => console.error("Failed to load stats"));
//   }, []);

//   // Status card configuration - MAIN STATUSES ONLY
//   const statusCards = [
//     { 
//       key: 'total', 
//       label: 'Total Projects', 
//       bgColor: 'bg-blue-50', 
//       textColor: 'text-blue-600',
//       icon: '📊',
//       description: 'All projects'
//     },
//     { 
//       key: 'planning', 
//       label: 'Planning', 
//       bgColor: 'bg-gray-50', 
//       textColor: 'text-gray-600',
//       icon: '📋',
//       description: 'Projects in planning phase'
//     },
//     { 
//       key: 'in_progress', 
//       label: 'In Progress', 
//       bgColor: 'bg-yellow-50', 
//       textColor: 'text-yellow-600',
//       icon: '🚀',
//       description: 'Active projects'
//     },
//     { 
//       key: 'blocked', 
//       label: 'Blocked', 
//       bgColor: 'bg-red-50', 
//       textColor: 'text-red-600',
//       icon: '🚫',
//       description: 'Projects facing issues'
//     },
//     { 
//       key: 'completed', 
//       label: 'Completed', 
//       bgColor: 'bg-green-50', 
//       textColor: 'text-green-600',
//       icon: '✅',
//       description: 'Finished projects'
//     },
//     { 
//       key: 'cancelled', 
//       label: 'Cancelled', 
//       bgColor: 'bg-gray-100', 
//       textColor: 'text-gray-500',
//       icon: '❌',
//       description: 'Cancelled projects'
//     }
//   ];

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <AdminSidebar />

//       {/* Main */}
//       <main className="flex-1 p-8 overflow-auto">
//         <header className="mb-8">
//           <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
//           <p className="text-gray-500 mt-1">
//             Overview of all your projects and activities
//           </p>
//         </header>

//         {/* Stats Cards Grid - 6 columns on large screens */}
//         <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
//           {statusCards.map((card) => (
//             <div 
//               key={card.key}
//               className={`${card.bgColor} p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer`}
//               onClick={() => {
//                 if (card.key !== 'total') {
//                   navigate(`/admin/projects?status=${card.key.toUpperCase()}`);
//                 } else {
//                   navigate('/admin/projects');
//                 }
//               }}
//             >
//               <div className="flex items-start justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-gray-500 mb-1">
//                     {card.label}
//                   </p>
//                   <h2 className={`text-2xl font-bold ${card.textColor}`}>
//                     {stats[card.key] || 0}
//                   </h2>
//                 </div>
//                 <span className="text-xl">{card.icon}</span>
//               </div>
//               <p className="text-xs text-gray-400 mt-2 truncate">
//                 {card.description}
//               </p>
//             </div>
//           ))}
//         </section>

//         {/* Optional: Summary Row */}
//         <div className="bg-white p-4 rounded-xl shadow-sm mb-8">
//           <div className="flex flex-wrap items-center justify-between gap-4">
//             <div className="text-center">
//               <p className="text-sm text-gray-500">Active Projects</p>
//               <p className="text-lg font-semibold">
//                 {stats.in_progress + stats.planning}
//               </p>
//             </div>
//             <div className="text-center">
//               <p className="text-sm text-gray-500">Completion Rate</p>
//               <p className="text-lg font-semibold">
//                 {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
//               </p>
//             </div>
//             <div className="text-center">
//               <p className="text-sm text-gray-500">Blocked Rate</p>
//               <p className="text-lg font-semibold">
//                 {stats.total > 0 ? Math.round((stats.blocked / stats.total) * 100) : 0}%
//               </p>
//             </div>
//             <div className="text-center">
//               <p className="text-sm text-gray-500">Avg. Completion</p>
//               <p className="text-lg font-semibold">
//                 {stats.completed > 0 ? Math.round(stats.total / stats.completed) : 0}
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Recent Projects Component */}
//         <div className="bg-white rounded-xl shadow-sm p-6">
//           <RecentProjects projects={recentProjects} />
//         </div>

//       </main>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import api from "../services/api";
import AdminSidebar from "../components/AdminSidebar";
import { useNavigate } from "react-router-dom";
import RecentProjects from "../components/RecentProjects";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total: 0,
    planning: 0,
    in_progress: 0,
    blocked: 0,
    completed: 0,
    cancelled: 0,
    assigned: 0 // Keep for backward compatibility
  });

  const [recentProjects, setRecentProjects] = useState([]);

  useEffect(() => {
    api.get("/auth/admin-recent-projects.php")
      .then(res => setRecentProjects(res.data.projects || []))
      .catch(() => console.error("Failed to load recent projects"));
  }, []);

  useEffect(() => {
    api.get("/auth/admin-dashboard-stats.php")
      .then(res => {
        setStats(res.data.stats);
      })
      .catch(() => console.error("Failed to load stats"));
  }, []);

  // Status card configuration - MAIN STATUSES ONLY
  const statusCards = [
    { 
      key: 'total', 
      label: 'Total Projects', 
      bgColor: 'bg-blue-50', 
      textColor: 'text-blue-600',
      icon: '📊',
      description: 'All projects'
    },
    { 
      key: 'planning', 
      label: 'Planning/New', 
      bgColor: 'bg-gray-50', 
      textColor: 'text-gray-600',
      icon: '📋',
      description: 'Projects in planning phase'
    },
    { 
      key: 'in_progress', 
      label: 'In Progress', 
      bgColor: 'bg-yellow-50', 
      textColor: 'text-yellow-600',
      icon: '🚀',
      description: 'Active projects'
    },
    { 
      key: 'blocked', 
      label: 'Blocked', 
      bgColor: 'bg-red-50', 
      textColor: 'text-red-600',
      icon: '🚫',
      description: 'Projects facing issues'
    },
    { 
      key: 'completed', 
      label: 'Completed', 
      bgColor: 'bg-green-50', 
      textColor: 'text-green-600',
      icon: '✅',
      description: 'Finished projects'
    },
    { 
      key: 'cancelled', 
      label: 'Cancelled', 
      bgColor: 'bg-gray-100', 
      textColor: 'text-gray-500',
      icon: '❌',
      description: 'Cancelled projects'
    }
  ];

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-auto">
        <header className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500 text-sm sm:text-base mt-1">
            Overview of all your projects and activities
          </p>
        </header>

        {/* Stats Cards Grid - 6 columns on large screens */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {statusCards.map((card) => (
            <div 
              key={card.key}
              className={`${card.bgColor} p-3 sm:p-4 rounded-lg sm:rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer`}
              onClick={() => {
                if (card.key !== 'total') {
                  navigate(`/admin/projects?status=${card.key.toUpperCase()}`);
                } else {
                  navigate('/admin/projects');
                }
              }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-500 mb-1">
                    {card.label}
                  </p>
                  <h2 className={`text-lg sm:text-xl md:text-2xl font-bold ${card.textColor}`}>
                    {stats[card.key] || 0}
                  </h2>
                </div>
                <span className="text-lg sm:text-xl">{card.icon}</span>
              </div>
              <p className="text-xs text-gray-400 mt-1 sm:mt-2 truncate">
                {card.description}
              </p>
            </div>
          ))}
        </section>

        {/* Optional: Summary Row */}
        <div className="bg-white p-3 sm:p-4 rounded-lg sm:rounded-xl shadow-sm mb-6 sm:mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="text-center">
              <p className="text-xs sm:text-sm text-gray-500">Active Projects</p>
              <p className="text-base sm:text-lg font-semibold">
                {stats.in_progress + stats.planning}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs sm:text-sm text-gray-500">Completion Rate</p>
              <p className="text-base sm:text-lg font-semibold">
                {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs sm:text-sm text-gray-500">Blocked Rate</p>
              <p className="text-base sm:text-lg font-semibold">
                {stats.total > 0 ? Math.round((stats.blocked / stats.total) * 100) : 0}%
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs sm:text-sm text-gray-500">Avg. Completion</p>
              <p className="text-base sm:text-lg font-semibold">
                {stats.completed > 0 ? Math.round(stats.total / stats.completed) : 0}
              </p>
            </div>
          </div>
        </div>

        {/* Recent Projects Component */}
        <div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-6">
          <RecentProjects projects={recentProjects} />
        </div>

      </main>
    </div>
  );
}