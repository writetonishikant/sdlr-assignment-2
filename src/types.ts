export type UserRole = 'ADMIN' | 'MANAGER' | 'DEVELOPER';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
}

export type TaskStatus = 'PENDING' | 'OVERDUE' | 'ESCALATED' | 'COMPLETED';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface Task {
  id: string;
  title: string;
  assigneeId: string;
  managerId: string;
  dueDate: string;
  status: TaskStatus;
  priority: TaskPriority;
  escalationLevel: number;
}

export type EscalationStatus = 'PENDING' | 'RESOLVED';

export interface Escalation {
  id: string;
  taskId: string;
  escalatedAt: string;
  status: EscalationStatus;
  level: number;
  originalAssigneeId: string;
  escalatedToId: string;
  reason: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  details: string;
  performedBy: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  type: 'ALERT' | 'INFO' | 'ESCALATION';
  isRead: boolean;
  timestamp: string;
}

export interface DeveloperSessionCheck {
  id: string;
  title: string;
  desc: string;
  checked: boolean;
}

export interface CodeRabbitComment {
  id: string;
  lineNumber: number;
  filePath: string;
  category: 'security' | 'edge-case' | 'duplicate' | 'tests' | 'performance';
  comment: string;
  response?: string;
  resolved: boolean;
  justification?: string;
}
