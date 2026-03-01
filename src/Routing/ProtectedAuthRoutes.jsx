import { Navigate } from "react-router";

export default function ProtectedAuthRoutes({ children }) {
  const token = localStorage.getItem("token");
  if (!token) {
    return children;
  }
  return <Navigate to={'/'}/>;
}
