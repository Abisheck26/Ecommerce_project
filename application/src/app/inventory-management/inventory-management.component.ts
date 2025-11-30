import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-inventory-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './inventory-management.component.html',
  styleUrls: ['./inventory-management.component.css']
})
export class InventoryManagementComponent {
  inventoryForm: FormGroup;
  inventoryList: any[] = [];
  successMessage = '';
  errorMessage = '';

  private apiUrl = 'http://localhost:3000/inventory';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.inventoryForm = this.fb.group({
      itemName: ['', Validators.required],
      category: ['', Validators.required],   // e.g. Medicine, Equipment
      quantity: ['', [Validators.required, Validators.min(1)]],
      supplier: ['', Validators.required]
    });

    this.loadInventory();
  }

  // Fetch inventory
  loadInventory() {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (data) => this.inventoryList = data,
      error: () => this.errorMessage = '❌ Error loading inventory'
    });
  }

  // Add item
  onSubmit() {
    if (this.inventoryForm.valid) {
      this.http.get<any[]>(this.apiUrl).subscribe(existing => {
        const newId = existing.length > 0 ? Math.max(...existing.map(i => i.id)) + 1 : 1;
        const inventoryData = { id: newId, ...this.inventoryForm.value };

        this.http.post(this.apiUrl, inventoryData).subscribe({
          next: () => {
            this.successMessage = `✅ Item added successfully! (ID: ${newId})`;
            this.errorMessage = '';
            this.inventoryForm.reset();
            this.loadInventory();
          },
          error: () => {
            this.errorMessage = '❌ Error adding item';
            this.successMessage = '';
          }
        });
      });
    }
  }

  // Delete item
  deleteItem(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.successMessage = `🗑️ Item with ID ${id} deleted`;
        this.loadInventory();
      },
      error: () => this.errorMessage = '❌ Error deleting item'
    });
  }
}
