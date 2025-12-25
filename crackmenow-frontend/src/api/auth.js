import api from "./axios";


/* ================= AUTH API CALLS ================= */

export const signupUser = (data) => {
  return api.post("/auth/signup", data);
};

export const loginUser = async (data) => {
  const res = await api.post("/auth/login", data);

  // EXPECTING BACKEND TO RETURN token & role
  if (res.data?.token) {
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);
  }

  return res;
};

/* ================= AUTH HELPERS ================= */

export const isLoggedIn = () => {
  return !!localStorage.getItem("token");
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};
