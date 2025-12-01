import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../context/authContext";

export default function PrivateRoute() {
  const { user } = useAuthContext();

  // still loading user → avoid redirect
  if (user === undefined || user === null) {
    const saved = localStorage.getItem("user");
    if (!saved) return <Navigate to="/login" replace />;
    return <Outlet />;
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
