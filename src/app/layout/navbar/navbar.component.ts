import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslationService, Language } from '../../services/translation.service';
import { NotificationsService } from '../../services/notifications.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit, OnDestroy {
  currentLanguage: Language = 'ar';
  isLanguageMenuOpen = false;
  unreadCount = 0;
  private notificationsSubscription?: Subscription;

  constructor(
    public translationService: TranslationService,
    private notificationsService: NotificationsService
  ) {}

  ngOnInit() {
    this.currentLanguage = this.translationService.getCurrentLanguage();
    this.translationService.currentLanguage$.subscribe(lang => {
      this.currentLanguage = lang;
    });

    // Subscribe to notifications to get unread count
    this.notificationsSubscription = this.notificationsService.notifications$.subscribe(notifications => {
      this.unreadCount = notifications.filter(n => !n.read).length;
    });
  }

  ngOnDestroy() {
    if (this.notificationsSubscription) {
      this.notificationsSubscription.unsubscribe();
    }
  }

  toggleSidebar() {
    // TODO: Implement sidebar toggle logic
  }

  toggleLanguageMenu() {
    this.isLanguageMenuOpen = !this.isLanguageMenuOpen;
  }

  switchLanguage(language: Language) {
    this.translationService.setLanguage(language);
    this.isLanguageMenuOpen = false;
  }

  translate(key: string): string {
    return this.translationService.translate(key);
  }
}
