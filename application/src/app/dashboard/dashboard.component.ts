import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totalPatients = 0;
  totalStaff = 0;
  totalAppointments = 0;
  lowStockItems: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('http://localhost:3000/patients').subscribe(data => this.totalPatients = data.length);
    this.http.get<any[]>('http://localhost:3000/staff').subscribe(data => this.totalStaff = data.length);
    this.http.get<any[]>('http://localhost:3000/appointments').subscribe(data => this.totalAppointments = data.length);

    this.http.get<any[]>('http://localhost:3000/inventory').subscribe(data => {
      this.lowStockItems = data.filter(item => item.quantity < 10);
    });
  }
}
