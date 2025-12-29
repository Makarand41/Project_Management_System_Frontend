// import { BrowserRouter } from "react-router-dom";
// import AppRoutes from "./routes/AppRoutes";
// import { ToastContainer } from "react-toastify";
// import api from "./services/api";
// import { useEffect } from "react";
// import Footer from "./components/Footer"
// export default function App() {

//   useEffect(() => {
//     const interval = setInterval(() => {
//       api.get("/auth/auth-check.php");
//     }, 30000); // 🔥 every 30 sec

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <BrowserRouter>
//       <AppRoutes />
//       <ToastContainer />
//     </BrowserRouter>
//   );
// }
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { ToastContainer } from "react-toastify";
import api from "./services/api";
import { useEffect } from "react";
// import Footer from "./components/Footer";

export default function App() {

  useEffect(() => {
    const interval = setInterval(() => {
      api.get("/auth/auth-check.php");
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <BrowserRouter>
      {/* 🔥 Layout wrapper */}
      <div className="flex flex-col min-h-screen">

        {/* Main content */}
        <div className="flex-1">
          <AppRoutes />
        </div>

        {/* Footer */}
        {/* <Footer /> */}

      </div>

      <ToastContainer />
    </BrowserRouter>
  );
}
