const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const getToken = () => localStorage.getItem("token");

const apiCall = async (
  endpoint: string,
  options: RequestInit = {}
) => {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || `API Error: ${response.status}`);
  }

  // Handle 204 No Content and empty responses
  if (response.status === 204 || response.headers.get('content-length') === '0') {
    return { success: true };
  }

  return response.json();
};

export const authAPI = {
  signup: (email: string, password: string) =>
    apiCall("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  login: (email: string, password: string) =>
    apiCall("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  me: () => apiCall("/auth/me", { method: "GET" }),
};

export const projectAPI = {
  list: () => apiCall("/projects", { method: "GET" }),

  create: (name: string, description: string) =>
    apiCall("/projects", {
      method: "POST",
      body: JSON.stringify({ name, description }),
    }),

  get: (id: string) =>
    apiCall(`/projects/${id}`, { method: "GET" }),

  update: (id: string, data: { name?: string; description?: string; status?: string }) =>
    apiCall(`/projects/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    apiCall(`/projects/${id}`, { method: "DELETE" }),
};

export default {
  authAPI,
  projectAPI,
};
