import axios from "axios";

export const TOKEN_STORAGE_KEY = "insightly_token";
export const USER_STORAGE_KEY = "insightly_user";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const getApiErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    if (error.message === "Network Error") {
      return "Currently our servers are down";
    }
    return error.response?.data?.message || error.message;
  }

  return "Something went wrong";
};

export default api;
