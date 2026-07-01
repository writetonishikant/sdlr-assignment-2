import type { AuditLog } from '../types';

export class AuditLogger {
  private logs: AuditLog[] = [];

  constructor(initialLogs: AuditLog[] = []) {
    this.logs = [...initialLogs];
  }

  public log(action: string, details: string, performedBy: string): AuditLog {
    const newLog: AuditLog = {
      id: `audit-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      action,
      details,
      performedBy,
    };
    this.logs.unshift(newLog);
    return newLog;
  }

  public getLogs(): AuditLog[] {
    return [...this.logs];
  }

  public clear(): void {
    this.logs = [];
  }
}
