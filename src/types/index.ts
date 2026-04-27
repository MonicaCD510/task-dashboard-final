export interface Task {
  id: string;
  title: string;
  description?: string;
  createdAt: Date;  
  status: "pending" | "in-progress" | "completed";
  priority: "low" | "medium" | "high";
}