const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const getAuthToken = () => localStorage.getItem("token");
export const setAuthToken = (token) => localStorage.setItem("token", token);
export const removeAuthToken = () => localStorage.removeItem("token");

export const apiCall = async (endpoint, options = {}) => {
  const token = getAuthToken();
  
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.detail || "An unexpected error occurred");
  }

  return data;
};

export const authApi = {
  login: (email, password) => 
    apiCall("/auth/login", { 
      method: "POST", 
      body: JSON.stringify({ email, password }) 
    }),
  signup: (email, password) => 
    apiCall("/auth/signup", { 
      method: "POST", 
      body: JSON.stringify({ email, password }) 
    }),
  mockGoogleLogin: () => 
    apiCall("/auth/mock-google", { 
      method: "POST" 
    }),
};

export const aiApi = {
  analyze: (ingredients, desiredDish) => 
    apiCall("/analyze", {
      method: "POST",
      body: JSON.stringify({ ingredients, desiredDish }),
    }),
};
