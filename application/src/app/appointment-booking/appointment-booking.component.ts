import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-appointment-booking',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './appointment-booking.component.html',
  styleUrls: ['./appointment-booking.component.css']
})
export class AppointmentBookingComponent {
  appointmentForm: FormGroup;
  successMessage = '';
  errorMessage = '';

  private apiUrl = 'http://localhost:3000/appointments';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.appointmentForm = this.fb.group({
      patientId: ['', Validators.required],
      doctorName: ['', Validators.required],
      appointmentDate: ['', Validators.required],
      appointmentTime: ['', Validators.required],
      reason: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.appointmentForm.valid) {
      // Manually auto-increment ID
      this.http.get<any[]>(this.apiUrl).subscribe(existing => {
        const newId = existing.length > 0 ? Math.max(...existing.map(a => a.id)) + 1 : 1;
        const appointmentData = { id: newId, ...this.appointmentForm.value };

        this.http.post(this.apiUrl, appointmentData).subscribe({
          next: () => {
            this.successMessage = `Appointment booked successfully! (ID: ${newId})`;
            this.errorMessage = '';
            this.appointmentForm.reset();
          },
          error: () => {
            this.errorMessage = 'Error booking appointment';
            this.successMessage = '';
          }
        });
      });
    }
  }
}
