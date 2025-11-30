import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { DoctorDashboardComponent } from './doctor-dashboard/doctor-dashboard.component';
import { PatientDashboardComponent } from './patient-dashboard/patient-dashboard.component';
import { PatientRegistrationComponent } from './patient-registration/patient-registration.component';
import { PrescriptionManagementComponent } from './prescription-management/prescription-management.component';
import { AppointmentBookingComponent } from './appointment-booking/appointment-booking.component';
import { StaffManagementComponent } from './staff-management/staff-management.component';
import { InventoryManagementComponent } from './inventory-management/inventory-management.component';
import { DashboardComponent } from './dashboard/dashboard.component';

// @Component({ standalone: true, template: `<h1>Welcome Admin</h1>` })
// export class AdminDashboard {}

// @Component({ standalone: true, template: `<h1>Welcome Doctor</h1>` })
// export class DoctorDashboard {}

// @Component({ standalone: true, template: `<h1>Welcome Patient</h1>` })
// export class PatientDashboard {}

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'login', component: LoginComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent },
  { path: 'doctor-dashboard', component: DoctorDashboardComponent },
  { path: 'patient-dashboard', component: PatientDashboardComponent },
  { path: 'patient-registration', component: PatientRegistrationComponent },
  { path: 'prescription-management', component: PrescriptionManagementComponent },
  { path: 'appointment-booking', component: AppointmentBookingComponent },
  { path: 'staff-management', component: StaffManagementComponent },
  { path: 'inventory-management', component: InventoryManagementComponent },
  { path: 'dashboard', component: DashboardComponent }
];
