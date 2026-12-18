import { Component, OnInit } from '@angular/core';
import { RestaurantTable } from '../models/restaurant-table';
import { RestaurantTableService } from '../services/restaurant-table.service';

@Component({
  selector: 'app-restaurant-tables',
  templateUrl: './restaurant-tables.component.html',
  styleUrls: ['./restaurant-tables.component.css']
})
export class RestaurantTablesComponent implements OnInit {
  tables: RestaurantTable[] = [];
  tableNumber: number | null = null;
  capacity: number | null = null;
  status: string = 'Available';
  editTableId: number | null = null;
  showTableForm: boolean = false;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private restaurantTableService: RestaurantTableService) {}

  ngOnInit(): void {
    this.loadTables();
  }

  loadTables(): void {
    this.loading = true;
    this.errorMessage = '';

    this.restaurantTableService.getTables().subscribe({
      next: (tables: RestaurantTable[]) => {
        this.tables = tables;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load restaurant tables:', error);
        this.errorMessage = 'Could not load restaurant tables.';
        this.loading = false;
      }
    });
  }

  saveTable(): void {
    if (this.tableNumber === null || this.capacity === null) return;

    if (this.editTableId === null) {
      const table = {
        tableNumber: this.tableNumber,
        capacity: this.capacity,
        status: 'Available'
      };

      this.restaurantTableService.createTable(table).subscribe({
        next: () => {
          this.clearForm();
          this.loadTables();
        },
        error: (error) => {
          console.error('Failed to create table:', error);
          this.errorMessage = 'Could not create table.';
        }
      });
    } else {
      const table: RestaurantTable = {
        id: this.editTableId,
        tableNumber: this.tableNumber,
        capacity: this.capacity,
        status: this.status
      };

      this.restaurantTableService.updateTable(this.editTableId, table).subscribe({
        next: () => {
          this.clearForm();
          this.loadTables();
        },
        error: (error) => {
          console.error('Failed to update table:', error);
          this.errorMessage = 'Could not update table.';
        }
      });
    }
  }

  editTable(table: RestaurantTable): void {
    this.showTableForm = true;
    this.editTableId = table.id;
    this.tableNumber = table.tableNumber;
    this.capacity = table.capacity;
    this.status = table.status;
  }

  deleteTable(id: number): void {
    this.restaurantTableService.deleteTable(id).subscribe({
      next: () => this.loadTables(),
      error: (error) => {
        console.error('Failed to delete table:', error);
        this.errorMessage = 'Could not delete table.';
      }
    });
  }

  changeTableStatus(id: number, statue: string): void {
    this.restaurantTableService.updateTableStatus(id, statue).subscribe({
      next: () => this.loadTables(),
      error: (error) => {
        console.error('Failed to update table status:', error);
        this.errorMessage = 'Could not update table status.';
      }
    });
  }

  clearForm(): void {
    this.tableNumber = null;
    this.capacity = null;
    this.status = 'Available';
    this.editTableId = null;
    this.showTableForm = false;
  }

  getTableImage(table: RestaurantTable): string {
    if (table.capacity === 2) return 'assets/images/tables/table-for-two.jpg';
    if (table.capacity === 4) return 'assets/images/tables/table-for-four.jpg';
    if (table.capacity === 6) return 'assets/images/tables/table-for-six.jpg';
    if (table.capacity === 8) return 'assets/images/tables/table-for-eight.jpg';
    return 'assets/images/tables/table-fallback.jpg';
  }
}
