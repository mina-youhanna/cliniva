import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

export interface Appointment {
  id?: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  doctorName: string;
  department: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentsService {
  private apiUrl = environment.apiUrl || 'http://localhost:3000/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getHeaders(): HttpHeaders {
    return this.authService.getAuthHeaders();
  }

  getAppointments(): Observable<any> {
    return this.http.get(`${this.apiUrl}/appointments`, {
      headers: this.getHeaders()
    });
  }

  getAppointmentById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/appointments/${id}`, {
      headers: this.getHeaders()
    });
  }

  createAppointment(appointment: Appointment): Observable<any> {
    return this.http.post(`${this.apiUrl}/appointments`, appointment, {
      headers: this.getHeaders()
    });
  }

  updateAppointment(id: string, appointment: Partial<Appointment>): Observable<any> {
    return this.http.put(`${this.apiUrl}/appointments/${id}`, appointment, {
      headers: this.getHeaders()
    });
  }

  deleteAppointment(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/appointments/${id}`, {
      headers: this.getHeaders()
    });
  }
}

