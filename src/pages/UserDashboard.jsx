// import { useEffect, useState } from "react";
// import api from "../services/api";
// import UserSidebar from "../components/UserSidebar";
// import { useNavigate } from "react-router-dom";

// export default function UserDashboard() {
//   const navigate = useNavigate();

//   const [stats, setStats] = useState({
//     total: 0,
//     planning: 0,
//     in_progress: 0,
//     blocked: 0,
//     completed: 0,
//     cancelled: 0
//   });

//   useEffect(() => {
//     api.get("/auth/user-dashboard-stats.php")
//       .then(res => setStats(res.data.stats))
//       .catch(() => console.error("Failed to load user stats"));
//   }, []);

//   const cards = [
//     { key: "total", label: "My Projects", color: "text-blue-600" },
//     { key: "planning", label: "Planning", color: "text-gray-600" },
//     { key: "in_progress", label: "In Progress", color: "text-yellow-600" },
//     { key: "blocked", label: "Blocked", color: "text-red-600" },
//     { key: "completed", label: "Completed", color: "text-green-600" },
//     { key: "cancelled", label: "Cancelled", color: "text-gray-500" }
//   ];

//   return (
//     <div className="flex h-screen bg-gray-100">
//       <UserSidebar />

//       <main className="flex-1 p-8 overflow-auto">
//         <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
//         <p className="text-gray-500 mb-8">
//           Overview of your assigned projects
//         </p>

//         {/* Stats */}
//         <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
//           {cards.map(c => (
//             <div
//               key={c.key}
//               onClick={() => navigate("/user/projects")}
//               className="bg-white p-4 rounded-xl shadow-sm cursor-pointer hover:shadow-md"
//             >
//               <p className="text-sm text-gray-500">{c.label}</p>
//               <h2 className={`text-2xl font-bold ${c.color}`}>
//                 {stats[c.key]}
//               </h2>
//             </div>
//           ))}
//         </section>

//         {/* Summary */}
//         <div className="bg-white p-4 rounded-xl shadow-sm flex justify-between">
//           <div>
//             <p className="text-sm text-gray-500">Active Projects</p>
//             <p className="font-semibold">
//               {stats.planning + stats.in_progress}
//             </p>
//           </div>

//           <div>
//             <p className="text-sm text-gray-500">Completion Rate</p>
//             <p className="font-semibold">
//               {stats.total > 0
//                 ? Math.round((stats.completed / stats.total) * 100)
//                 : 0}%
//             </p>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import api from "../services/api";
import UserSidebar from "../components/UserSidebar";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    total: 0,
    planning: 0,
    in_progress: 0,
    blocked: 0,
    completed: 0,
    cancelled: 0
  });

  useEffect(() => {
    api.get("/auth/user-dashboard-stats.php")
      .then(res => setStats(res.data.stats))
      .catch(() => console.error("Failed to load user stats"));
  }, []);

  const cards = [
    { key: "total", label: "My Projects", color: "text-blue-600" },
    { key: "planning", label: "Planning", color: "text-gray-600" },
    { key: "in_progress", label: "In Progress", color: "text-yellow-600" },
    { key: "blocked", label: "Blocked", color: "text-red-600" },
    { key: "completed", label: "Completed", color: "text-green-600" },
    { key: "cancelled", label: "Cancelled", color: "text-gray-500" }
  ];

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      <UserSidebar />

      <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-auto">
        <h1 className="text-xl sm:text-2xl font-bold mb-1">Dashboard</h1>
        <p className="text-gray-500 text-sm sm:text-base mb-6 sm:mb-8">
          Overview of your assigned projects
        </p>

        {/* Stats */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {cards.map(c => (
            <div
              key={c.key}
              onClick={() => navigate("/user/projects")}
              className="bg-white p-3 sm:p-4 rounded-lg sm:rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-shadow"
            >
              <p className="text-xs sm:text-sm text-gray-500">{c.label}</p>
              <h2 className={`text-lg sm:text-xl md:text-2xl font-bold ${c.color}`}>
                {stats[c.key]}
              </h2>
            </div>
          ))}
        </section>

        {/* Summary */}
        <div className="bg-white p-3 sm:p-4 rounded-lg sm:rounded-xl shadow-sm flex flex-col sm:flex-row justify-between gap-3 sm:gap-0">
          <div className="text-center sm:text-left">
            <p className="text-xs sm:text-sm text-gray-500">Active Projects</p>
            <p className="font-semibold text-base sm:text-lg">
              {stats.planning + stats.in_progress}
            </p>
          </div>

          <div className="text-center sm:text-left">
            <p className="text-xs sm:text-sm text-gray-500">Completion Rate</p>
            <p className="font-semibold text-base sm:text-lg">
              {stats.total > 0
                ? Math.round((stats.completed / stats.total) * 100)
                : 0}%
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}