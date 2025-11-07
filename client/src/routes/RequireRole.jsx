import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RequireRole({ allowed }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;
  return allowed.includes(user.role) ? <Outlet /> : <Navigate to="/" replace />;
}
