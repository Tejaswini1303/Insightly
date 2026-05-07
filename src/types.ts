export type UserRole = "user" | "admin" | "superadmin";

export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  token: string;
  balance: number;
  avatarUrl?: string;
  tasksCompleted: number;
  totalEarned: number;
}

export interface Profile {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  location?: string;
  role: UserRole;
  balance: number;
  totalEarned: number;
  avatarUrl?: string;
  tasksCompleted: number;
  rating: number;
  joinDate: string;
}

export interface TaskQuestion {
  _id?: string;
  text: string;
  options: string[];
  type?: string;
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  reward: number;
  duration: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  questions?: TaskQuestion[];
  totalSlots: number;
  completedSlots: number;
}

export interface TaskAnswer {
  questionId: number;
  answer: string;
}

export interface UserStats {
  tasksCompleted: number;
  totalEarned: number;
  currentBalance: number;
  rating: number;
  joinDate: string;
}

export interface Transaction {
  _id: string;
  type: "Task Reward" | "Survey Reward" | "Bonus" | "Referral" | "Withdrawal";
  amount: number;
  status: "pending" | "completed" | "failed";
  description: string;
  createdAt: string;
}

export interface WalletSummary {
  balance: number;
  totalEarned: number;
  pendingAmount: number;
  transactions: Transaction[];
}
