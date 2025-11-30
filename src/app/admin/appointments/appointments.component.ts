import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppointmentsService } from '../../services/appointments.service';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DatePipe],
  templateUrl: './appointments.component.html',
  styleUrl: './appointments.component.css'
})
export class AppointmentsComponent implements OnInit {
  appointmentForm: FormGroup;
  appointments: any[] = [];
  isLoading = false;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';
  selectedAppointment: any = null;
  showForm = false;

  constructor(
    private fb: FormBuilder,
    private appointmentsService: AppointmentsService,
    public translationService: TranslationService
  ) {
    this.appointmentForm = this.fb.group({
      patientName: ['', [Validators.required, Validators.minLength(3)]],
      patientPhone: ['', [Validators.required, Validators.pattern(/^[0-9]{10,11}$/)]],
      patientEmail: ['', [Validators.required, Validators.email]],
      doctorName: ['', [Validators.required]],
      department: ['', [Validators.required]],
      appointmentDate: ['', [Validators.required]],
      appointmentTime: ['', [Validators.required]],
      reason: ['', [Validators.required]],
      status: ['pending', Validators.required]
    });
  }

  ngOnInit() {
    this.loadAppointments();
  }

  loadAppointments() {
    this.isLoading = true;
    this.appointmentsService.getAppointments().subscribe({
      next: (response) => {
        this.isLoading = false;
        this.appointments = response.data || response || [];
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = this.translate('appointments.loadFailed');
        console.error('Error loading appointments:', error);
      }
    });
  }

  onSubmit() {
    if (this.appointmentForm.valid) {
      this.isSubmitting = true;
      this.errorMessage = '';
      this.successMessage = '';

      const formData = this.appointmentForm.value;

      if (this.selectedAppointment) {
        // Update existing appointment
        this.appointmentsService.updateAppointment(this.selectedAppointment.id, formData).subscribe({
          next: (response) => {
            this.isSubmitting = false;
            this.successMessage = this.translate('appointments.updateSuccess');
            this.resetForm();
            this.loadAppointments();
            setTimeout(() => this.successMessage = '', 3000);
          },
          error: (error) => {
            this.isSubmitting = false;
            this.errorMessage = error.error?.message || this.translate('appointments.updateFailed');
          }
        });
      } else {
        // Create new appointment
        this.appointmentsService.createAppointment(formData).subscribe({
          next: (response) => {
            this.isSubmitting = false;
            this.successMessage = this.translate('appointments.createSuccess');
            this.resetForm();
            this.loadAppointments();
            setTimeout(() => this.successMessage = '', 3000);
          },
          error: (error) => {
            this.isSubmitting = false;
            this.errorMessage = error.error?.message || this.translate('appointments.createFailed');
          }
        });
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  editAppointment(appointment: any) {
    this.selectedAppointment = appointment;
    this.appointmentForm.patchValue({
      patientName: appointment.patientName,
      patientPhone: appointment.patientPhone,
      patientEmail: appointment.patientEmail,
      doctorName: appointment.doctorName,
      department: appointment.department,
      appointmentDate: appointment.appointmentDate?.split('T')[0] || appointment.appointmentDate,
      appointmentTime: appointment.appointmentTime,
      reason: appointment.reason,
      status: appointment.status
    });
    this.showForm = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteAppointment(id: string) {
    if (confirm(this.translate('appointments.deleteConfirm'))) {
      this.appointmentsService.deleteAppointment(id).subscribe({
        next: () => {
          this.successMessage = this.translate('appointments.deleteSuccess');
          this.loadAppointments();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = this.translate('appointments.deleteFailed');
        }
      });
    }
  }

  resetForm() {
    this.appointmentForm.reset({
      status: 'pending'
    });
    this.selectedAppointment = null;
    this.showForm = false;
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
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

  private markFormGroupTouched() {
    Object.keys(this.appointmentForm.controls).forEach(key => {
      const control = this.appointmentForm.get(key);
      control?.markAsTouched();
    });
  }
}

