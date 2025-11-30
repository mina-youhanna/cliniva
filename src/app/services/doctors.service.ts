import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

export interface Doctor {
  id?: string;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  department: string;
  experience: number;
  qualification: string;
  bio?: string;
  status?: 'active' | 'inactive';
}

@Injectable({
  providedIn: 'root'
})
export class DoctorsService {
  private apiUrl = environment.apiUrl || 'http://localhost:3000/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getHeaders(): HttpHeaders {
    return this.authService.getAuthHeaders();
  }

  getDoctors(): Observable<any> {
    return this.http.get(`${this.apiUrl}/doctors`, {
      headers: this.getHeaders()
    });
  }

  getDoctorById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/doctors/${id}`, {
      headers: this.getHeaders()
    });
  }

  createDoctor(doctor: Doctor): Observable<any> {
    return this.http.post(`${this.apiUrl}/doctors`, doctor, {
      headers: this.getHeaders()
    });
  }

  updateDoctor(id: string, doctor: Partial<Doctor>): Observable<any> {
    return this.http.put(`${this.apiUrl}/doctors/${id}`, doctor, {
      headers: this.getHeaders()
    });
  }

  deleteDoctor(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/doctors/${id}`, {
      headers: this.getHeaders()
    });
  }
}

