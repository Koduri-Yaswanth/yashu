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

@Component({
  selector: 'app-payment-success',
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
    <app-navbar type="customer" theme="customer"></app-navbar>

    <div class="success-container">
      <div class="success-content">
        <div class="success-header">
          <h1 class="success-title">Payment Successful!</h1>
          <p class="success-subtitle">Your booking has been confirmed</p>
        </div>

        <mat-card class="success-card">
          <div class="success-icon">
            <mat-icon>check_circle</mat-icon>
          </div>
          
          <mat-card-header>
            <mat-card-title>Payment Successful!</mat-card-title>
            <mat-card-subtitle>Your booking has been confirmed</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
            <!-- Basic Payment Info (always shown) -->
            <div class="payment-details">
              <h3>Payment Information</h3>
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

            <!-- Loading State -->
            <div *ngIf="isLoading" class="loading-container">
              <mat-spinner diameter="50"></mat-spinner>
              <p>Loading invoice details...</p>
            </div>

            <!-- Error State -->
            <div *ngIf="errorMessage" class="error-container">
              <p class="error-message">{{ errorMessage }}</p>
              <button mat-stroked-button (click)="retryLoadInvoice()" style="margin-top: 10px;">
                <mat-icon>refresh</mat-icon>
                Retry Loading Invoice
              </button>
            </div>

            <!-- Invoice Details (when loaded) -->
            <div class="payment-details" *ngIf="invoiceData && !isLoading">
              <h3>Invoice Details</h3>
              <div class="detail-grid">
                <div class="detail-item">
                  <strong>Invoice Number:</strong> {{ invoiceData.invoiceNumber }}
                </div>
              </div>

              <h3>Receiver Information</h3>
              <div class="detail-grid">
                <div class="detail-item">
                  <strong>Name:</strong> {{ invoiceData.receiverName }}
                </div>
                <div class="detail-item">
                  <strong>Address:</strong> {{ invoiceData.receiverAddress }}
                </div>
                <div class="detail-item">
                  <strong>PIN Code:</strong> {{ invoiceData.receiverPin }}
                </div>
                <div class="detail-item">
                  <strong>Mobile:</strong> {{ invoiceData.receiverMobile }}
                </div>
              </div>

              <h3>Parcel Information</h3>
              <div class="detail-grid">
                <div class="detail-item">
                  <strong>Weight:</strong> {{ invoiceData.parcelWeight }}g
                </div>
                <div class="detail-item">
                  <strong>Contents:</strong> {{ invoiceData.parcelContents }}
                </div>
                <div class="detail-item">
                  <strong>Delivery Type:</strong> {{ invoiceData.deliveryType }}
                </div>
                <div class="detail-item">
                  <strong>Packing Preference:</strong> {{ invoiceData.packingPreference }}
                </div>
              </div>

              <h3>Timing Information</h3>
              <div class="detail-grid">
                <div class="detail-item">
                  <strong>Pickup Time:</strong> {{ invoiceData.pickupTime ? (invoiceData.pickupTime | date:'medium') : 'Scheduled' }}
                </div>
                <div class="detail-item">
                  <strong>Drop-off Time:</strong> {{ invoiceData.dropoffTime ? (invoiceData.dropoffTime | date:'medium') : 'Scheduled' }}
                </div>
                <div class="detail-item">
                  <strong>Payment Time:</strong> {{ invoiceData.paymentTime ? (invoiceData.paymentTime | date:'medium') : (transactionDate | date:'medium') }}
                </div>
              </div>

              <h3>Payment Information</h3>
              <div class="detail-grid">
                <div class="detail-item">
                  <strong>Service Cost:</strong> ₹{{ invoiceData.serviceCost | number:'1.2-2' }}
                </div>
                <div class="detail-item">
                  <strong>Payment Type:</strong> Credit/Debit Card
                </div>
                <div class="detail-item">
                  <strong>Status:</strong> PAID
                </div>
              </div>
            </div>

            <div class="next-steps">
              <h3>Next Steps</h3>
              <ul>
                <li>You will receive a confirmation email shortly</li>
                <li>Track your package using the booking ID</li>
                <li>Our team will contact you for pickup scheduling</li>
              </ul>
            </div>
          </mat-card-content>

          <mat-card-actions>
            <button mat-raised-button color="primary" (click)="goToDashboard()">
              Go to Dashboard
            </button>
            <button mat-stroked-button (click)="downloadInvoice()" [disabled]="!bookingId || isLoading">
              <mat-icon>download</mat-icon>
              Download Invoice
            </button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .success-container {
      min-height: 100vh;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      background: #000;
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
      background: radial-gradient(circle at 30% 20%, rgba(0, 188, 212, 0.05) 0%, transparent 50%),
                  radial-gradient(circle at 70% 80%, rgba(255, 107, 53, 0.05) 0%, transparent 50%);
      pointer-events: none;
    }

    .success-content {
      width: 100%;
      max-width: 1000px;
      position: relative;
      z-index: 2;
    }

    .success-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .success-title {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .success-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .success-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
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
      margin-bottom: 20px;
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
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin: 20px 0;
      text-align: left;
    }

    .payment-details h3 {
      color: #00bcd4;
      margin-bottom: 20px;
      font-size: 1.3rem;
      font-weight: 700;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      border-bottom: 2px solid rgba(0, 188, 212, 0.3);
      padding-bottom: 8px;
      margin-top: 20px;
    }

    .payment-details h3:first-child {
      margin-top: 0;
    }

    .detail-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 16px;
      margin-bottom: 20px;
    }

    .detail-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-left: 4px solid #00bcd4;
    }

    .detail-item strong {
      color: #e0e0e0;
      font-size: 0.9rem;
    }

    .detail-item span {
      color: #ffffff;
      font-weight: 600;
    }

    .next-steps {
      margin: 30px 0;
      text-align: left;
    }

    .next-steps h3 {
      color: #00bcd4;
      margin-bottom: 15px;
      font-size: 1.3rem;
      font-weight: 700;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }

    .next-steps ul {
      padding-left: 20px;
    }

    .next-steps li {
      margin: 10px 0;
      color: #a0a0a0;
      font-size: 1rem;
    }

    .success-card ::ng-deep .mat-mdc-card-actions {
      display: flex;
      justify-content: center;
      gap: 16px;
      margin-top: 32px;
    }

    .success-card ::ng-deep .mat-mdc-raised-button {
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      color: #fff;
      border: none;
      border-radius: 12px;
      padding: 16px 32px;
      font-size: 1.1rem;
      font-weight: 600;
      box-shadow: 0 8px 32px rgba(0, 188, 212, 0.3);
      transition: all 0.3s ease;
    }

    .success-card ::ng-deep .mat-mdc-raised-button:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(0, 188, 212, 0.4);
    }

    .success-card ::ng-deep .mat-mdc-stroked-button {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%);
      color: #ffffff;
      border: 2px solid rgba(255, 255, 255, 0.4);
      border-radius: 12px;
      padding: 16px 32px;
      font-size: 1.1rem;
      font-weight: 600;
      transition: all 0.3s ease;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
      backdrop-filter: blur(10px);
    }

    .success-card ::ng-deep .mat-mdc-stroked-button:hover {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.15) 100%);
      border-color: rgba(255, 255, 255, 0.6);
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
    }

    .success-card ::ng-deep .mat-mdc-stroked-button:disabled {
      background: rgba(255, 255, 255, 0.05);
      color: rgba(255, 255, 255, 0.5);
      border-color: rgba(255, 255, 255, 0.2);
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .loading-container, .error-container {
      text-align: center;
      padding: 20px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      margin: 20px 0;
    }

    .loading-container p {
      color: #a0a0a0;
      font-size: 1.1rem;
      margin-top: 16px;
    }

    .loading-container ::ng-deep .mat-mdc-progress-spinner circle {
      stroke: #00bcd4;
    }

    .error-message {
      color: #ff6b6b;
      font-weight: bold;
      font-size: 1rem;
    }

    @media (max-width: 768px) {
      .success-container {
        padding: 60px 20px 20px;
      }

      .success-card {
        padding: 30px 20px;
      }

      .success-title {
        font-size: 2rem;
      }

      .detail-grid {
        grid-template-columns: 1fr;
      }
      
      .detail-item {
        flex-direction: column;
        gap: 5px;
        align-items: flex-start;
      }

      .success-card ::ng-deep .mat-mdc-card-actions {
        flex-direction: column;
        align-items: center;
      }
    }

    @media (max-width: 480px) {
      .success-title {
        font-size: 1.8rem;
      }

      .success-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class PaymentSuccessComponent implements OnInit {
  paymentId: string = '';
  transactionId: string = '';
  amount: number = 0;
  transactionDate: Date = new Date();
  invoiceData: any = null;
  bookingId: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private paymentService: PaymentService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.paymentId = params['paymentId'] || '';
      this.transactionId = params['transactionId'] || '';
      this.amount = parseFloat(params['amount']) || 0;
      this.bookingId = params['bookingId'] || '';
      
      if (this.bookingId) {
        this.loadInvoiceData();
      } else {
        this.errorMessage = 'No booking ID found';
      }
    });
  }

  loadInvoiceData() {
    this.isLoading = true;
    this.errorMessage = ''; // Clear previous errors
    
    this.paymentService.generateInvoice(this.bookingId).subscribe({
      next: (response) => {
        if (response.success) {
          this.invoiceData = response.invoiceData;
        } else {
          const errorMsg = response.message || 'Failed to load invoice';
          this.snackBar.open(errorMsg, 'Close', { duration: 5000 });
          this.errorMessage = errorMsg;
          
          // If it's a payment not found error, provide helpful guidance
          if (errorMsg.includes('Payment not found')) {
            this.errorMessage = 'Payment not found for this booking. This might happen if the payment was not completed successfully. Please contact support if you believe this is an error.';
          }
        }
      },
      error: (error) => {
        const errorMsg = 'Failed to load invoice. Please try again later or contact support.';
        this.snackBar.open(errorMsg, 'Close', { duration: 5000 });
        this.errorMessage = errorMsg;
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  goToDashboard() {
    this.router.navigate(['/customer/dashboard']);
  }

  retryLoadInvoice() {
    this.errorMessage = '';
    this.loadInvoiceData();
  }

  downloadInvoice() {
    if (!this.bookingId) {
      this.snackBar.open('Booking ID not found', 'Close', { duration: 3000 });
      return;
    }

    this.paymentService.downloadInvoicePdf(this.bookingId).subscribe({
      next: (response: any) => {
        // Create blob and download
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `invoice_${this.bookingId}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
        this.snackBar.open('Invoice downloaded successfully', 'Close', { duration: 3000 });
      },
      error: (error) => {
        this.snackBar.open('Failed to download invoice', 'Close', { duration: 3000 });
      }
    });
  }
} 