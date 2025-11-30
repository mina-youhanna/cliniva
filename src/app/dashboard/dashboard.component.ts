import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslationService } from '../services/translation.service';
import { AppointmentsService } from '../services/appointments.service';
import { DoctorsService } from '../services/doctors.service';
import { NotificationsService } from '../services/notifications.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterModule, DatePipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  stats = {
    totalAppointments: 0,
    todayAppointments: 0,
    totalDoctors: 0,
    totalPatients: 0,
    pendingAppointments: 0,
    completedAppointments: 0
  };

  recentAppointments: any[] = [];
  upcomingAppointments: any[] = [];
  isLoading = false;

  constructor(
    public translationService: TranslationService,
    private appointmentsService: AppointmentsService,
    private doctorsService: DoctorsService,
    private notificationsService: NotificationsService
  ) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.isLoading = true;

    // Load appointments
    this.appointmentsService.getAppointments().subscribe({
      next: (response) => {
        const appointments = response.data || response || [];
        this.stats.totalAppointments = appointments.length;
        this.stats.todayAppointments = this.getTodayAppointments(appointments);
        this.stats.pendingAppointments = appointments.filter((a: any) => a.status === 'pending').length;
        this.stats.completedAppointments = appointments.filter((a: any) => a.status === 'completed').length;

        // Get recent appointments (last 5)
        this.recentAppointments = appointments
          .sort((a: any, b: any) => new Date(b.appointmentDate).getTime() - new Date(a.appointmentDate).getTime())
          .slice(0, 5);

        // Get upcoming appointments
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        this.upcomingAppointments = appointments
          .filter((a: any) => {
            const appDate = new Date(a.appointmentDate);
            return appDate >= today && a.status !== 'cancelled';
          })
          .sort((a: any, b: any) => new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime())
          .slice(0, 5);

        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
        this.isLoading = false;
      }
    });

    // Load doctors count
    this.doctorsService.getDoctors().subscribe({
      next: (response) => {
        const doctors = response.data || response || [];
        this.stats.totalDoctors = doctors.length;
      },
      error: (error) => {
        console.error('Error loading doctors:', error);
      }
    });
  }

  getTodayAppointments(appointments: any[]): number {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return appointments.filter((a: any) => {
      const appDate = new Date(a.appointmentDate);
      appDate.setHours(0, 0, 0, 0);
      return appDate.getTime() === today.getTime();
    }).length;
  }

  getStatusClass(status: string): string {
    const statusMap: { [key: string]: string } = {
      'pending': 'status-pending',
      'confirmed': 'status-confirmed',
      'completed': 'status-completed',
      'cancelled': 'status-cancelled'
    };
    return statusMap[status] || 'status-pending';
  }

  getStatusText(status: string): string {
    const statusMap: { [key: string]: string } = {
      'pending': this.translate('appointments.statusPending'),
      'confirmed': this.translate('appointments.statusConfirmed'),
      'completed': this.translate('appointments.statusCompleted'),
      'cancelled': this.translate('appointments.statusCancelled')
    };
    return statusMap[status] || status;
  }

  translate(key: string): string {
    return this.translationService.translate(key);
  }

  getGreeting(): string {
    const hour = new Date().getHours();
    if (this.translationService.isRTL()) {
      if (hour < 12) return 'صباح الخير';
      if (hour < 18) return 'مساء الخير';
      return 'مساء الخير';
    } else {
      if (hour < 12) return 'Good Morning';
      if (hour < 18) return 'Good Afternoon';
      return 'Good Evening';
    }
  }
}
