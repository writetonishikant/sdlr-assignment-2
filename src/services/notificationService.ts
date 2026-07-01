import type { Notification } from '../types';

export class NotificationService {
  private notifications: Notification[] = [];

  constructor(initialNotifications: Notification[] = []) {
    this.notifications = [...initialNotifications];
  }

  public notify(
    userId: string,
    message: string,
    type: 'ALERT' | 'INFO' | 'ESCALATION'
  ): Notification {
    const newNotification: Notification = {
      id: `notif-${Math.random().toString(36).substr(2, 9)}`,
      userId,
      message,
      type,
      isRead: false,
      timestamp: new Date().toISOString(),
    };
    this.notifications.unshift(newNotification);
    return newNotification;
  }

  public getNotifications(): Notification[] {
    return [...this.notifications];
  }

  public markAsRead(id: string): void {
    this.notifications = this.notifications.map((n) =>
      n.id === id ? { ...n, isRead: true } : n
    );
  }

  public clear(): void {
    this.notifications = [];
  }
}
