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
  selector: 'app-officer-invoice',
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

    <div class="invoice-container">
      <div class="invoice-content">
        <div class="invoice-header">
          <h1 class="invoice-title">Invoice Details</h1>
          <p class="invoice-subtitle">Booking ID: {{ invoiceData?.bookingId || 'Loading...' }}</p>
        </div>

        <mat-card class="invoice-card">
          <mat-card-header>
            <mat-card-title>Invoice Details</mat-card-title>
            <mat-card-subtitle>Booking ID: {{ invoiceData?.bookingId || 'Loading...' }}</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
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
            <div *ngIf="invoiceData && !isLoading" class="invoice-details">
              <div class="invoice-section">
                <h3>Payment Information</h3>
                <div class="info-grid">
                  <div class="info-item">
                    <strong>Payment ID:</strong> <span>{{ invoiceData.paymentId || 'N/A' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Transaction ID:</strong> <span>{{ invoiceData.transactionId || 'N/A' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Invoice Number:</strong> <span>{{ invoiceData.invoiceNumber || 'N/A' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Amount:</strong> <span>₹{{ invoiceData.serviceCost || 0 }}</span>
                  </div>
                </div>
              </div>

              <div class="invoice-section">
                <h3>Receiver Information</h3>
                <div class="info-grid">
                  <div class="info-item">
                    <strong>Name:</strong> <span>{{ invoiceData.receiverName || 'N/A' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Address:</strong> <span>{{ invoiceData.receiverAddress || 'N/A' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>PIN:</strong> <span>{{ invoiceData.receiverPin || 'N/A' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Mobile:</strong> <span>{{ invoiceData.receiverMobile || 'N/A' }}</span>
                  </div>
                </div>
              </div>

              <div class="invoice-section">
                <h3>Parcel Information</h3>
                <div class="info-grid">
                  <div class="info-item">
                    <strong>Weight:</strong> <span>{{ invoiceData.parcelWeight || 'N/A' }}g</span>
                  </div>
                  <div class="info-item">
                    <strong>Contents:</strong> <span>{{ invoiceData.parcelContents || invoiceData.parcelContentsDescription || 'N/A' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Delivery Type:</strong> <span>{{ invoiceData.deliveryType || invoiceData.parcelDeliveryType || 'N/A' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Packing Preference:</strong> <span>{{ invoiceData.packingPreference || invoiceData.parcelPackingPreference || 'N/A' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Dimensions:</strong> <span>{{ invoiceData.parcelDimensions || 'N/A' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Fragile:</strong> <span>{{ invoiceData.isFragile ? 'Yes' : 'No' }}</span>
                  </div>
                </div>
              </div>

              <div class="invoice-section">
                <h3>Timing Information</h3>
                <div class="info-grid">
                  <div class="info-item">
                    <strong>Pickup Time:</strong> <span>{{ invoiceData.pickupTime || invoiceData.parcelPickupTime ? ((invoiceData.pickupTime || invoiceData.parcelPickupTime) | date:'medium') : 'Scheduled' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Drop-off Time:</strong> <span>{{ invoiceData.dropoffTime || invoiceData.parcelDropoffTime ? ((invoiceData.dropoffTime || invoiceData.parcelDropoffTime) | date:'medium') : 'Scheduled' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Payment Time:</strong> <span>{{ invoiceData.paymentTime ? (invoiceData.paymentTime | date:'medium') : 'N/A' }}</span>
                  </div>
                </div>
              </div>

              <div class="invoice-section">
                <h3>Sender Information</h3>
                <div class="info-grid">
                  <div class="info-item">
                    <strong>Name:</strong> <span>{{ invoiceData.senderName || invoiceData.customerName || 'N/A' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Address:</strong> <span>{{ invoiceData.senderAddress || invoiceData.customerAddress || 'N/A' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>PIN:</strong> <span>{{ invoiceData.senderPin || invoiceData.customerPin || 'N/A' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Mobile:</strong> <span>{{ invoiceData.senderMobile || invoiceData.customerMobile || 'N/A' }}</span>
                  </div>
                </div>
              </div>

              <div class="invoice-section">
                <h3>Service Details</h3>
                <div class="info-grid">
                  <div class="info-item">
                    <strong>Service Type:</strong> <span>{{ invoiceData.serviceType || 'Standard Delivery' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Priority Level:</strong> <span>{{ invoiceData.priorityLevel || 'Normal' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Insurance:</strong> <span>{{ invoiceData.insurance || 'Not Included' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Special Instructions:</strong> <span>{{ invoiceData.specialInstructions || 'None' }}</span>
                  </div>
                </div>
              </div>

              <div class="invoice-section">
                <h3>Cost Breakdown</h3>
                <div class="info-grid">
                  <div class="info-item">
                    <strong>Base Rate:</strong> <span>₹{{ invoiceData.baseRate || 0 }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Weight Charge:</strong> <span>₹{{ invoiceData.weightCharge || 0 }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Delivery Charge:</strong> <span>₹{{ invoiceData.deliveryCharge || 0 }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Packing Charge:</strong> <span>₹{{ invoiceData.packingCharge || 0 }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Admin Fee:</strong> <span>₹{{ invoiceData.adminFee || 0 }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Tax (18% GST):</strong> <span>₹{{ invoiceData.taxAmount || 0 }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Total Amount:</strong> <span class="total-amount">₹{{ invoiceData.serviceCost || 0 }}</span>
                  </div>
                </div>
              </div>

              <div class="invoice-section">
                <h3>Status & Tracking</h3>
                <div class="info-grid">
                  <div class="info-item">
                    <strong>Booking Status:</strong> <span class="status-confirmed">Confirmed</span>
                  </div>
                  <div class="info-item">
                    <strong>Payment Status:</strong> <span class="status-paid">PAID</span>
                  </div>
                  <div class="info-item">
                    <strong>Current Location:</strong> <span>{{ invoiceData.currentLocation || 'Pickup Pending' }}</span>
                  </div>
                  <div class="info-item">
                    <strong>Estimated Delivery:</strong> <span>{{ invoiceData.estimatedDelivery || 'To be determined' }}</span>
                  </div>
                </div>
              </div>

              <div class="invoice-actions">
                <button mat-raised-button color="primary" (click)="downloadInvoice()" class="download-btn">
                  <mat-icon>download</mat-icon>
                  <span class="download-text">Download Invoice</span>
                </button>
                <button mat-stroked-button (click)="goToDashboard()">
                  Go to Dashboard
                </button>
                <button mat-stroked-button (click)="goBack()">
                  Go Back
                </button>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .invoice-container {
      min-height: 100vh;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .invoice-container::before {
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

    .invoice-content {
      width: 100%;
      max-width: 1000px;
      position: relative;
      z-index: 2;
    }

    .invoice-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .invoice-title {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .invoice-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .invoice-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    .invoice-card ::ng-deep .mat-mdc-card-header {
      margin-bottom: 30px;
    }

    .invoice-card ::ng-deep .mat-mdc-card-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .invoice-card ::ng-deep .mat-mdc-card-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .invoice-section {
      margin-bottom: 32px;
    }

    .invoice-section h3 {
      color: #ff6b35;
      margin-bottom: 20px;
      font-size: 1.3rem;
      font-weight: 700;
      border-bottom: 2px solid rgba(255, 107, 53, 0.3);
      padding-bottom: 8px;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 16px;
    }

    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #ffffff;
      transition: all 0.3s ease;
    }

    .info-item:hover {
      background: rgba(255, 255, 255, 0.08);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .info-item strong {
      color: #e0e0e0;
      font-size: 0.9rem;
      font-weight: 600;
    }

    .info-item span {
      color: #ffffff;
      font-weight: 600;
      text-align: right;
    }

    .status-paid {
      color: #4caf50 !important;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .status-confirmed {
      color: #2196f3 !important;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .total-amount {
      color: #ff6b35 !important;
      font-weight: 700 !important;
      font-size: 1.1rem !important;
    }

    .invoice-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
      margin-top: 32px;
      flex-wrap: wrap;
    }

    .btn-primary {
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

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
    }

    .download-btn {
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%) !important;
      color: #fff !important;
      border: none !important;
      border-radius: 12px !important;
      padding: 16px 32px !important;
      font-size: 1.1rem !important;
      font-weight: 600 !important;
      box-shadow: 0 8px 32px rgba(255, 107, 53, 0.3) !important;
      transition: all 0.3s ease !important;
    }

    .download-btn:hover:not(:disabled) {
      transform: translateY(-2px) !important;
      box-shadow: 0 12px 40px rgba(255, 107, 53, 0.4) !important;
    }

    .download-text {
      color: #ff6b35 !important;
      font-weight: 600;
    }

    .loading-container, .error-container {
      text-align: center;
      padding: 40px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      margin: 20px 0;
    }

    .error-message {
      color: #ff6b6b;
      font-weight: bold;
      font-size: 1.1rem;
    }

    @media (max-width: 768px) {
      .invoice-container {
        padding: 60px 20px 20px;
      }

      .invoice-card {
        padding: 30px 20px;
      }

      .invoice-title {
        font-size: 2rem;
      }

      .info-grid {
        grid-template-columns: 1fr;
      }
      
      .info-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }

      .info-item span {
        text-align: left;
      }

      .invoice-actions {
        flex-direction: column;
        align-items: center;
      }
    }

    @media (max-width: 480px) {
      .invoice-card {
        padding: 20px 15px;
      }

      .invoice-title {
        font-size: 1.8rem;
      }
    }
  `]
})
export class OfficerInvoiceComponent implements OnInit {
  invoiceData: any = null;
  isLoading: boolean = false;
  errorMessage: string = '';
  bookingId: string = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private paymentService: PaymentService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    console.log('OfficerInvoiceComponent initialized');
    this.route.queryParams.subscribe(params => {
      console.log('Query params:', params);
      this.bookingId = params['bookingId'] || '';
      
      if (this.bookingId) {
        this.loadInvoiceData();
      } else {
        console.error('No booking ID found in query params');
        this.errorMessage = 'No booking ID found';
      }
    });
  }

  loadInvoiceData() {
    console.log('Loading invoice data for booking ID:', this.bookingId);
    this.isLoading = true;
    this.errorMessage = '';
    
    this.paymentService.generateInvoice(this.bookingId).subscribe({
      next: (response: any) => {
        console.log('Invoice response:', response);
        if (response.success) {
          this.invoiceData = response.invoiceData;
          console.log('Invoice data loaded:', this.invoiceData);
        } else {
          console.error('Invoice loading failed:', response.message);
          this.snackBar.open(response.message || 'Failed to load invoice', 'Close', { duration: 3000 });
          this.errorMessage = response.message || 'Failed to load invoice';
        }
      },
      error: (error) => {
        console.error('Invoice loading error:', error);
        this.snackBar.open('Failed to load invoice', 'Close', { duration: 3000 });
        this.errorMessage = 'Failed to load invoice';
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  retryLoadInvoice() {
    this.errorMessage = '';
    this.loadInvoiceData();
  }

  downloadInvoice() {
    console.log('Downloading invoice for booking ID:', this.bookingId);
    
    if (!this.bookingId) {
      this.snackBar.open('Booking ID not found', 'Close', { duration: 3000 });
      return;
    }

    this.paymentService.downloadInvoicePdf(this.bookingId).subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `invoice_${this.bookingId}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
        this.snackBar.open('Invoice downloaded successfully!', 'Close', { duration: 3000 });
      },
      error: (error) => {
        console.error('Download error:', error);
        this.snackBar.open('Failed to download invoice', 'Close', { duration: 3000 });
      }
    });
  }

  goToDashboard() {
    this.router.navigate(['/officer/dashboard']);
  }

  goBack() {
    window.history.back();
  }
}
