import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-prescription-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './prescription-management.component.html',
  styleUrls: ['./prescription-management.component.css']
})
export class PrescriptionManagementComponent {
  prescriptionForm: FormGroup;
  successMessage = '';
  errorMessage = '';

  private apiUrl = 'http://localhost:3000/prescriptions';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.prescriptionForm = this.fb.group({
      patientId: ['', Validators.required],
      doctorName: ['', Validators.required],
      diagnosis: ['', Validators.required],
      medicines: ['', Validators.required],
      notes: ['']
    });
  }

  onSubmit() {
    if (this.prescriptionForm.valid) {
      // Auto-increment ID manually
      this.http.get<any[]>(this.apiUrl).subscribe(existing => {
        const newId = existing.length > 0 ? Math.max(...existing.map(p => p.id)) + 1 : 1;
        const prescriptionData = { id: newId, ...this.prescriptionForm.value };

        this.http.post(this.apiUrl, prescriptionData).subscribe({
          next: () => {
            this.successMessage = `Prescription saved successfully! (ID: ${newId})`;
            this.errorMessage = '';
            this.prescriptionForm.reset();
          },
          error: () => {
            this.errorMessage = ' Error saving prescription data';
            this.successMessage = '';
          }
        });
      });
    }
  }
}
