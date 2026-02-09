
import { AppNotification, NotificationType } from '../types';

export class NotificationService {
  private static listeners: ((notif: AppNotification) => void)[] = [];

  static subscribe(callback: (notif: AppNotification) => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  static simulateIncoming(notif: AppNotification) {
    console.log(`[FCM] New Notification: ${notif.title}`);
    this.listeners.forEach(l => l(notif));
  }

  static create(type: NotificationType, title: string, body: string, metadata?: any): AppNotification {
    return {
      id: Math.random().toString(36).substr(2, 9),
      type,
      title,
      body,
      metadata,
      timestamp: new Date().toISOString()
    };
  }
}
