
// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { toast } from "react-toastify";
// import api from "../services/api";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await api.post("/auth/login.php", {
//         email,
//         password
//       });

//       localStorage.setItem("user", JSON.stringify(res.data.user));
//       toast.success("Login successful");

//       setTimeout(() => {
//         if (res.data.user.role === "ADMIN") {
//           navigate("/admin");
//         } else {
//           navigate("/user");
//         }
//       }, 1200);

//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || "Login failed"
//       );
//     }
//   };

//   return (
//     <div className="min-h-screen min-w-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center p-6">
//       <div className="w-full max-w-md">
//         {/* Logo and Title Section */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg mb-4">
//             <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
//             </svg>
//           </div>
//           <h1 className="text-3xl font-bold text-gray-800">ProjectFlow</h1>
//           <p className="text-gray-600 mt-1">Modern Project Management</p>
//         </div>

//         {/* Login Form */}
//         <div className="bg-white rounded-xl shadow-lg p-8">
//           <form onSubmit={handleSubmit} className="space-y-5">
//             {/* Email Field */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Email Address
//               </label>
//               <input
//                 type="email"
//                 placeholder="admin@projectflow.com"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
//                 required
//               />
//             </div>

//             {/* Password Field */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 placeholder="password123"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
//                 required
//               />
//             </div>

//             {/* Login Button */}
//             <button
//               type="submit"
//               className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300"
//             >
//               Sign in
//             </button>
//           </form>

//           {/* Sign Up Link */}
//           <div className="mt-8 text-center pt-6 border-t border-gray-100">
//             <p className="text-gray-600 text-sm">
//               New user?{" "}
//               <Link 
//                 to="/register" 
//                 className="font-medium text-blue-600 hover:text-blue-800 transition-colors duration-200"
//               >
//                 Create an account
//               </Link>
//             </p>
//           </div>
//         </div>

//         {/* Credentials Note - Optional (can remove this) */}
//         <div className="mt-6 text-center">
//           <p className="text-xs text-gray-500 bg-gray-50 inline-block px-3 py-2 rounded-lg">
//             Demo: admin@projectflow.com / password123
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login.php", {
        email,
        password
      });

      localStorage.setItem("user", JSON.stringify(res.data.user));
      toast.success("Login successful");

      setTimeout(() => {
        if (res.data.user.role === "ADMIN") {
          navigate("/admin");
        } else {
          navigate("/user");
        }
      }, 1200);

    } catch (err) {
      toast.error(
        err.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-xs sm:max-w-sm md:max-w-md">
        {/* Logo and Title Section */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg mb-3 sm:mb-4">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">ProjectFlow</h1>
          <p className="text-gray-600 text-sm sm:text-base mt-1">Modern Project Management</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="admin@projectflow.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="password123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                required
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-2.5 sm:py-3 px-4 rounded-lg transition-all duration-200 shadow hover:shadow-lg focus:outline-none focus:ring-3 focus:ring-blue-300 text-sm sm:text-base"
            >
              Sign in
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 sm:mt-8 text-center pt-5 sm:pt-6 border-t border-gray-100">
            <p className="text-gray-600 text-xs sm:text-sm">
              New user?{" "}
              <Link 
                to="/register" 
                className="font-medium text-blue-600 hover:text-blue-800 transition-colors duration-200"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>

        {/* Credentials Note */}
        <div className="mt-4 sm:mt-6 text-center">
          <p className="text-xs text-gray-500 bg-gray-50 inline-block px-3 py-1.5 sm:px-3 sm:py-2 rounded-lg">
            Demo: admin@projectflow.com / password123
          </p>
        </div>
      </div>
    </div>
  );
}