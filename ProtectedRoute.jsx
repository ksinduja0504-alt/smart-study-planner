import { Navigate } from "react-router-dom";
import { getToken } from "../api.js";

// Only renders children when a token exists; otherwise sends the user to login
export default function ProtectedRoute({ children }) {
  if (!getToken()) return <Navigate to="/login" replace />;
  return children;
}
