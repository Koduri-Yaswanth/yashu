import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaymentService } from '../../../services/payment.service';
import { NavbarComponent } from '../../shared/navbar.component';
import { InvoiceData } from '../../../models/payment.model';

@Component({
  selector: 'app-officer-payment-success',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="officer" theme="officer"></app-navbar>

    <div class="success-container">
      <mat-card class="success-card">
        <div class="success-icon">
          <mat-icon>check_circle</mat-icon>
        </div>
        
        <mat-card-header>
          <mat-card-title>Payment Successful! (Officer)</mat-card-title>
          <mat-card-subtitle>Booking has been confirmed</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <!-- Basic Payment Info -->
          <div class="payment-details">
            <h3>
              <mat-icon>payment</mat-icon>
              Payment Information
            </h3>
            <div class="detail-grid">
              <div class="detail-item">
                <strong>Payment ID:</strong> {{ paymentId }}
              </div>
              <div class="detail-item">
                <strong>Transaction ID:</strong> {{ transactionId }}
              </div>
              <div class="detail-item">
                <strong>Amount Paid:</strong> ₹{{ amount | number:'1.2-2' }}
              </div>
              <div class="detail-item">
                <strong>Booking ID:</strong> {{ bookingId }}
              </div>
            </div>
          </div>

          <!-- Invoice Details -->
          <div class="invoice-details" *ngIf="invoiceData">
            <h3>
              <mat-icon>receipt</mat-icon>
              Invoice Details
            </h3>
            <div class="invoice-grid">
              <div class="invoice-section">
                <h4>Customer Information</h4>
                <div class="detail-item">
                  <strong>Receiver Name:</strong> {{ invoiceData.receiverName }}
                </div>
                <div class="detail-item">
                  <strong>Receiver Address:</strong> {{ invoiceData.receiverAddress }}
                </div>
                <div class="detail-item">
                  <strong>Receiver PIN:</strong> {{ invoiceData.receiverPin }}
                </div>
                <div class="detail-item">
                  <strong>Receiver Mobile:</strong> {{ invoiceData.receiverMobile }}
                </div>
              </div>

              <div class="invoice-section">
                <h4>Parcel Information</h4>
                <div class="detail-item">
                  <strong>Parcel Weight:</strong> {{ invoiceData.parcelWeight }} grams
                </div>
                <div class="detail-item">
                  <strong>Parcel Contents:</strong> {{ invoiceData.parcelContents }}
                </div>
                <div class="detail-item">
                  <strong>Delivery Type:</strong> {{ invoiceData.deliveryType }}
                </div>
                <div class="detail-item">
                  <strong>Packing Preference:</strong> {{ invoiceData.packingPreference }}
                </div>
              </div>

              <div class="invoice-section">
                <h4>Service Details</h4>
                <div class="detail-item">
                  <strong>Pickup Time:</strong> {{ formatDateTime(invoiceData.pickupTime) }}
                </div>
                <div class="detail-item">
                  <strong>Dropoff Time:</strong> {{ formatDateTime(invoiceData.dropoffTime) }}
                </div>
                <div class="detail-item">
                  <strong>Service Cost:</strong> ₹{{ invoiceData.serviceCost | number:'1.2-2' }}
                </div>
                <div class="detail-item">
                  <strong>Payment Time:</strong> {{ formatDateTime(invoiceData.paymentTime) }}
                </div>
              </div>

              <div class="invoice-section">
                <h4>Invoice Information</h4>
                <div class="detail-item">
                  <strong>Invoice Number:</strong> {{ invoiceData.invoiceNumber }}
                </div>
                <div class="detail-item">
                  <strong>Payment ID:</strong> {{ invoiceData.paymentId }}
                </div>
                <div class="detail-item">
                  <strong>Transaction ID:</strong> {{ invoiceData.transactionId }}
                </div>
              </div>
            </div>
          </div>

          <!-- Loading State -->
          <div class="loading-state" *ngIf="isLoadingInvoice">
            <mat-spinner diameter="40"></mat-spinner>
            <p>Loading invoice details...</p>
          </div>

          <!-- Error State -->
          <div class="error-state" *ngIf="invoiceError">
            <mat-icon>error</mat-icon>
            <p>{{ invoiceError }}</p>
          </div>
        </mat-card-content>

        <mat-card-actions>
          <button mat-raised-button color="primary" (click)="downloadInvoice()" [disabled]="!invoiceData || isDownloading">
            <mat-icon>download</mat-icon>
            {{ isDownloading ? 'Downloading...' : 'Download Invoice' }}
            <mat-spinner diameter="20" *ngIf="isDownloading"></mat-spinner>
          </button>
          <button mat-stroked-button (click)="goToDashboard()" class="dashboard-btn">
            <mat-icon>dashboard</mat-icon>
            Go to Dashboard
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .success-container {
      min-height: 100vh;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .success-container::before {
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

    .success-card {
      width: 100%;
      max-width: 800px;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      position: relative;
      z-index: 2;
      text-align: center;
    }

    .success-card ::ng-deep .mat-mdc-card-header {
      margin-bottom: 30px;
    }

    .success-card ::ng-deep .mat-mdc-card-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .success-card ::ng-deep .mat-mdc-card-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .success-icon {
      margin-bottom: 30px;
    }

    .success-icon mat-icon {
      font-size: 4em;
      color: #4caf50;
      width: 4em;
      height: 4em;
      filter: drop-shadow(0 4px 8px rgba(76, 175, 80, 0.3));
    }

    .payment-details {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 107, 53, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin: 20px 0;
      text-align: left;
    }

    .payment-details h3 {
      color: #ff6b35;
      border-bottom: 2px solid rgba(255, 107, 53, 0.3);
      padding-bottom: 8px;
      margin-bottom: 20px;
      margin-top: 20px;
      font-size: 1.3rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .payment-details h3:first-child {
      margin-top: 0;
    }

    .detail-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 15px;
      margin-bottom: 20px;
    }

    .detail-item {
      display: flex;
      justify-content: space-between;
      padding: 16px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #ffffff;
      transition: all 0.3s ease;
    }

    .detail-item:hover {
      background: rgba(255, 255, 255, 0.08);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .invoice-details {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 107, 53, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin: 20px 0;
      text-align: left;
    }

    .invoice-details h3 {
      color: #ff6b35;
      border-bottom: 2px solid rgba(255, 107, 53, 0.3);
      padding-bottom: 8px;
      margin-bottom: 20px;
      margin-top: 20px;
      font-size: 1.3rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .invoice-details h3:first-child {
      margin-top: 0;
    }

    .invoice-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 15px;
      margin-bottom: 20px;
    }

    .invoice-section {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 107, 53, 0.1);
      border-radius: 12px;
      padding: 24px;
    }

    .invoice-section h4 {
      color: #ff6b35;
      border-bottom: 2px solid rgba(255, 107, 53, 0.3);
      padding-bottom: 8px;
      margin-bottom: 20px;
      margin-top: 20px;
      font-size: 1.2rem;
      font-weight: 700;
    }

    .invoice-section h4:first-child {
      margin-top: 0;
    }

    .loading-state, .error-state {
      text-align: center;
      padding: 20px;
      color: #ff6b35;
    }

    .loading-state mat-spinner {
      margin-bottom: 15px;
    }

    .loading-state p, .error-state p {
      font-size: 1.1rem;
      color: #e0e0e0;
    }

    .error-state mat-icon {
      font-size: 2em;
      margin-bottom: 15px;
      color: #ff6b35;
    }

    mat-card-actions {
      display: flex;
      justify-content: center;
      gap: 20px;
      margin-top: 30px;
      flex-wrap: wrap;
    }

    mat-card-actions button {
      border-radius: 12px;
      padding: 12px 24px;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    mat-card-actions button[color="primary"] {
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
      color: #fff;
      border: none;
      box-shadow: 0 8px 32px rgba(255, 107, 53, 0.3);
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    mat-card-actions button[color="primary"]:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(255, 107, 53, 0.4);
      background: linear-gradient(135deg, #f7931e 0%, #ff6b35 100%);
    }

    mat-card-actions button[color="primary"]:disabled {
      background: rgba(255, 107, 53, 0.3);
      color: rgba(255, 255, 255, 0.6);
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    mat-card-actions button[color="primary"]:disabled:hover {
      transform: none;
      box-shadow: none;
    }

    mat-card-actions button[color="primary"] mat-spinner {
      margin-left: 8px;
      display: inline-block;
    }

    mat-card-actions button[color="primary"] mat-icon {
      margin-right: 8px;
    }

    mat-card-actions button.mat-stroked-button {
      border: 2px solid #ff6b35;
      color: #ff6b35;
      background: rgba(255, 107, 53, 0.1);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    mat-card-actions button.mat-stroked-button:hover {
      background: rgba(255, 107, 53, 0.2);
      border-color: #f7931e;
      color: #f7931e;
      transform: translateY(-2px);
      box-shadow: 0 8px 32px rgba(255, 107, 53, 0.2);
    }

    .dashboard-btn {
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
      color: #ff6b35 !important;
      border: none;
      border-radius: 12px;
      padding: 16px 32px;
      font-size: 1.1rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.2);
    }

    .dashboard-btn:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
    }

    .download-btn {
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
      color: #fff;
      border: none;
      border-radius: 12px;
      padding: 16px 32px;
      font-size: 1.1rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.2);
    }

    .download-btn:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
    }

    @media (max-width: 768px) {
      .success-container {
        padding: 60px 20px 20px;
      }

      .success-card {
        padding: 30px 20px;
      }

      .detail-grid {
        grid-template-columns: 1fr;
      }
      
      .detail-item {
        flex-direction: column;
        gap: 5px;
      }

      mat-card-actions {
        flex-direction: column;
        align-items: center;
        gap: 15px;
      }

      mat-card-actions button {
        width: 100%;
        max-width: 300px;
      }
    }

    @media (max-width: 480px) {
      .success-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class OfficerPaymentSuccessComponent implements OnInit {
  paymentId: string = '';
  transactionId: string = '';
  amount: number = 0;
  transactionDate: Date = new Date();
  bookingId: string = '';
  invoiceData: InvoiceData | null = null;
  isLoadingInvoice: boolean = true;
  invoiceError: string | null = null;
  isDownloading: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private paymentService: PaymentService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    console.log('OfficerPaymentSuccessComponent initialized');
    this.route.queryParams.subscribe(params => {
      console.log('Query params:', params);
      this.paymentId = params['paymentId'] || '';
      this.transactionId = params['transactionId'] || '';
      this.amount = parseFloat(params['amount']) || 0;
      this.bookingId = params['bookingId'] || '';
      
      if (!this.bookingId) {
        console.error('No booking ID found in query params');
        this.snackBar.open('No booking ID found', 'Close', { duration: 3000 });
        this.router.navigate(['/officer/dashboard']);
      } else {
        this.loadInvoiceDetails();
      }
    });
  }

  formatDateTime(dateString: string): string {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  }

  private loadInvoiceDetails() {
    this.isLoadingInvoice = true;
    this.invoiceError = null;
    this.paymentService.getInvoiceDetails(this.bookingId).subscribe({
      next: (data: any) => {
        if (data.success && data.invoiceData) {
          this.invoiceData = data.invoiceData;
        } else {
          this.invoiceError = data.message || 'Invoice data not available';
        }
        this.isLoadingInvoice = false;
      },
      error: (error: any) => {
        console.error('Error fetching invoice details:', error);
        this.invoiceError = 'Failed to load invoice details. Please try again later.';
        this.isLoadingInvoice = false;
      }
    });
  }

  goToDashboard() {
    this.router.navigate(['/officer/dashboard']);
  }

  downloadInvoice() {
    if (!this.invoiceData) {
      this.snackBar.open('No invoice data available to download.', 'Close', { duration: 3000 });
      return;
    }

    this.isDownloading = true;
    this.paymentService.downloadInvoicePdf(this.bookingId).subscribe({
      next: (response: Blob) => {
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `invoice-${this.invoiceData?.invoiceNumber || this.bookingId}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        this.snackBar.open('Invoice downloaded successfully!', 'Close', { duration: 3000 });
      },
      error: (error: any) => {
        console.error('Error downloading invoice:', error);
        this.snackBar.open('Failed to download invoice. Please try again later.', 'Close', { duration: 3000 });
      },
      complete: () => {
        this.isDownloading = false;
      }
    });
  }
} 