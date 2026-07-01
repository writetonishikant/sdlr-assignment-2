import type { Task, Escalation, User, UserRole } from '../types';
import { AuditLogger } from './auditLogger';
import { NotificationService } from './notificationService';

export class EscalationModule {
  private auditLogger: AuditLogger;
  private notificationService: NotificationService;

  constructor(auditLogger: AuditLogger, notificationService: NotificationService) {
    this.auditLogger = auditLogger;
    this.notificationService = notificationService;
  }

  /**
   * Detects tasks that are PENDING and overdue (past their due date)
   */
  public detectOverdueTasks(tasks: Task[], referenceDate: Date = new Date()): Task[] {
    return tasks.filter(
      (task) =>
        task.status === 'PENDING' &&
        new Date(task.dueDate).getTime() < referenceDate.getTime()
    );
  }

  /**
   * Validates if a user has permission to perform escalation actions
   */
  public hasEscalationPermission(userRole: UserRole): boolean {
    return userRole === 'ADMIN' || userRole === 'MANAGER';
  }

  /**
   * Escalates a task, changing its status and assigning it to the manager
   */
  public escalateTask(
    task: Task,
    currentUser: User,
    manager: User,
    reason: string
  ): { escalatedTask: Task; escalation: Escalation } {
    // 1. Role-based Access Control validation
    if (!this.hasEscalationPermission(currentUser.role) && currentUser.id !== 'SYSTEM') {
      throw new Error(`Access Denied: User role ${currentUser.role} cannot escalate tasks.`);
    }

    if (task.status === 'COMPLETED') {
      throw new Error(`Validation Error: Completed task "${task.title}" cannot be escalated.`);
    }

    // 2. Perform Escalation State changes
    const escalatedTask: Task = {
      ...task,
      status: 'ESCALATED',
      escalationLevel: task.escalationLevel + 1,
    };

    const escalation: Escalation = {
      id: `esc-${Math.random().toString(36).substr(2, 9)}`,
      taskId: task.id,
      escalatedAt: new Date().toISOString(),
      status: 'PENDING',
      level: escalatedTask.escalationLevel,
      originalAssigneeId: task.assigneeId,
      escalatedToId: manager.id,
      reason: reason,
    };

    // 3. Log Audit Trail
    this.auditLogger.log(
      'TASK_ESCALATED',
      `Task "${task.title}" (ID: ${task.id}) escalated to Level ${escalatedTask.escalationLevel}. Reason: ${reason}`,
      currentUser.name
    );

    // 4. Trigger Notifications to Manager and Assignee
    this.notificationService.notify(
      manager.id,
      `URGENT: Task "${task.title}" has been escalated to you (Level ${escalatedTask.escalationLevel}).`,
      'ESCALATION'
    );

    this.notificationService.notify(
      task.assigneeId,
      `NOTICE: Your task "${task.title}" was escalated to Manager ${manager.name}.`,
      'ALERT'
    );

    return { escalatedTask, escalation };
  }
}
