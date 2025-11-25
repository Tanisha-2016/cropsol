
import { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { AdminAuthContext } from "../context/AdminAuthContext";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, setIsAuthenticated } = useContext(AdminAuthContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/verify-token", {
          method: "GET",
          credentials: "include",
        });

        const data = await res.json();

        if (res.status === 200 && data.success) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      } catch (err) {
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p>Loading...</p>;

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
