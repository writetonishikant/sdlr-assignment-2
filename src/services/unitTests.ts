import { EscalationModule } from './escalationModule';
import { AuditLogger } from './auditLogger';
import { NotificationService } from './notificationService';
import type { Task, User } from '../types';

export interface TestCase {
  id: string;
  name: string;
  group: 'Escalation Validation' | 'Role Permission' | 'Notification Trigger' | 'Audit Logging';
  arrangeCode: string;
  actCode: string;
  assertCode: string;
  run: () => { passed: boolean; error?: string };
}

export const getUnitTests = (): TestCase[] => {
  return [
    {
      id: 'test-1',
      group: 'Escalation Validation',
      name: 'Should detect overdue pending tasks correctly',
      arrangeCode: `const tasks: Task[] = [
  { id: '1', title: 'Overdue Task', dueDate: '2026-06-01', status: 'PENDING', assigneeId: 'u1', managerId: 'm1', priority: 'HIGH', escalationLevel: 0 },
  { id: '2', title: 'Future Task', dueDate: '2026-07-15', status: 'PENDING', assigneeId: 'u1', managerId: 'm1', priority: 'LOW', escalationLevel: 0 },
  { id: '3', title: 'Completed Overdue', dueDate: '2026-06-01', status: 'COMPLETED', assigneeId: 'u1', managerId: 'm1', priority: 'HIGH', escalationLevel: 0 }
];
const referenceDate = new Date('2026-06-15');`,
      actCode: `const overdue = escalationModule.detectOverdueTasks(tasks, referenceDate);`,
      assertCode: `expect(overdue.length).toBe(1);
expect(overdue[0].id).toBe('1');`,
      run: () => {
        try {
          // Arrange
          const audit = new AuditLogger();
          const notif = new NotificationService();
          const module = new EscalationModule(audit, notif);
          const tasks: Task[] = [
            { id: '1', title: 'Overdue Task', dueDate: '2026-06-01', status: 'PENDING', assigneeId: 'u1', managerId: 'm1', priority: 'HIGH', escalationLevel: 0 },
            { id: '2', title: 'Future Task', dueDate: '2026-07-15', status: 'PENDING', assigneeId: 'u1', managerId: 'm1', priority: 'LOW', escalationLevel: 0 },
            { id: '3', title: 'Completed Overdue', dueDate: '2026-06-01', status: 'COMPLETED', assigneeId: 'u1', managerId: 'm1', priority: 'HIGH', escalationLevel: 0 }
          ];
          const referenceDate = new Date('2026-06-15');

          // Act
          const overdue = module.detectOverdueTasks(tasks, referenceDate);

          // Assert
          if (overdue.length !== 1) throw new Error(`Expected 1 overdue task, got ${overdue.length}`);
          if (overdue[0].id !== '1') throw new Error(`Expected task ID '1', got '${overdue[0].id}'`);

          return { passed: true };
        } catch (err: any) {
          return { passed: false, error: err.message };
        }
      }
    },
    {
      id: 'test-2',
      group: 'Escalation Validation',
      name: 'Should reject escalation of a completed task',
      arrangeCode: `const task: Task = { id: 't1', title: 'Done Task', dueDate: '2026-06-01', status: 'COMPLETED', assigneeId: 'u1', managerId: 'm1', priority: 'HIGH', escalationLevel: 0 };
const adminUser: User = { id: 'admin', name: 'Admin', role: 'ADMIN', email: 'a@co.com' };
const managerUser: User = { id: 'm1', name: 'Manager Bob', role: 'MANAGER', email: 'm@co.com' };`,
      actCode: `let errorMsg = '';
try {
  escalationModule.escalateTask(task, adminUser, managerUser, 'Late');
} catch (e) {
  errorMsg = e.message;
}`,
      assertCode: `expect(errorMsg).toContain('Validation Error');`,
      run: () => {
        try {
          // Arrange
          const audit = new AuditLogger();
          const notif = new NotificationService();
          const module = new EscalationModule(audit, notif);
          const task: Task = { id: 't1', title: 'Done Task', dueDate: '2026-06-01', status: 'COMPLETED', assigneeId: 'u1', managerId: 'm1', priority: 'HIGH', escalationLevel: 0 };
          const adminUser: User = { id: 'admin', name: 'Admin', role: 'ADMIN', email: 'a@co.com' };
          const managerUser: User = { id: 'm1', name: 'Manager Bob', role: 'MANAGER', email: 'm@co.com' };

          // Act
          let errorMsg = '';
          try {
            module.escalateTask(task, adminUser, managerUser, 'Late');
          } catch (e: any) {
            errorMsg = e.message;
          }

          // Assert
          if (!errorMsg.includes('Validation Error')) {
            throw new Error(`Expected validation error, got: ${errorMsg}`);
          }

          return { passed: true };
        } catch (err: any) {
          return { passed: false, error: err.message };
        }
      }
    },
    {
      id: 'test-3',
      group: 'Role Permission',
      name: 'Should deny escalation if initiated by a Developer role',
      arrangeCode: `const task: Task = { id: 't1', title: 'Pending Task', dueDate: '2026-06-01', status: 'PENDING', assigneeId: 'u1', managerId: 'm1', priority: 'HIGH', escalationLevel: 0 };
const devUser: User = { id: 'dev1', name: 'Alice Dev', role: 'DEVELOPER', email: 'd@co.com' };
const managerUser: User = { id: 'm1', name: 'Manager Bob', role: 'MANAGER', email: 'm@co.com' };`,
      actCode: `let errorMsg = '';
try {
  escalationModule.escalateTask(task, devUser, managerUser, 'Late');
} catch (e) {
  errorMsg = e.message;
}`,
      assertCode: `expect(errorMsg).toContain('Access Denied');`,
      run: () => {
        try {
          // Arrange
          const audit = new AuditLogger();
          const notif = new NotificationService();
          const module = new EscalationModule(audit, notif);
          const task: Task = { id: 't1', title: 'Pending Task', dueDate: '2026-06-01', status: 'PENDING', assigneeId: 'u1', managerId: 'm1', priority: 'HIGH', escalationLevel: 0 };
          const devUser: User = { id: 'dev1', name: 'Alice Dev', role: 'DEVELOPER', email: 'd@co.com' };
          const managerUser: User = { id: 'm1', name: 'Manager Bob', role: 'MANAGER', email: 'm@co.com' };

          // Act
          let errorMsg = '';
          try {
            module.escalateTask(task, devUser, managerUser, 'Late');
          } catch (e: any) {
            errorMsg = e.message;
          }

          // Assert
          if (!errorMsg.includes('Access Denied')) {
            throw new Error(`Expected Access Denied error, got: ${errorMsg}`);
          }

          return { passed: true };
        } catch (err: any) {
          return { passed: false, error: err.message };
        }
      }
    },
    {
      id: 'test-4',
      group: 'Notification Trigger',
      name: 'Should send alert to assignee and escalation to manager upon escalation',
      arrangeCode: `const task: Task = { id: 't1', title: 'Pending Task', dueDate: '2026-06-01', status: 'PENDING', assigneeId: 'assignee_123', managerId: 'manager_99', priority: 'HIGH', escalationLevel: 0 };
const adminUser: User = { id: 'admin', name: 'Admin', role: 'ADMIN', email: 'a@co.com' };
const managerUser: User = { id: 'manager_99', name: 'Manager Bob', role: 'MANAGER', email: 'm@co.com' };`,
      actCode: `escalationModule.escalateTask(task, adminUser, managerUser, 'Urgent deadline missed');`,
      assertCode: `const notifs = notificationService.getNotifications();
expect(notifs.length).toBe(2);
expect(notifs.find(n => n.userId === 'manager_99').type).toBe('ESCALATION');
expect(notifs.find(n => n.userId === 'assignee_123').type).toBe('ALERT');`,
      run: () => {
        try {
          // Arrange
          const audit = new AuditLogger();
          const notif = new NotificationService();
          const module = new EscalationModule(audit, notif);
          const task: Task = { id: 't1', title: 'Pending Task', dueDate: '2026-06-01', status: 'PENDING', assigneeId: 'assignee_123', managerId: 'manager_99', priority: 'HIGH', escalationLevel: 0 };
          const adminUser: User = { id: 'admin', name: 'Admin', role: 'ADMIN', email: 'a@co.com' };
          const managerUser: User = { id: 'manager_99', name: 'Manager Bob', role: 'MANAGER', email: 'm@co.com' };

          // Act
          module.escalateTask(task, adminUser, managerUser, 'Urgent deadline missed');

          // Assert
          const notifs = notif.getNotifications();
          if (notifs.length !== 2) throw new Error(`Expected 2 notifications, got ${notifs.length}`);
          
          const managerNotif = notifs.find(n => n.userId === 'manager_99');
          const assigneeNotif = notifs.find(n => n.userId === 'assignee_123');

          if (!managerNotif || managerNotif.type !== 'ESCALATION') {
            throw new Error(`Expected escalation notification for manager_99`);
          }
          if (!assigneeNotif || assigneeNotif.type !== 'ALERT') {
            throw new Error(`Expected alert notification for assignee_123`);
          }

          return { passed: true };
        } catch (err: any) {
          return { passed: false, error: err.message };
        }
      }
    },
    {
      id: 'test-5',
      group: 'Audit Logging',
      name: 'Should register a TASK_ESCALATED audit entry containing escalation details',
      arrangeCode: `const task: Task = { id: 't1', title: 'Audit Test Task', dueDate: '2026-06-01', status: 'PENDING', assigneeId: 'u1', managerId: 'm1', priority: 'HIGH', escalationLevel: 0 };
const adminUser: User = { id: 'admin', name: 'Admin User', role: 'ADMIN', email: 'a@co.com' };
const managerUser: User = { id: 'm1', name: 'Manager Bob', role: 'MANAGER', email: 'm@co.com' };`,
      actCode: `escalationModule.escalateTask(task, adminUser, managerUser, 'SLA Violated');`,
      assertCode: `const logs = auditLogger.getLogs();
expect(logs.length).toBe(1);
expect(logs[0].action).toBe('TASK_ESCALATED');
expect(logs[0].performedBy).toBe('Admin User');
expect(logs[0].details).toContain('SLA Violated');`,
      run: () => {
        try {
          // Arrange
          const audit = new AuditLogger();
          const notif = new NotificationService();
          const module = new EscalationModule(audit, notif);
          const task: Task = { id: 't1', title: 'Audit Test Task', dueDate: '2026-06-01', status: 'PENDING', assigneeId: 'u1', managerId: 'm1', priority: 'HIGH', escalationLevel: 0 };
          const adminUser: User = { id: 'admin', name: 'Admin User', role: 'ADMIN', email: 'a@co.com' };
          const managerUser: User = { id: 'm1', name: 'Manager Bob', role: 'MANAGER', email: 'm@co.com' };

          // Act
          module.escalateTask(task, adminUser, managerUser, 'SLA Violated');

          // Assert
          const logs = audit.getLogs();
          if (logs.length !== 1) throw new Error(`Expected 1 audit log, got ${logs.length}`);
          if (logs[0].action !== 'TASK_ESCALATED') throw new Error(`Expected action 'TASK_ESCALATED', got '${logs[0].action}'`);
          if (logs[0].performedBy !== 'Admin User') throw new Error(`Expected performer 'Admin User', got '${logs[0].performedBy}'`);
          if (!logs[0].details.includes('SLA Violated')) throw new Error(`Expected log details to contain 'SLA Violated'`);

          return { passed: true };
        } catch (err: any) {
          return { passed: false, error: err.message };
        }
      }
    }
  ];
};
