// All backend calls use Fetch API with async/await
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getToken = () => localStorage.getItem("token");
export const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};
export const saveAuth = ({ token, user }) => {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
};
export const clearAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

async function request(path, options = {}) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch {
    throw new Error("Cannot reach the server. Please try again.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    // Expired / invalid token -> force logout (but not for the login form itself)
    if (res.status === 401 && token) {
      clearAuth();
      window.location.href = "/login";
    }
    throw new Error(data.message || "Something went wrong");
  }
  return data;
}

export const registerUser = (body) =>
  request("/auth/register", { method: "POST", body: JSON.stringify(body) });
export const loginUser = (body) =>
  request("/auth/login", { method: "POST", body: JSON.stringify(body) });

export const fetchSessions = () => request("/sessions");
export const fetchSession = (id) => request(`/sessions/${id}`);
export const createSession = (body) =>
  request("/sessions", { method: "POST", body: JSON.stringify(body) });
export const updateSession = (id, body) =>
  request(`/sessions/${id}`, { method: "PUT", body: JSON.stringify(body) });
export const deleteSession = (id) => request(`/sessions/${id}`, { method: "DELETE" });
