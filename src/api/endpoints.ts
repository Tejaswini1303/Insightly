import api from "./client";
import type { AuthUser, Profile, Task, TaskAnswer, UserStats, WalletSummary } from "../types";

export const register = async (payload: { name: string; email: string; password: string }) => {
  const { data } = await api.post<AuthUser>("/auth/register", payload);
  return data;
};

export const login = async (payload: { 
  email?: string; 
  password?: string; 
  provider?: string; 
  token?: string 
}) => {
  const { data } = await api.post<AuthUser>("/auth/login", payload);
  return data;
};

export const forgotPassword = async (email: string) => {
  const { data } = await api.post<{ message: string; resetToken?: string }>("/auth/forgot-password", { email });
  return data;
};

export const resetPassword = async (payload: { token: string; password: string }) => {
  const { data } = await api.post<{ message: string }>("/auth/reset-password", payload);
  return data;
};

export const getProfile = async () => {
  const { data } = await api.get<Profile>("/users/profile");
  return data;
};

export const updateProfile = async (payload: Pick<Profile, "name" | "email"> & {
  phone?: string;
  location?: string;
  avatarUrl?: string;
}) => {
  const { data } = await api.put<Profile>("/users/profile", payload);
  return data;
};

export const getUserStats = async () => {
  const { data } = await api.get<UserStats>("/users/stats");
  return data;
};

export const getTasks = async () => {
  const { data } = await api.get<Task[]>("/tasks");
  return data;
};

export const getTaskById = async (id: string) => {
  const { data } = await api.get<Task>(`/tasks/${id}`);
  return data;
};

export const submitTask = async (id: string, answers: TaskAnswer[]) => {
  const { data } = await api.post<{ message: string; reward: number; newBalance: number }>(`/tasks/${id}/submit`, {
    answers,
  });
  return data;
};

export const getWallet = async () => {
  const { data } = await api.get<WalletSummary>("/wallet");
  return data;
};

export const requestWithdrawal = async (amount: number) => {
  const { data } = await api.post<{ message: string; newBalance: number }>("/wallet/withdraw", { amount });
  return data;
};
