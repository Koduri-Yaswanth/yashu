import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { BookingService } from '../../../services/booking.service';
import { CancelBookingService } from '../../../services/cancel-booking.service';
import { BookingPage, Booking } from '../../../models/booking.model';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-all-bookings',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="officer" theme="officer"></app-navbar>

    <div class="bookings-container">
      <div class="bookings-content">
        <div class="bookings-header">
          <h1 class="bookings-title">All Bookings</h1>
          <p class="bookings-subtitle">View and manage all customer bookings</p>
        </div>

        <mat-card class="bookings-card">
          <mat-card-header>
            <mat-card-title>All Bookings</mat-card-title>
            <mat-card-subtitle>View all customer bookings</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
            <!-- Bookings Table -->
            <div class="table-container">
              <table mat-table [dataSource]="bookings" class="bookings-table">
                <ng-container matColumnDef="customerId">
                  <th mat-header-cell *matHeaderCellDef>Customer ID</th>
                  <td mat-cell *matCellDef="let booking">{{ booking.customer?.id || booking.customerId }}</td>
                </ng-container>

                <ng-container matColumnDef="customerName">
                  <th mat-header-cell *matHeaderCellDef>Customer Name</th>
                  <td mat-cell *matCellDef="let booking">{{ booking.customer?.customerName || 'N/A' }}</td>
                </ng-container>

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
                    <button mat-button class="action-btn track-btn" (click)="trackBooking(booking.bookingId)">
                      <mat-icon>track_changes</mat-icon>
                      Track
                    </button>
                    <button mat-button class="action-btn cancel-btn" 
                            *ngIf="booking.parcelStatus === 'BOOKED'"
                            (click)="cancelBooking(booking.bookingId)">
                      <mat-icon>cancel</mat-icon>
                      Cancel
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
          </mat-card-content>
        </mat-card>
      </div>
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
      background: radial-gradient(circle at 30% 20%, rgba(255, 107, 53, 0.05) 0%, transparent 50%),
                  radial-gradient(circle at 70% 80%, rgba(255, 107, 53, 0.05) 0%, transparent 50%);
      pointer-events: none;
    }

    .bookings-content {
      width: 100%;
      max-width: 1400px;
      position: relative;
      z-index: 2;
    }

    .bookings-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .bookings-title {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .bookings-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .bookings-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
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
      margin-top: 20px;
    }

    .bookings-table {
      width: 100%;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12px;
      overflow: hidden;
    }

    .bookings-table ::ng-deep .mat-mdc-header-row {
      background: rgba(255, 107, 53, 0.1);
      border-bottom: 2px solid rgba(255, 107, 53, 0.2);
    }

    .bookings-table ::ng-deep .mat-mdc-header-cell {
      color: #ff6b35;
      font-weight: 700;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .bookings-table ::ng-deep .mat-mdc-row {
      background: rgba(255, 255, 255, 0.02);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      transition: all 0.3s ease;
    }

    .bookings-table ::ng-deep .mat-mdc-row:hover {
      background: rgba(255, 255, 255, 0.08);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .bookings-table ::ng-deep .mat-mdc-cell {
      color: #e0e0e0;
      font-size: 0.9rem;
      padding: 16px 12px;
    }

    .bookings-table ::ng-deep .mat-mdc-cell:first-child {
      padding-left: 24px;
    }

    .bookings-table ::ng-deep .mat-mdc-cell:last-child {
      padding-right: 24px;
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

    .status-new {
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
      color: #fff;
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

    .action-btn {
      margin: 0 4px;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      transition: all 0.3s ease;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .action-btn mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .track-btn {
      background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%);
      color: #fff;
      border: none;
    }

    .track-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(33, 150, 243, 0.4);
    }

    .cancel-btn {
      background: linear-gradient(135deg, #f44336 0%, #d32f2f 100%);
      color: #fff;
      border: none;
    }

    .cancel-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(244, 67, 54, 0.4);
    }

    .test-btn {
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
      color: #fff;
      border: none;
    }

    .test-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(255, 107, 53, 0.4);
    }

    .bookings-table ::ng-deep .mat-mdc-paginator {
      background: rgba(255, 255, 255, 0.05);
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      color: #e0e0e0;
    }

    .bookings-table ::ng-deep .mat-mdc-paginator .mat-mdc-paginator-page-size-label {
      color: #a0a0a0;
    }

    .bookings-table ::ng-deep .mat-mdc-paginator .mat-mdc-paginator-range-label {
      color: #a0a0a0;
    }

    .bookings-table ::ng-deep .mat-mdc-paginator .mat-mdc-paginator-navigation-previous,
    .bookings-table ::ng-deep .mat-mdc-paginator .mat-mdc-paginator-navigation-next {
      color: #ff6b35;
    }

    .bookings-table ::ng-deep .mat-mdc-paginator .mat-mdc-paginator-navigation-previous:hover,
    .bookings-table ::ng-deep .mat-mdc-paginator .mat-mdc-paginator-navigation-next:hover {
      background: rgba(255, 107, 53, 0.1);
    }

    @media (max-width: 768px) {
      .bookings-container {
        padding: 60px 20px 20px;
      }

      .bookings-card {
        padding: 30px 20px;
      }

      .bookings-title {
        font-size: 2rem;
      }

      .bookings-table ::ng-deep .mat-mdc-cell {
        padding: 12px 8px;
        font-size: 0.8rem;
      }

      .action-btn {
        margin: 2px;
        font-size: 0.7rem;
      }
    }

    @media (max-width: 480px) {
      .bookings-title {
        font-size: 1.8rem;
      }

      .bookings-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class AllBookingsComponent implements OnInit {
  bookings: Booking[] = [];
  displayedColumns: string[] = ['customerId', 'customerName', 'bookingId', 'bookingDate', 'receiverName', 'deliveryAddress', 'amount', 'status', 'actions'];
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;

  constructor(
    private bookingService: BookingService,
    private cancelBookingService: CancelBookingService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadBookings();
  }

  loadBookings() {
    this.bookingService.getAllBookings(this.currentPage, this.pageSize).subscribe({
      next: (response: BookingPage) => {
        this.bookings = response.content || [];
        this.totalElements = response.totalElements || 0;
        this.totalPages = response.totalPages || 0;
        this.currentPage = response.currentPage || 0;
      },
      error: (error: any) => {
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
    this.router.navigate(['/officer/tracking'], {
      queryParams: { bookingId: bookingId }
    });
  }

  cancelBooking(bookingId: string) {
    if (confirm('Are you sure you want to cancel this booking?')) {
      this.cancelBookingService.cancelOfficerBooking(bookingId).subscribe({
        next: (response) => {
          if (response.success) {
            this.snackBar.open('Booking cancelled successfully', 'Close', { duration: 3000 });
            // Reload the bookings list
            this.loadBookings();
          } else {
            this.snackBar.open(response.message || 'Failed to cancel booking', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.snackBar.open('Failed to cancel booking. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }


}