import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { isLoggedIn, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="admin-loading">
        <span className="admin-eyebrow">Menu admin</span>
        <h1>Checking your session…</h1>
        <p>One moment while we connect to Supabase.</p>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return children;
}
