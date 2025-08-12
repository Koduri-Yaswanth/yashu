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
      <mat-card class="success-card">
        <div class="success-icon">
          <mat-icon>check_circle</mat-icon>
        </div>
        
        <mat-card-header>
          <mat-card-title>Payment Successful!</mat-card-title>
          <mat-card-subtitle>Your booking has been confirmed</mat-card-subtitle>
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
                  <strong>Receiver Name:</strong> {{ invoiceData?.receiverName || 'N/A' }}
                </div>
                <div class="detail-item">
                  <strong>Receiver Address:</strong> {{ invoiceData?.receiverAddress || 'N/A' }}
                </div>
                <div class="detail-item">
                  <strong>Receiver PIN:</strong> {{ invoiceData?.receiverPin || 'N/A' }}
                </div>
                <div class="detail-item">
                  <strong>Receiver Mobile:</strong> {{ invoiceData?.receiverMobile || 'N/A' }}
                </div>
              </div>

              <div class="invoice-section">
                <h4>Parcel Information</h4>
                <div class="detail-item">
                  <strong>Parcel Weight:</strong> {{ invoiceData?.parcelWeight || 0 }} grams
                </div>
                <div class="detail-item">
                  <strong>Parcel Contents:</strong> {{ invoiceData?.parcelContents || 'N/A' }}
                </div>
                <div class="detail-item">
                  <strong>Delivery Type:</strong> {{ invoiceData?.deliveryType || 'N/A' }}
                </div>
                <div class="detail-item">
                  <strong>Packing Preference:</strong> {{ invoiceData?.packingPreference || 'N/A' }}
                </div>
              </div>

              <div class="invoice-section">
                <h4>Service Details</h4>
                <div class="detail-item">
                  <strong>Pickup Time:</strong> {{ formatDateTime(invoiceData?.pickupTime || '') }}
                </div>
                <div class="detail-item">
                  <strong>Dropoff Time:</strong> {{ formatDateTime(invoiceData?.dropoffTime || '') }}
                </div>
                <div class="detail-item">
                  <strong>Service Cost:</strong> ₹{{ invoiceData?.serviceCost || 0 | number:'1.2-2' }}
                </div>
                <div class="detail-item">
                  <strong>Payment Time:</strong> {{ formatDateTime(invoiceData?.paymentTime || '') }}
                </div>
              </div>

              <div class="invoice-section">
                <h4>Invoice Information</h4>
                <div class="detail-item">
                  <strong>Invoice Number:</strong> {{ invoiceData?.invoiceNumber || 'N/A' }}
                </div>
                <div class="detail-item">
                  <strong>Payment ID:</strong> {{ invoiceData?.paymentId || 'N/A' }}
                </div>
                <div class="detail-item">
                  <strong>Transaction ID:</strong> {{ invoiceData?.transactionId || 'N/A' }}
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
      border: 1px solid rgba(0, 188, 212, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin: 20px 0;
      text-align: left;
    }

    .payment-details h3 {
      color: #00bcd4;
      border-bottom: 2px solid rgba(0, 188, 212, 0.3);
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

    .invoice-details {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(0, 188, 212, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin: 20px 0;
      text-align: left;
    }

    .invoice-details h3 {
      color: #00bcd4;
      border-bottom: 2px solid rgba(0, 188, 212, 0.3);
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
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      margin-bottom: 20px;
    }

    .invoice-section {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(0, 188, 212, 0.1);
      border-radius: 12px;
      padding: 24px;
    }

    .invoice-section h4 {
      color: #00bcd4;
      border-bottom: 2px solid rgba(0, 188, 212, 0.3);
      padding-bottom: 8px;
      margin-bottom: 20px;
      margin-top: 20px;
      font-size: 1.2rem;
      font-weight: 700;
    }

    .invoice-section h4:first-child {
      margin-top: 0;
    }

    .invoice-section .detail-item {
      display: flex;
      justify-content: space-between;
      padding: 12px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      color: #ffffff;
    }

    .invoice-section .detail-item:last-child {
      border-bottom: none;
    }

    .invoice-section .detail-item strong {
      color: #00bcd4;
      font-weight: 600;
    }

    .invoice-section .detail-item span {
      color: #ffffff;
      font-weight: 500;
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

    .detail-item strong {
      color: #00bcd4;
      font-weight: 600;
    }

    .detail-item span {
      color: #ffffff;
      font-weight: 500;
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
      background: transparent !important;
      color: #00bcd4 !important;
      border: 2px solid #00bcd4 !important;
      border-radius: 12px;
      padding: 16px 32px;
      font-size: 1.1rem;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .success-card ::ng-deep .mat-mdc-stroked-button:hover:not(:disabled) {
      background: rgba(0, 188, 212, 0.1) !important;
      transform: translateY(-2px);
      box-shadow: 0 8px 32px rgba(0, 188, 212, 0.2);
    }

    .success-card ::ng-deep .mat-mdc-stroked-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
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

      .download-btn {
        border-color: #00bcd4 !important;
        color: #00bcd4 !important;
      }

      .download-btn:hover {
        background-color: rgba(0, 188, 212, 0.1) !important;
        border-color: #00bcd4 !important;
      }

      .download-btn:disabled {
        border-color: rgba(0, 188, 212, 0.3) !important;
        color: rgba(0, 188, 212, 0.3) !important;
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
      }

      .invoice-grid {
        grid-template-columns: 1fr;
        gap: 15px;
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
      .success-title {
        font-size: 1.8rem;
      }

      .success-card {
        padding: 20px 15px;
      }
    }

    .loading-state, .error-state {
      text-align: center;
      padding: 20px;
      color: #00bcd4;
    }

    .loading-state mat-spinner {
      margin-bottom: 15px;
    }

    .loading-state p, .error-state p {
      font-size: 1.1rem;
      color: #ffffff;
    }

    .error-state mat-icon {
      font-size: 2em;
      margin-bottom: 15px;
      color: #00bcd4;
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
      background: linear-gradient(135deg, #00bcd4 0%, #00acc1 100%);
      color: #fff;
      border: none;
      box-shadow: 0 8px 32px rgba(0, 188, 212, 0.3);
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    mat-card-actions button[color="primary"]:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(0, 188, 212, 0.4);
      background: linear-gradient(135deg, #00acc1 0%, #00bcd4 100%);
    }

    mat-card-actions button[color="primary"]:disabled {
      background: rgba(0, 188, 212, 0.3);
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
      border: 2px solid #00bcd4;
      color: #00bcd4;
      background: rgba(0, 188, 212, 0.1);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    mat-card-actions button.mat-stroked-button:hover {
      background: rgba(0, 188, 212, 0.2);
      border-color: #00acc1;
      color: #00acc1;
      transform: translateY(-2px);
      box-shadow: 0 8px 32px rgba(0, 188, 212, 0.2);
    }

    .dashboard-btn {
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      color: #00bcd4 !important;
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

    .dashboard-btn:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 188, 212, 0.3);
    }

    .download-btn {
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

    .download-btn:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 188, 212, 0.3);
    }
  `]
})
export class PaymentSuccessComponent implements OnInit {
  paymentId: string = '';
  transactionId: string = '';
  amount: number = 0;
  transactionDate: Date = new Date();
  invoiceData: InvoiceData | null = null;
  bookingId: string = '';
  bookingDetails: any = null;
  isLoadingInvoice: boolean = false;
  invoiceError: string = '';
  isDownloading: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private paymentService: PaymentService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      console.log('Payment Success Component - Query params received:', params);
      
      this.paymentId = params['paymentId'] || '';
      this.transactionId = params['transactionId'] || '';
      this.amount = parseFloat(params['amount']) || 0;
      this.bookingId = params['bookingId'] || '';
      
      this.bookingDetails = {
        receiverName: params['receiverName'] || '',
        receiverAddress: params['receiverAddress'] || '',
        receiverPin: params['receiverPin'] || '',
        receiverMobile: params['receiverMobile'] || '',
        parcelWeight: params['parcelWeight'] || '',
        parcelContents: params['parcelContentsDescription'] || params['parcelContents'] || '',
        deliveryType: params['deliveryType'] || '',
        packingPreference: params['parcelPackingPreference'] || params['packingPreference'] || '',
        pickupDate: params['pickupDate'] || '',
        pickupTime: params['pickupTime'] || '',
        dropoffDate: params['dropoffDate'] || '',
        dropoffTime: params['dropoffTime'] || ''
      };
      
      console.log('Payment Success Component - Parsed values:', {
        paymentId: this.paymentId,
        transactionId: this.transactionId,
        amount: this.amount,
        bookingId: this.bookingId,
        bookingDetails: this.bookingDetails
      });
      
      if (this.bookingId && this.bookingId !== 'N/A' && this.bookingId !== '') {
        console.log('Loading invoice data from backend');
        this.loadInvoiceData();
      } else {
        console.log('Generating invoice data for payment');
        this.isLoadingInvoice = false;
        this.invoiceError = '';
        this.generateInvoiceData();
      }
    });
  }

  formatDateTime(dateString: string): string {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  }

  private generateInvoiceData() {
    if (!this.bookingDetails) {
      this.invoiceError = 'No booking details available';
      return;
    }

    this.invoiceData = {
      bookingId: this.bookingDetails.bookingId || 'N/A',
      paymentId: this.paymentId || 'N/A',
      transactionId: this.transactionId || 'N/A',
      invoiceNumber: 'INV-' + Date.now(),
      receiverName: this.bookingDetails.receiverName || 'N/A',
      receiverAddress: this.bookingDetails.receiverAddress || 'N/A',
      receiverPin: this.bookingDetails.receiverPin || 'N/A',
      receiverMobile: this.bookingDetails.receiverMobile || 'N/A',
      parcelWeight: this.bookingDetails.parcelWeight || 0,
      parcelContents: this.bookingDetails.parcelContents || 'N/A',
      deliveryType: this.bookingDetails.deliveryType || 'N/A',
      packingPreference: this.bookingDetails.packingPreference || 'N/A',
      pickupTime: this.bookingDetails.pickupTime || 'N/A',
      dropoffTime: this.bookingDetails.dropoffTime || 'N/A',
      serviceCost: this.amount || 0,
      paymentTime: this.transactionDate.toISOString()
    };
  }

  private loadInvoiceData() {
    if (!this.bookingId || this.bookingId === 'N/A' || this.bookingId === '') {
      this.invoiceError = 'No valid booking ID found';
      this.isLoadingInvoice = false;
      return;
    }

    this.isLoadingInvoice = true;
    this.invoiceError = '';
    
    this.paymentService.generateInvoice(this.bookingId).subscribe({
      next: (response: any) => {
        if (response.success && response.invoiceData) {
          this.invoiceData = response.invoiceData;
          this.isLoadingInvoice = false;
        } else {
          const errorMsg = response.message || 'Failed to load invoice';
          this.snackBar.open(errorMsg, 'Close', { duration: 5000 });
          this.invoiceError = errorMsg;
          
          if (errorMsg.includes('Payment not found')) {
            this.invoiceError = 'Payment not found for this booking. This might happen if the payment was not completed successfully. Please contact support if you believe this is an error.';
          }
        }
      },
      error: (error: any) => {
        console.error('Error loading invoice:', error);
        const errorMsg = 'Failed to load invoice. Please try again later or contact support.';
        this.snackBar.open(errorMsg, 'Close', { duration: 5000 });
        this.invoiceError = errorMsg;
      },
      complete: () => {
        this.isLoadingInvoice = false;
      }
    });
  }

  retryLoadInvoice() {
    this.invoiceError = '';
    this.loadInvoiceData();
  }

  goToDashboard() {
    this.router.navigate(['/customer/dashboard']);
  }

  downloadInvoice() {
    if (!this.invoiceData) {
      this.snackBar.open('No invoice data available to download.', 'Close', { duration: 3000 });
      return;
    }

    this.isDownloading = true;
    const invoiceContent = this.generateInvoiceHTML();
    const blob = new Blob([invoiceContent], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `invoice-${this.invoiceData?.invoiceNumber || this.bookingId}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    this.snackBar.open('Invoice downloaded successfully!', 'Close', { duration: 3000 });
    this.isDownloading = false;
  }

  private generateInvoiceHTML(): string {
    if (!this.invoiceData) {
      return '<html><body><h1>No invoice data available</h1></body></html>';
    }

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Invoice - ${this.invoiceData.invoiceNumber}</title>
          <style>
              body { font-family: Arial, sans-serif; margin: 40px; }
              .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px; }
              .invoice-info { margin-bottom: 30px; }
              .section { margin-bottom: 25px; }
              .section h3 { color: #333; border-bottom: 1px solid #ccc; padding-bottom: 5px; }
              .detail-row { display: flex; justify-content: space-between; margin: 8px 0; }
              .total { font-weight: bold; font-size: 1.2em; color: #333; }
              .footer { margin-top: 40px; text-align: center; color: #666; }
          </style>
      </head>
      <body>
          <div class="header">
              <h1>Courier Service Invoice</h1>
              <p>Invoice Number: ${this.invoiceData.invoiceNumber}</p>
          </div>

          <div class="invoice-info">
              <div class="detail-row">
                  <strong>Booking ID:</strong> <span>${this.invoiceData.bookingId}</span>
              </div>
              <div class="detail-row">
                  <strong>Payment ID:</strong> <span>${this.invoiceData.paymentId}</span>
              </div>
              <div class="detail-row">
                  <strong>Transaction ID:</strong> <span>${this.invoiceData.transactionId}</span>
              </div>
          </div>

          <div class="section">
              <h3>Customer Information</h3>
              <div class="detail-row">
                  <strong>Name:</strong> <span>${this.invoiceData.receiverName}</span>
              </div>
              <div class="detail-row">
                  <strong>Address:</strong> <span>${this.invoiceData.receiverAddress}</span>
              </div>
              <div class="detail-row">
                  <strong>PIN Code:</strong> <span>${this.invoiceData.receiverPin}</span>
              </div>
              <div class="detail-row">
                  <strong>Mobile:</strong> <span>${this.invoiceData.receiverMobile}</span>
              </div>
          </div>

          <div class="section">
              <h3>Parcel Information</h3>
              <div class="detail-row">
                  <strong>Weight:</strong> <span>${this.invoiceData.parcelWeight}g</span>
              </div>
              <div class="detail-row">
                  <strong>Contents:</strong> <span>${this.invoiceData.parcelContents}</span>
              </div>
              <div class="detail-row">
                  <strong>Delivery Type:</strong> <span>${this.invoiceData.deliveryType}</span>
              </div>
              <div class="detail-row">
                  <strong>Packing Preference:</strong> <span>${this.invoiceData.packingPreference}</span>
              </div>
          </div>

          <div class="section">
              <h3>Timing Information</h3>
              <div class="detail-row">
                  <strong>Pickup Time:</strong> <span>${this.invoiceData.pickupTime ? new Date(this.invoiceData.pickupTime).toLocaleString() : 'Scheduled'}</span>
              </div>
              <div class="detail-row">
                  <strong>Drop-off Time:</strong> <span>${this.invoiceData.dropoffTime ? new Date(this.invoiceData.dropoffTime).toLocaleString() : 'Scheduled'}</span>
              </div>
              <div class="detail-row">
                  <strong>Payment Time:</strong> <span>${this.invoiceData.paymentTime ? new Date(this.invoiceData.paymentTime).toLocaleString() : this.transactionDate.toLocaleString()}</span>
              </div>
          </div>

          <div class="section">
              <h3>Payment Information</h3>
              <div class="detail-row">
                  <strong>Service Cost:</strong> <span class="total">₹${this.invoiceData.serviceCost}</span>
              </div>
              <div class="detail-row">
                  <strong>Payment Type:</strong> <span>Credit/Debit Card</span>
              </div>
              <div class="detail-row">
                  <strong>Status:</strong> <span>PAID</span>
              </div>
          </div>

          <div class="footer">
              <p>Thank you for choosing our courier service!</p>
              <p>Generated on: ${new Date().toLocaleString()}</p>
          </div>
      </body>
      </html>
    `;
  }
} 