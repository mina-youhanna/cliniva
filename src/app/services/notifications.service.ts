import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Notification {
  id: string;
  titleKey: string;
  messageKey: string;
  type: 'info' | 'success' | 'warning' | 'error';
  date: Date;
  read: boolean;
  icon: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationsService {
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  public notifications$ = this.notificationsSubject.asObservable();

  private notifications: Notification[] = [];

  constructor() {
    this.loadNotifications();
  }

  private loadNotifications() {
    // Simulate API call - replace with actual API call
    setTimeout(() => {
      this.notifications = [
        {
          id: '1',
          titleKey: 'notifications.newAppointment',
          messageKey: 'notifications.newAppointmentMessage',
          type: 'info',
          date: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
          read: false,
          icon: 'bi-calendar-event'
        },
        {
          id: '2',
          titleKey: 'notifications.appointmentReminder',
          messageKey: 'notifications.appointmentReminderMessage',
          type: 'warning',
          date: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
          read: false,
          icon: 'bi-clock'
        },
        {
          id: '3',
          titleKey: 'notifications.appointmentConfirmed',
          messageKey: 'notifications.appointmentConfirmedMessage',
          type: 'success',
          date: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
          read: true,
          icon: 'bi-check-circle'
        },
        {
          id: '4',
          titleKey: 'notifications.appointmentCancelled',
          messageKey: 'notifications.appointmentCancelledMessage',
          type: 'error',
          date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
          read: true,
          icon: 'bi-x-circle'
        },
        {
          id: '5',
          titleKey: 'notifications.systemUpdate',
          messageKey: 'notifications.systemUpdateMessage',
          type: 'info',
          date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
          read: true,
          icon: 'bi-info-circle'
        }
      ];
      this.notificationsSubject.next([...this.notifications]);
    }, 100);
  }

  getNotifications(): Notification[] {
    return [...this.notifications];
  }

  getUnreadCount(): number {
    return this.notifications.filter(n => !n.read).length;
  }

  getUnreadCount$(): Observable<number> {
    return new Observable(observer => {
      this.notifications$.subscribe(notifications => {
        const count = notifications.filter(n => !n.read).length;
        observer.next(count);
      });
    });
  }

  markAsRead(id: string): void {
    const notification = this.notifications.find(n => n.id === id);
    if (notification && !notification.read) {
      notification.read = true;
      this.notificationsSubject.next([...this.notifications]);
      // TODO: Call API to mark as read
    }
  }

  markAllAsRead(): void {
    this.notifications.forEach(n => n.read = true);
    this.notificationsSubject.next([...this.notifications]);
    // TODO: Call API to mark all as read
  }

  deleteNotification(id: string): void {
    this.notifications = this.notifications.filter(n => n.id !== id);
    this.notificationsSubject.next([...this.notifications]);
    // TODO: Call API to delete notification
  }

  refreshNotifications(): void {
    // TODO: Call API to refresh notifications
    this.loadNotifications();
  }
}

