// import { useNavigate } from "react-router-dom";
// import api from "../services/api";

// export default function AdminSidebar() {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("user"));

//   const handleLogout = async () => {
//     try {
//       await api.post("/auth/logout.php");
//     } catch {}
//     localStorage.removeItem("user");
//     navigate("/login");
//   };

//   return (
//     <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between">
      
//       {/* Logo */}
//       <div>
//         <div className="flex items-center gap-3 px-6 py-6 border-b border-slate-700">
//           <div className="bg-indigo-600 p-2 rounded-lg text-lg">📁</div>
//           <div>
//             <h2 className="font-bold text-lg">ProjectFlow</h2>
//             <p className="text-xs text-slate-400">Management System</p>
//           </div>
//         </div>

//         {/* Menu */}
//         <nav className="mt-6 flex flex-col gap-1 px-4">
//           <button
//             onClick={() => navigate("/admin")}
//             className="hover:bg-slate-800 text-left px-4 py-3 rounded-lg"
//           >
//             Dashboard
//           </button>

//           <button
//             onClick={() => navigate("/admin/projects")}
//             className="hover:bg-slate-800 text-left px-4 py-3 rounded-lg"
//           >
//             All Projects
//           </button>

//           <button
//             onClick={() => navigate("/admin/add-project")}
//             className="hover:bg-slate-800 text-left px-4 py-3 rounded-lg"
//           >
//             Add Project
//           </button>
//         </nav>
//       </div>

//       {/* Footer – User info + logout */}
//       <div className="px-6 py-4 border-t border-slate-700">
//         <div className="flex items-center gap-3 mb-3">
//           <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center font-bold uppercase">
//             {user?.name?.charAt(0)}
//           </div>
//           <div>
//             <p className="text-sm font-semibold">{user?.name}</p>
//             <span className="text-xs text-slate-400">{user?.role}</span>
//           </div>
//         </div>

//         <button
//           onClick={handleLogout}
//           className="w-full text-left text-red-400 hover:text-red-500"
//         >
//           ⎋ Sign Out
//         </button>
//       </div>
//     </aside>
//   );
// }
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function AdminSidebar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout.php");
    } catch {}
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="w-full md:w-64 bg-slate-900 text-white flex flex-row md:flex-col justify-between">
      
      {/* Logo */}
      <div className="flex flex-row md:flex-col flex-1 md:flex-auto">
        <div className="flex items-center gap-2 md:gap-3 px-4 py-4 md:px-6 md:py-6 border-b-0 md:border-b border-slate-700">
          <div className="bg-indigo-600 p-1.5 md:p-2 rounded-lg text-sm md:text-lg">📁</div>
          <div className="hidden sm:block">
            <h2 className="font-bold text-sm md:text-lg">ProjectFlow</h2>
            <p className="text-xs text-slate-400">Management System</p>
          </div>
        </div>

        {/* Menu */}
        <nav className="mt-0 md:mt-6 flex flex-row md:flex-col gap-1 px-2 md:px-4 flex-1 md:flex-auto justify-center md:justify-start">
          <button
            onClick={() => navigate("/admin")}
            className="hover:bg-slate-800 text-left px-3 py-2 md:px-4 md:py-3 rounded-lg text-xs md:text-sm"
          >
            Dashboard
          </button>

          <button
            onClick={() => navigate("/admin/projects")}
            className="hover:bg-slate-800 text-left px-3 py-2 md:px-4 md:py-3 rounded-lg text-xs md:text-sm"
          >
            All Projects
          </button>

          <button
            onClick={() => navigate("/admin/add-project")}
            className="hover:bg-slate-800 text-left px-3 py-2 md:px-4 md:py-3 rounded-lg text-xs md:text-sm"
          >
            Add Project
          </button>
        </nav>
      </div>

      {/* Footer – User info + logout */}
      <div className="px-4 py-3 md:px-6 md:py-4 border-t md:border-t border-slate-700 flex flex-row md:flex-col items-center md:items-start gap-3 md:gap-0">
        <div className="flex items-center gap-2 md:gap-3 mb-0 md:mb-3">
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-indigo-600 flex items-center justify-center font-bold uppercase text-sm md:text-base">
            {user?.name?.charAt(0)}
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold">{user?.name}</p>
            <span className="text-xs text-slate-400">{user?.role}</span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="text-left text-red-400 hover:text-red-500 text-xs md:text-sm whitespace-nowrap"
        >
          ⎋ Sign Out
        </button>
      </div>
    </aside>
  );
}