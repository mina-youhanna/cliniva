import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { AppointmentsComponent } from './admin/appointments/appointments.component';
import { NotificationsComponent } from './notifications/notifications.component';
import { DoctorsComponent } from './admin/doctors/doctors.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'appointments', component: AppointmentsComponent },
  { path: 'notifications', component: NotificationsComponent },
  { path: 'doctors', component: DoctorsComponent }
];
