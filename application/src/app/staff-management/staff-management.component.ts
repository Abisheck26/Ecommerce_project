import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-staff-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './staff-management.component.html',
  styleUrls: ['./staff-management.component.css']
})
export class StaffManagementComponent {
  staffForm: FormGroup;
  staffList: any[] = [];
  successMessage = '';
  errorMessage = '';

  private apiUrl = 'http://localhost:3000/staff';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.staffForm = this.fb.group({
      name: ['', Validators.required],
      role: ['', Validators.required], // doctor, nurse, admin etc.
      department: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
    });

    this.loadStaff();
  }

  // Fetch staff list
  loadStaff() {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (data) => this.staffList = data,
      error: () => this.errorMessage = '❌ Error loading staff list'
    });
  }

  // Add new staff
  onSubmit() {
    if (this.staffForm.valid) {
      this.http.get<any[]>(this.apiUrl).subscribe(existing => {
        const newId = existing.length > 0 ? Math.max(...existing.map(s => s.id)) + 1 : 1;
        const staffData = { id: newId, ...this.staffForm.value };

        this.http.post(this.apiUrl, staffData).subscribe({
          next: () => {
            this.successMessage = `✅ Staff member added successfully! (ID: ${newId})`;
            this.errorMessage = '';
            this.staffForm.reset();
            this.loadStaff();
          },
          error: () => {
            this.errorMessage = '❌ Error adding staff';
            this.successMessage = '';
          }
        });
      });
    }
  }

  // Delete staff
  deleteStaff(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.successMessage = `🗑️ Staff member with ID ${id} deleted`;
        this.loadStaff();
      },
      error: () => this.errorMessage = '❌ Error deleting staff'
    });
  }
}
