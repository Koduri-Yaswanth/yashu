import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-officer-dashboard',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule],
  template: `
    <div class="officer-dashboard-container">
      <h2>Officer Dashboard</h2>
      
      <mat-card class="migration-card">
        <mat-card-header>
          <mat-card-title>Database Migration</mat-card-title>
          <mat-card-subtitle>Fix booking status issues</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>This will update all existing bookings with "NEW" status to "BOOKED" status.</p>
          <p>This is needed because we removed the "NEW" status from the system.</p>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" (click)="checkStatusDistribution()">
            Check Current Status Distribution
          </button>
          <button mat-raised-button color="accent" (click)="migrateStatuses()">
            Migrate Statuses
          </button>
        </mat-card-actions>
      </mat-card>
      
      <div *ngIf="statusInfo" class="status-info">
        <pre>{{ statusInfo }}</pre>
      </div>
    </div>
  `,
  styles: [`
    .officer-dashboard-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
      background: #f9f9f9;
      min-height: 100vh;
    }
    
    h2 {
      color: #333;
      margin-bottom: 30px;
      text-align: center;
    }
    
    .migration-card {
      margin-bottom: 20px;
    }
    
    .status-info {
      margin-top: 20px;
      padding: 15px;
      background: #f5f5f5;
      border-radius: 5px;
      font-family: monospace;
      white-space: pre-wrap;
    }
    
    mat-card-actions {
      display: flex;
      gap: 10px;
      padding: 16px;
    }
  `]
})
export class DashboardComponent {
  statusInfo: string = '';

  constructor(
    private http: HttpClient,
    private snackBar: MatSnackBar
  ) {}

  checkStatusDistribution() {
    this.http.get('http://localhost:8080/api/bookings/status-distribution', { responseType: 'text' })
      .subscribe({
        next: (response: string) => {
          this.statusInfo = response;
          this.snackBar.open('Status distribution retrieved successfully', 'Close', { duration: 3000 });
        },
        error: (error) => {
          console.error('Error checking status distribution:', error);
          this.snackBar.open('Failed to check status distribution', 'Close', { duration: 3000 });
        }
      });
  }

  migrateStatuses() {
    this.http.post('http://localhost:8080/api/bookings/migrate-statuses', {}, { responseType: 'text' })
      .subscribe({
        next: (response) => {
          console.log('Status migration response:', response);
          this.snackBar.open('Status migration completed', 'Close', { duration: 3000 });
        },
        error: (error) => {
          console.error('Status migration error:', error);
          this.snackBar.open('Status migration failed', 'Close', { duration: 3000 });
        }
      });
  }
}