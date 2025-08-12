import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { TrackingService } from '../../../services/tracking.service';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-officer-tracking',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="officer" theme="officer"></app-navbar>

    <div class="tracking-container">
      <div class="tracking-content">
        <div class="tracking-header">
          <h1 class="tracking-title">Track Parcel</h1>
          <p class="tracking-subtitle">Enter Booking ID to track any parcel</p>
        </div>

        <mat-card class="tracking-card">
          <mat-card-header>
            <mat-card-title>Track Parcel (Officer)</mat-card-title>
            <mat-card-subtitle>Enter Booking ID to track any parcel</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
            <form [formGroup]="trackingForm" (ngSubmit)="trackParcel()" class="tracking-form">
              <div class="form-section">
                <div class="section-title">
                  <mat-icon>search</mat-icon>
                  <span>Track Parcel</span>
                </div>
                <div class="form-field-container">
                  <label class="field-label">Booking ID</label>
                  <mat-form-field appearance="outline" class="form-field">
                    <input matInput formControlName="bookingId" placeholder="Enter booking ID to track">
                    <mat-error *ngIf="trackingForm.get('bookingId')?.hasError('required')">
                      Booking ID is required
                    </mat-error>
                    <mat-error *ngIf="trackingForm.get('bookingId')?.hasError('pattern')">
                      Please enter a valid booking ID
                    </mat-error>
                  </mat-form-field>
                </div>
              </div>

              <div class="tracking-actions">
                <button mat-raised-button type="submit"
                        [disabled]="trackingForm.invalid || isLoading"
                        class="btn-primary">
                  <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                  <span *ngIf="!isLoading">Track Parcel</span>
                </button>
              </div>
            </form>

            <div *ngIf="trackingData" class="tracking-result">
              <div class="result-title">
                <mat-icon>info</mat-icon>
                <span>Tracking Information</span>
              </div>
              <div class="tracking-grid">
                <div class="tracking-item">
                  <span class="tracking-label">Booking ID:</span>
                  <span class="tracking-value">{{ trackingData.bookingId }}</span>
                </div>
                <div class="tracking-item">
                  <span class="tracking-label">Customer Name:</span>
                  <span class="tracking-value">{{ trackingData.customer?.customerName }}</span>
                </div>
                <div class="tracking-item">
                  <span class="tracking-label">Customer Address:</span>
                  <span class="tracking-value">{{ trackingData.customer?.address }}</span>
                </div>
                <div class="tracking-item">
                  <span class="tracking-label">Receiver Name:</span>
                  <span class="tracking-value">{{ trackingData.receiverName }}</span>
                </div>
                <div class="tracking-item">
                  <span class="tracking-label">Receiver Address:</span>
                  <span class="tracking-value">{{ trackingData.receiverAddress }}</span>
                </div>
                <div class="tracking-item">
                  <span class="tracking-label">Booking Date:</span>
                  <span class="tracking-value">{{ trackingData.createdAt | date:'medium' }}</span>
                </div>
                <div class="tracking-item">
                  <span class="tracking-label">Status:</span>
                  <span class="tracking-value">
                    <span class="status-badge" [class]="'status-' + trackingData.parcelStatus.toLowerCase()">
                      {{ trackingData.parcelStatus }}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .tracking-container {
      min-height: 100vh;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .tracking-container::before {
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

    .tracking-content {
      width: 100%;
      max-width: 800px;
      position: relative;
      z-index: 2;
    }

    .tracking-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .tracking-title {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .tracking-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .tracking-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    .tracking-card ::ng-deep .mat-mdc-card-header {
      margin-bottom: 30px;
    }

    .tracking-card ::ng-deep .mat-mdc-card-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .tracking-card ::ng-deep .mat-mdc-card-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .tracking-form {
      margin-bottom: 30px;
    }

    .form-section {
      margin-bottom: 32px;
    }

    .section-title {
      font-size: 1.3rem;
      font-weight: 700;
      margin-bottom: 20px;
      color: #ff6b35;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .section-title mat-icon {
      color: #ff6b35;
      font-size: 1.5rem;
      width: 1.5rem;
      height: 1.5rem;
    }

    .form-field-container {
      width: 100%;
      margin-bottom: 24px;
    }

    .field-label {
      display: block;
      color: #ff6b35;
      font-weight: 600;
      font-size: 0.95rem;
      margin-bottom: 8px;
      margin-left: 4px;
    }

    .form-field {
      width: 100%;
    }

    .form-field ::ng-deep .mat-mdc-form-field {
      color: #fff;
    }

    .form-field ::ng-deep .mat-mdc-form-field-label {
      display: none !important;
    }

    .form-field ::ng-deep .mat-mdc-text-field-wrapper {
      background: rgba(255, 255, 255, 0.15);
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .form-field ::ng-deep .mat-mdc-text-field-wrapper:hover {
      border-color: rgba(255, 107, 53, 0.7);
      background: rgba(255, 255, 255, 0.2);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    .form-field ::ng-deep .mat-mdc-text-field-wrapper.mdc-text-field--focused {
      border-color: #ff6b35;
      background: rgba(255, 255, 255, 0.25);
      box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.2);
    }

    .form-field ::ng-deep .mat-mdc-input-element {
      color: #ffffff;
      font-weight: 600;
      font-size: 1rem;
    }

    .form-field ::ng-deep .mat-mdc-input-element::placeholder {
      color: rgba(255, 255, 255, 0.8);
      opacity: 1;
      font-style: italic;
      font-weight: 500;
    }

    .form-field ::ng-deep .mat-mdc-form-field-subscript-wrapper {
      display: none;
    }

    .form-field ::ng-deep .mat-mdc-form-field-infix {
      padding: 12px 0;
    }

    .form-field ::ng-deep .mat-mdc-form-field-outline {
      color: rgba(255, 255, 255, 0.2);
    }

    .form-field ::ng-deep .mat-mdc-form-field-outline-thick {
      color: #ff6b35;
    }

    .form-field ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-outline-thick {
      color: #ff6b35;
    }

    .form-field ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-label {
      color: #ff6b35;
    }

    .form-field ::ng-deep .mat-mdc-form-field-error {
      color: #ff6b6b;
      font-size: 0.85rem;
      margin-top: 8px;
      font-weight: 500;
    }

    .tracking-actions {
      display: flex;
      justify-content: center;
      margin-top: 32px;
    }

    .tracking-actions h3 {
      color: #ffffff;
      margin-bottom: 16px;
      font-size: 1.2rem;
      font-weight: 600;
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

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .tracking-result {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin-top: 32px;
    }

    .result-title {
      font-size: 1.2rem;
      font-weight: 600;
      margin-bottom: 20px;
      color: #ffffff;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .result-title mat-icon {
      color: #ff6b35;
    }

    .tracking-grid {
      display: grid;
      gap: 16px;
    }

    .tracking-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      transition: all 0.3s ease;
    }

    .tracking-item:hover {
      background: rgba(255, 255, 255, 0.08);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .tracking-label {
      color: #e0e0e0;
      font-size: 0.9rem;
      font-weight: 500;
    }

    .tracking-value {
      color: #ffffff;
      font-weight: 600;
      text-align: right;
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

    @media (max-width: 768px) {
      .tracking-container {
        padding: 60px 20px 20px;
      }

      .tracking-card {
        padding: 30px 20px;
      }

      .tracking-title {
        font-size: 2rem;
      }

      .tracking-actions {
        flex-direction: column;
        align-items: center;
      }

      .tracking-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }

      .tracking-value {
        text-align: left;
      }
    }

    @media (max-width: 480px) {
      .tracking-title {
        font-size: 1.8rem;
      }

      .tracking-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class OfficerTrackingComponent implements OnInit {
  trackingForm: FormGroup;
  isLoading = false;
  trackingData: any = null;

  constructor(
    private fb: FormBuilder,
    private trackingService: TrackingService,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute
  ) {
    this.trackingForm = this.fb.group({
      bookingId: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.checkForBookingId();
  }

  private checkForBookingId(): void {
    this.route.queryParams.subscribe(params => {
      if (params['bookingId']) {
        this.trackingForm.patchValue({ bookingId: params['bookingId'] });
      }
    });
  }

  trackParcel() {
    if (this.trackingForm.valid) {
      this.isLoading = true;
      const bookingId = this.trackingForm.get('bookingId')?.value;

      this.trackingService.trackOfficerBooking(bookingId).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.trackingData = response.booking;
          } else {
            this.snackBar.open(response.message || 'Tracking failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.snackBar.open('Tracking failed. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }
}