
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../services/api";

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    api.get("/auth/auth-check.php")
      .then((res) => {
        console.log("✅ AUTH CHECK OK", res.data);   // 👈 HERE
        setAllowed(true);
      })
      .catch((err) => {
        console.log("❌ AUTH CHECK FAILED", err.response?.status); // 👈 HERE
        setAllowed(false);
      })
      .finally(() => {
        console.log("🔁 AUTH CHECK FINISHED"); // optional
        setLoading(false);
      });
  }, []);

  if (loading) return null; // or loader

  return allowed ? children : <Navigate to="/login" replace />;
}
