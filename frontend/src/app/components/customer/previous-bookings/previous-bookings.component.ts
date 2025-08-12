import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PreviousBookingsService } from '../../../services/previous-bookings.service';
import { BookingPage, Booking } from '../../../models/booking.model';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-previous-bookings',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="customer" theme="customer"></app-navbar>

    <div class="bookings-container">
      <mat-card class="bookings-card">
        <mat-card-header>
          <mat-card-title>Previous Bookings</mat-card-title>
          <mat-card-subtitle>View your booking history</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <!-- Bookings Table -->
          <div class="table-container">
            <table mat-table [dataSource]="bookings" class="bookings-table">
              <ng-container matColumnDef="bookingId">
                <th mat-header-cell *matHeaderCellDef>Booking ID</th>
                <td mat-cell *matCellDef="let booking">{{ booking.bookingId }}</td>
              </ng-container>

              <ng-container matColumnDef="bookingDate">
                <th mat-header-cell *matHeaderCellDef>Booking Date</th>
                <td mat-cell *matCellDef="let booking">{{ booking.createdAt | date:'medium' }}</td>
              </ng-container>

              <ng-container matColumnDef="receiverName">
                <th mat-header-cell *matHeaderCellDef>Receiver Name</th>
                <td mat-cell *matCellDef="let booking">{{ booking.receiverName }}</td>
              </ng-container>

              <ng-container matColumnDef="deliveryAddress">
                <th mat-header-cell *matHeaderCellDef>Delivery Address</th>
                <td mat-cell *matCellDef="let booking">{{ booking.receiverAddress }}</td>
              </ng-container>

              <ng-container matColumnDef="amount">
                <th mat-header-cell *matHeaderCellDef>Amount</th>
                <td mat-cell *matCellDef="let booking">₹{{ booking.parcelServiceCost | number:'1.2-2' }}</td>
              </ng-container>

              <ng-container matColumnDef="status">
                <th mat-header-cell *matHeaderCellDef>Status</th>
                <td mat-cell *matCellDef="let booking">
                  <span class="status-badge" [class]="'status-' + booking.parcelStatus.toLowerCase()">
                    {{ booking.parcelStatus }}
                  </span>
                </td>
              </ng-container>

              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let booking">
                  <button mat-button color="primary" (click)="trackBooking(booking.bookingId)">
                    Track
                  </button>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            </table>

            <mat-paginator 
              [length]="totalElements"
              [pageSize]="pageSize"
              [pageIndex]="currentPage"
              [pageSizeOptions]="[5, 10, 25, 50]"
              (page)="onPageChange($event)">
            </mat-paginator>
          </div>

          <!-- Export Options -->
          <div class="export-section" *ngIf="totalElements > 10">
            <button mat-stroked-button (click)="exportBookings('xls')">
              Export to Excel
            </button>
            <button mat-stroked-button (click)="exportBookings('pdf')">
              Export to PDF
            </button>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .bookings-container {
      min-height: 100vh;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .bookings-container::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: radial-gradient(circle at 30% 20%, rgba(0, 188, 212, 0.05) 0%, transparent 50%),
                  radial-gradient(circle at 70% 80%, rgba(255, 107, 53, 0.05) 0%, transparent 50%);
      pointer-events: none;
    }

    .bookings-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      width: 100%;
      max-width: 1400px;
      position: relative;
      z-index: 2;
    }

    .bookings-card ::ng-deep .mat-mdc-card-header {
      margin-bottom: 30px;
    }

    .bookings-card ::ng-deep .mat-mdc-card-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .bookings-card ::ng-deep .mat-mdc-card-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .table-container {
      margin-top: 30px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12px;
      padding: 20px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .bookings-table {
      width: 100%;
      background: transparent;
    }

    .bookings-table ::ng-deep .mat-mdc-header-row {
      background: rgba(0, 188, 212, 0.1);
      border-bottom: 2px solid rgba(0, 188, 212, 0.3);
    }

    .bookings-table ::ng-deep .mat-mdc-header-cell {
      color: #00bcd4;
      font-weight: 700;
      font-size: 0.95rem;
      padding: 16px 12px;
    }

    .bookings-table ::ng-deep .mat-mdc-row {
      background: rgba(255, 255, 255, 0.02);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      transition: background-color 0.2s ease;
    }

    .bookings-table ::ng-deep .mat-mdc-row:hover {
      background: rgba(255, 255, 255, 0.08);
    }

    .bookings-table ::ng-deep .mat-mdc-cell {
      color: #e0e0e0;
      padding: 16px 12px;
      font-size: 0.9rem;
    }

    .status-badge {
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    
    
    .status-booked { 
      background: linear-gradient(135deg, #4caf50 0%, #388e3c 100%);
      color: #fff;
    }
    
    .status-in_transit { 
      background: linear-gradient(135deg, #ff9800 0%, #f57c00 100%);
      color: #fff;
    }
    
    .status-delivered { 
      background: linear-gradient(135deg, #4caf50 0%, #388e3c 100%);
      color: #fff;
    }
    
    .status-cancelled { 
      background: linear-gradient(135deg, #f44336 0%, #d32f2f 100%);
      color: #fff;
    }

    .bookings-table ::ng-deep .mat-mdc-cell button {
      margin: 0 4px;
      border-radius: 8px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-size: 0.8rem;
      padding: 8px 16px;
      transition: all 0.2s ease;
    }

    .bookings-table ::ng-deep .mat-mdc-cell button[color="primary"] {
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      color: #fff;
      border: none;
      box-shadow: 0 2px 8px rgba(0, 188, 212, 0.2);
    }

    .bookings-table ::ng-deep .mat-mdc-cell button[color="primary"]:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 188, 212, 0.3);
    }

    .bookings-table ::ng-deep .mat-mdc-cell button[color="warn"] {
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
      color: #fff;
      border: none;
      box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
    }

    .bookings-table ::ng-deep .mat-mdc-cell button[color="warn"]:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(255, 107, 53, 0.4);
    }

    .export-section {
      margin-top: 30px;
      display: flex;
      gap: 15px;
      justify-content: center;
    }

    .export-section button {
      background: rgba(255, 255, 255, 0.1);
      border: 2px solid rgba(0, 188, 212, 0.3);
      color: #00bcd4;
      border-radius: 12px;
      padding: 12px 24px;
      font-weight: 600;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      transition: all 0.2s ease;
    }

    .export-section button:hover {
      background: rgba(0, 188, 212, 0.1);
      border-color: #00bcd4;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 188, 212, 0.2);
    }

    /* Paginator styling */
    .bookings-table ::ng-deep .mat-mdc-paginator {
      background: rgba(255, 255, 255, 0.05);
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 0 0 12px 12px;
    }

    .bookings-table ::ng-deep .mat-mdc-paginator-page-size-label {
      color: #a0a0a0;
    }

    .bookings-table ::ng-deep .mat-mdc-paginator-range-label {
      color: #e0e0e0;
    }

    .bookings-table ::ng-deep .mat-mdc-paginator-navigation-previous,
    .bookings-table ::ng-deep .mat-mdc-paginator-navigation-next {
      color: #00bcd4;
    }

    .bookings-table ::ng-deep .mat-mdc-paginator-navigation-previous:hover,
    .bookings-table ::ng-deep .mat-mdc-paginator-navigation-next:hover {
      background: rgba(0, 188, 212, 0.1);
    }

    @media (max-width: 768px) {
      .bookings-container {
        padding: 60px 20px 20px;
      }

      .bookings-card {
        padding: 30px 20px;
      }

      .bookings-card ::ng-deep .mat-mdc-card-title {
        font-size: 2rem;
      }

      .table-container {
        padding: 15px;
        overflow-x: auto;
      }

      .export-section {
        flex-direction: column;
        align-items: center;
      }
    }

    @media (max-width: 480px) {
      .bookings-card ::ng-deep .mat-mdc-card-title {
        font-size: 1.8rem;
      }

      .bookings-card {
        padding: 20px 15px;
      }
    }

    .btn-primary {
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      color: #fff;
      border: none;
      border-radius: 12px;
      padding: 16px 32px;
      font-size: 1.1rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 2px 8px rgba(0, 188, 212, 0.2);
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 188, 212, 0.3);
    }

    .btn-secondary {
      background: rgba(255, 255, 255, 0.1);
      color: #fff;
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      padding: 16px 32px;
      font-size: 1.1rem;
      font-weight: 600;
      transition: all 0.2s ease;
      cursor: pointer;
    }

    .btn-secondary:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(255, 255, 255, 0.3);
      transform: translateY(-1px);
    }
  `]
})
export class PreviousBookingsComponent implements OnInit {
  bookings: Booking[] = [];
  displayedColumns: string[] = ['bookingId', 'bookingDate', 'receiverName', 'deliveryAddress', 'amount', 'status', 'actions'];
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;

  constructor(
    private previousBookingsService: PreviousBookingsService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadBookings();
  }

  loadBookings() {
    this.previousBookingsService.getCustomerBookings(
      this.currentPage, 
      this.pageSize
    ).subscribe({
      next: (response: BookingPage) => {
        this.bookings = response.content;
        this.totalElements = response.totalElements;
        this.totalPages = response.totalPages;
        this.currentPage = response.currentPage;
        console.log('Loaded bookings:', this.bookings);
      },
      error: (error: any) => {
        console.error('Error loading bookings:', error);
        this.snackBar.open('Failed to load bookings', 'Close', { duration: 3000 });
      }
    });
  }

  onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadBookings();
  }

  trackBooking(bookingId: string) {
    this.router.navigate(['/customer/tracking'], { queryParams: { bookingId } });
  }

  exportBookings(format: string) {
    this.previousBookingsService.exportBookings(format).subscribe({
      next: (data: ArrayBuffer) => {
        const filename = `bookings_${new Date().toISOString().split('T')[0]}.${format}`;
        const contentType = format === 'pdf' ? 'application/pdf' : 'text/csv';
        this.downloadFile(data, filename, contentType);
        this.snackBar.open(`Bookings exported successfully as ${format.toUpperCase()}`, 'Close', { duration: 3000 });
      },
      error: (error) => {
        console.error('Export error:', error);
        this.snackBar.open('Failed to export bookings', 'Close', { duration: 3000 });
      }
    });
  }

  private downloadFile(data: ArrayBuffer, filename: string, contentType: string): void {
    const blob = new Blob([data], { type: contentType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }
} 