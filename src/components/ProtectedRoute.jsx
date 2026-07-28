import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";
import { selectIsLoggedIn } from "../features/auth/authSlice";

export default function ProtectedRoute() {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
}