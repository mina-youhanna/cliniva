import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  isExpanded = false;
  menuExpanded = {
    dashboard: true
  };

  constructor(public translationService: TranslationService) {}

  onMouseEnter() {
    this.isExpanded = true;
  }

  onMouseLeave() {
    this.isExpanded = false;
  }

  toggleSubmenu(menu: string) {
    if (this.menuExpanded.hasOwnProperty(menu)) {
      this.menuExpanded[menu as keyof typeof this.menuExpanded] = !this.menuExpanded[menu as keyof typeof this.menuExpanded];
    }
  }

  translate(key: string): string {
    return this.translationService.translate(key);
  }
}
