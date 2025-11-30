import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../services/translation.service';
import { NotificationsService, Notification } from '../services/notifications.service';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.css'
})
export class NotificationsComponent implements OnInit {
  notifications: Notification[] = [];
  filteredNotifications: Notification[] = [];
  filterType: 'all' | 'unread' | 'read' = 'all';
  isLoading = false;

  constructor(
    public translationService: TranslationService,
    private notificationsService: NotificationsService
  ) {}

  ngOnInit() {
    this.loadNotifications();
  }

  loadNotifications() {
    this.isLoading = true;
    this.notificationsService.notifications$.subscribe(notifications => {
      this.notifications = notifications;
      this.applyFilter();
      this.isLoading = false;
    });
  }

  applyFilter() {
    if (this.filterType === 'all') {
      this.filteredNotifications = [...this.notifications];
    } else if (this.filterType === 'unread') {
      this.filteredNotifications = this.notifications.filter(n => !n.read);
    } else {
      this.filteredNotifications = this.notifications.filter(n => n.read);
    }
    // Sort by date (newest first)
    this.filteredNotifications.sort((a, b) => b.date.getTime() - a.date.getTime());
  }

  onFilterChange(type: 'all' | 'unread' | 'read') {
    this.filterType = type;
    this.applyFilter();
  }

  markAsRead(notification: Notification) {
    this.notificationsService.markAsRead(notification.id);
    this.applyFilter();
  }

  markAllAsRead() {
    this.notificationsService.markAllAsRead();
    this.applyFilter();
  }

  deleteNotification(id: string) {
    this.notificationsService.deleteNotification(id);
    this.applyFilter();
  }

  getUnreadCount(): number {
    return this.notifications.filter(n => !n.read).length;
  }

  getNotificationTypeClass(type: string): string {
    return `notification-${type}`;
  }

  getTimeAgo(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    const isRTL = this.translationService.isRTL();
    
    if (minutes < 60) {
      return isRTL ? `منذ ${minutes} دقيقة` : `${minutes} minutes ago`;
    } else if (hours < 24) {
      return isRTL ? `منذ ${hours} ساعة` : `${hours} hours ago`;
    } else {
      return isRTL ? `منذ ${days} يوم` : `${days} days ago`;
    }
  }

  translate(key: string): string {
    return this.translationService.translate(key);
  }
}

