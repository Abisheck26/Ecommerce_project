import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-patient-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './patient-registration.component.html',
  styleUrls: ['./patient-registration.component.css']
})
export class PatientRegistrationComponent {
  registrationForm: FormGroup;
  successMessage = '';
  errorMessage = '';

  private apiUrl = 'http://localhost:3000/patients'; // JSON server endpoint

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.registrationForm = this.fb.group({
      name: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(1)]],
      gender: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      address: ['', Validators.required]
    });
  }

  // onSubmit() {
  //   if (this.registrationForm.valid) {
  //     this.http.post(this.apiUrl, this.registrationForm.value).subscribe({
  //       next: () => {
  //         this.successMessage = ' Patient registered successfully!';
  //         this.errorMessage = '';
  //         this.registrationForm.reset();
  //       },
  //       error: () => {
  //         this.errorMessage = ' Error saving patient data';
  //         this.successMessage = '';
  //       }
  //     });
  //   }
  // }


  onSubmit() {
    if (this.registrationForm.valid) {
      // First get all patients
      this.http.get<any[]>(this.apiUrl).subscribe(existingPatients => {
        const newId = existingPatients.length > 0 
          ? Math.max(...existingPatients.map(p => p.id)) + 1 
          : 1;
  
        const patientData = { id: newId, ...this.registrationForm.value };
  
        this.http.post(this.apiUrl, patientData).subscribe({
          next: () => {
            this.successMessage = ` Patient registered successfully! Assigned ID: ${newId}`;
            this.errorMessage = '';
            this.registrationForm.reset();
          },
          error: () => {
            this.errorMessage = ' Error saving patient data';
            this.successMessage = '';
          }
        });
      });
    }
  }
  
  
}



// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { PatientService } from '../patient.service';

// @Component({
//   selector: 'app-patient-registration',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './patient-registration.component.html',
//   styleUrls: ['./patient-registration.component.css']
// })
// export class PatientRegistrationComponent {
//   registrationForm: FormGroup;
//   successMessage = '';
//   errorMessage = '';

//   constructor(private fb: FormBuilder, private patientService: PatientService) {
//     this.registrationForm = this.fb.group({
//       name: ['', Validators.required],
//       age: ['', [Validators.required, Validators.min(1)]],
//       gender: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//       phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
//       address: ['', Validators.required]
//     });
//   }

//   onSubmit() {
//     if (this.registrationForm.valid) {
//       this.patientService.addPatient(this.registrationForm.value).subscribe({
//         next: () => {
//           this.successMessage = ' Patient registered successfully!';
//           this.errorMessage = '';
//           this.registrationForm.reset();
//         },
//         error: () => {
//           this.errorMessage = ' Error saving patient data';
//           this.successMessage = '';
//         }
//       });
//     }
//   }
// }
