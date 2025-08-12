import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { PaymentService } from '../../../services/payment.service';
import { NavbarComponent } from '../../shared/navbar.component';
import { ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-invoice',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    NavbarComponent
  ],
  encapsulation: ViewEncapsulation.None,
  template: `
    <!-- Navigation -->
    <app-navbar type="customer" theme="customer"></app-navbar>

    <div class="invoice-container">
      <div class="invoice-content">
        <div class="invoice-header">
          <h1 class="invoice-title">Invoice Details</h1>
          <p class="invoice-subtitle">Booking ID: {{ invoiceData?.bookingId }}</p>
        </div>

        <mat-card class="invoice-card">
          <mat-card-header>
            <mat-card-title>Invoice Details</mat-card-title>
            <mat-card-subtitle>Booking ID: {{ invoiceData?.bookingId }}</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content *ngIf="invoiceData; else loading">
            <div class="invoice-section">
              <h3>Payment Information</h3>
              <div class="info-grid">
                <div class="info-item">
                  <strong>Payment ID:</strong> <span>{{ invoiceData.paymentId }}</span>
                </div>
                <div class="info-item">
                  <strong>Transaction ID:</strong> <span>{{ invoiceData.transactionId }}</span>
                </div>
                <div class="info-item">
                  <strong>Invoice Number:</strong> <span>{{ invoiceData.invoiceNumber }}</span>
                </div>
                <div class="info-item">
                  <strong>Amount:</strong> <span>₹{{ invoiceData.serviceCost }}</span>
                </div>
              </div>
            </div>

            <div class="invoice-section">
              <h3>Receiver Information</h3>
              <div class="info-grid">
                <div class="info-item">
                  <strong>Name:</strong> <span>{{ invoiceData.receiverName }}</span>
                </div>
                <div class="info-item">
                  <strong>Address:</strong> <span>{{ invoiceData.receiverAddress }}</span>
                </div>
                <div class="info-item">
                  <strong>PIN:</strong> <span>{{ invoiceData.receiverPin }}</span>
                </div>
                <div class="info-item">
                  <strong>Mobile:</strong> <span>{{ invoiceData.receiverMobile }}</span>
                </div>
              </div>
            </div>

            <div class="invoice-section">
              <h3>Parcel Information</h3>
              <div class="info-grid">
                <div class="info-item">
                  <strong>Weight:</strong> <span>{{ invoiceData.parcelWeight }}g</span>
                </div>
                <div class="info-item">
                  <strong>Contents:</strong> <span>{{ invoiceData.parcelContents }}</span>
                </div>
                <div class="info-item">
                  <strong>Delivery Type:</strong> <span>{{ invoiceData.deliveryType }}</span>
                </div>
                <div class="info-item">
                  <strong>Packing:</strong> <span>{{ invoiceData.packingPreference }}</span>
                </div>
              </div>
            </div>

            <div class="invoice-section">
              <h3>Timing Information</h3>
              <div class="info-grid">
                <div class="info-item">
                  <strong>Pickup Time:</strong> <span>{{ invoiceData.pickupTime | date:'medium' }}</span>
                </div>
                <div class="info-item">
                  <strong>Drop-off Time:</strong> <span>{{ invoiceData.dropoffTime | date:'medium' }}</span>
                </div>
                <div class="info-item">
                  <strong>Payment Time:</strong> <span>{{ invoiceData.paymentTime | date:'medium' }}</span>
                </div>
              </div>
            </div>

            <div class="invoice-actions">
              <button id="download-invoice-btn" mat-raised-button (click)="downloadInvoice()" class="download-btn" 
                      style="background: transparent !important; color: #00bcd4 !important; -webkit-text-fill-color: #00bcd4 !important; border: 2px solid #00bcd4 !important; border-radius: 12px !important; padding: 16px 32px !important; font-size: 1.1rem !important; font-weight: 600 !important; box-shadow: 0 8px 32px rgba(0, 188, 212, 0.2) !important; transition: all 0.3s ease !important; text-transform: none !important; letter-spacing: normal !important;">
                Download Invoice
              </button>
              <button mat-button (click)="goBack()">
                Back to Dashboard
              </button>
            </div>
          </mat-card-content>

          <ng-template #loading>
            <div class="loading-container">
              <mat-spinner diameter="50"></mat-spinner>
              <p>Loading invoice...</p>
            </div>
          </ng-template>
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
      background: #000;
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
      background: radial-gradient(circle at 30% 20%, rgba(0, 188, 212, 0.05) 0%, transparent 50%),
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

    .invoice-header h2 {
      color: #ffffff;
      margin-bottom: 20px;
      font-size: 1.5rem;
      font-weight: 600;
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
      color: #00bcd4;
      margin-bottom: 20px;
      font-size: 1.3rem;
      font-weight: 700;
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
      padding: 12px 16px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .info-item strong {
      color: #e0e0e0;
      font-size: 0.9rem;
    }

    .info-item span {
      color: #ffffff;
      font-weight: 600;
    }

    .invoice-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
      margin-top: 32px;
    }

    .invoice-actions ::ng-deep .mat-mdc-raised-button {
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

    .invoice-actions ::ng-deep .mat-mdc-raised-button:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(0, 188, 212, 0.4);
    }

    .invoice-actions ::ng-deep .mat-mdc-button {
      background: rgba(255, 255, 255, 0.1);
      color: #fff;
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      padding: 16px 32px;
      font-size: 1.1rem;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .invoice-actions ::ng-deep .mat-mdc-button:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(255, 255, 255, 0.3);
      transform: translateY(-1px);
    }

    .invoice-actions ::ng-deep .mat-mdc-raised-button.download-btn {
      background: transparent !important;
      color: #00bcd4 !important;
      -webkit-text-fill-color: #00bcd4 !important;
      border: 2px solid #00bcd4 !important;
      border-radius: 12px !important;
      padding: 16px 32px !important;
      font-size: 1.1rem !important;
      font-weight: 600 !important;
      box-shadow: 0 8px 32px rgba(0, 188, 212, 0.2) !important;
      transition: all 0.3s ease !important;
      text-transform: none !important;
      letter-spacing: normal !important;
      /* Force override any remaining Material Design styles */
      --mdc-filled-button-container-color: transparent !important;
      --mdc-filled-button-label-text-color: #00bcd4 !important;
      --mdc-filled-button-container-elevation: 0 !important;
      --mdc-filled-button-container-shadow-color: transparent !important;
      --mdc-filled-button-container-shape: 12px !important;
    }

    .invoice-actions ::ng-deep .mat-mdc-raised-button.download-btn .mdc-button__label {
      color: #00bcd4 !important;
      -webkit-text-fill-color: #00bcd4 !important;
      /* Force override any remaining Material Design styles */
      --mdc-filled-button-label-text-color: #00bcd4 !important;
    }

    .invoice-actions ::ng-deep .mat-mdc-raised-button.download-btn .mdc-button {
      background: transparent !important;
      color: #00bcd4 !important;
      -webkit-text-fill-color: #00bcd4 !important;
      border: 2px solid #00bcd4 !important;
      /* Force override any remaining Material Design styles */
      --mdc-filled-button-container-color: transparent !important;
      --mdc-filled-button-label-text-color: #00bcd4 !important;
      --mdc-filled-button-container-elevation: 0 !important;
      --mdc-filled-button-container-shadow-color: transparent !important;
      --mdc-filled-button-container-shape: 12px !important;
    }

    .invoice-actions ::ng-deep .mat-mdc-raised-button.download-btn .mdc-button__ripple {
      background: transparent !important;
      /* Force override any remaining Material Design styles */
      --mdc-filled-button-ripple-color: transparent !important;
    }

    .invoice-actions ::ng-deep .mat-mdc-raised-button.download-btn .mdc-elevation-overlay {
      background: transparent !important;
      /* Force override any remaining Material Design styles */
      --mdc-elevation-overlay-color: transparent !important;
    }

    /* Target the button wrapper and any other Material Design elements */
    .invoice-actions ::ng-deep .mat-mdc-raised-button.download-btn .mat-mdc-button-touch-target {
      background: transparent !important;
    }

    .invoice-actions ::ng-deep .mat-mdc-raised-button.download-btn .mat-mdc-button-persistent-ripple {
      background: transparent !important;
    }

    /* Force override any remaining Material Design button styles */
    .invoice-actions ::ng-deep .mat-mdc-raised-button.download-btn,
    .invoice-actions ::ng-deep .mat-mdc-raised-button.download-btn * {
      color: #00bcd4 !important;
      -webkit-text-fill-color: #00bcd4 !important;
    }

    /* Maximum specificity override for download button */
    .invoice-container .invoice-content .invoice-card .invoice-actions ::ng-deep .mat-mdc-raised-button.download-btn {
      background: transparent !important;
      color: #00bcd4 !important;
      -webkit-text-fill-color: #00bcd4 !important;
      border: 2px solid #00bcd4 !important;
      border-radius: 12px !important;
      padding: 16px 32px !important;
      font-size: 1.1rem !important;
      font-weight: 600 !important;
      box-shadow: 0 8px 32px rgba(0, 188, 212, 0.2) !important;
      transition: all 0.3s ease !important;
      text-transform: none !important;
      letter-spacing: normal !important;
      /* Force override any remaining Material Design styles */
      --mdc-filled-button-container-color: transparent !important;
      --mdc-filled-button-label-text-color: #00bcd4 !important;
      --mdc-filled-button-container-elevation: 0 !important;
      --mdc-filled-button-container-shadow-color: transparent !important;
      --mdc-filled-button-container-shape: 12px !important;
    }

    .invoice-container .invoice-content .invoice-card .invoice-actions ::ng-deep .mat-mdc-raised-button.download-btn .mdc-button__label {
      color: #00bcd4 !important;
      -webkit-text-fill-color: #00bcd4 !important;
      --mdc-filled-button-label-text-color: #00bcd4 !important;
    }

    .invoice-container .invoice-content .invoice-card .invoice-actions ::ng-deep .mat-mdc-raised-button.download-btn .mdc-button {
      background: transparent !important;
      color: #00bcd4 !important;
      -webkit-text-fill-color: #00bcd4 !important;
      border: 2px solid #00bcd4 !important;
      --mdc-filled-button-container-color: transparent !important;
      --mdc-filled-button-label-text-color: #00bcd4 !important;
      --mdc-filled-button-container-elevation: 0 !important;
      --mdc-filled-button-container-shadow-color: transparent !important;
      --mdc-filled-button-container-shape: 12px !important;
    }

    /* Target by ID for maximum specificity */
    #download-invoice-btn {
      background: transparent !important;
      color: #00bcd4 !important;
      -webkit-text-fill-color: #00bcd4 !important;
      border: 2px solid #00bcd4 !important;
      border-radius: 12px !important;
      padding: 16px 32px !important;
      font-size: 1.1rem !important;
      font-weight: 600 !important;
      box-shadow: 0 8px 32px rgba(0, 188, 212, 0.2) !important;
      transition: all 0.3s ease !important;
      text-transform: none !important;
      letter-spacing: normal !important;
    }

    #download-invoice-btn:hover:not(:disabled) {
      background: rgba(0, 188, 212, 0.1) !important;
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(0, 188, 212, 0.3);
    }

    #download-invoice-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 40px;
    }

    .loading-container p {
      margin-top: 20px;
      color: #a0a0a0;
      font-size: 1.1rem;
    }

    .loading-container ::ng-deep .mat-mdc-progress-spinner circle {
      stroke: #00bcd4;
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

      .invoice-actions {
        flex-direction: column;
        align-items: center;
      }
    }

    @media (max-width: 480px) {
      .invoice-title {
        font-size: 1.8rem;
      }

      .invoice-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class InvoiceComponent implements OnInit {
  invoiceData: any = null;
  bookingId = '';

  constructor(
    private paymentService: PaymentService,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.bookingId = params['bookingId'];
      this.loadInvoice();
    });
  }

  loadInvoice() {
    this.paymentService.generateInvoice(this.bookingId).subscribe({
      next: (response) => {
        if (response.success) {
          this.invoiceData = response.invoiceData;
        } else {
          this.snackBar.open(response.message || 'Failed to load invoice', 'Close', { duration: 3000 });
        }
      },
      error: (error) => {
        this.snackBar.open('Failed to load invoice', 'Close', { duration: 3000 });
      }
    });
  }

  downloadInvoice() {
    // Implementation for downloading invoice
    this.snackBar.open('Download started...', 'Close', { duration: 2000 });
  }

  goBack() {
    // Navigate back to dashboard
  }
}