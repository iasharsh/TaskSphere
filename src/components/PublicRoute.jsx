import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";
import { selectIsLoggedIn } from "../features/auth/authSlice";

export default function PublicRoute() {
  const isLoggedIn = useSelector(selectIsLoggedIn);

  return isLoggedIn ? <Navigate to="/" replace /> : <Outlet />;
}