import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { DeliveryStatusService } from '../../../services/delivery-status.service';
import { Booking } from '../../../models/booking.model';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-delivery-status',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatIconModule,
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="officer" theme="officer"></app-navbar>

    <div class="delivery-status-container">
      <div class="delivery-status-content">
        <div class="delivery-status-header">
          <h1 class="delivery-status-title">Update Delivery Status</h1>
          <p class="delivery-status-subtitle">Update parcel status based on Booking ID</p>
        </div>

        <mat-card class="status-card">
          <mat-card-header>
            <mat-card-title>Update Delivery Status</mat-card-title>
            <mat-card-subtitle>Update parcel status based on Booking ID</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
            <form [formGroup]="statusForm" (ngSubmit)="updateStatus()" class="status-form">
              <div class="form-section">
                <div class="section-title">
                  <mat-icon>update</mat-icon>
                  <span>Status Update</span>
                </div>
                
                <div class="form-field-container">
                  <label class="field-label">Booking ID</label>
                  <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('bookingId')">
                    <input matInput formControlName="bookingId" 
                           (blur)="onFieldBlur('bookingId'); loadBookingInfo()">
                  </mat-form-field>
                  <div class="error-message" *ngIf="hasFieldError('bookingId')">
                    {{ getFieldErrorMessage('bookingId') }}
                  </div>
                </div>

                <div class="form-field-container">
                  <label class="field-label">Update Status</label>
                  <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('status')">
                    <mat-select formControlName="status" (blur)="onFieldBlur('status')">
                      <mat-option value="BOOKED">Booked</mat-option>
                      <mat-option value="SCHEDULED">Scheduled</mat-option>
                      <mat-option value="PICKED_UP">Picked Up</mat-option>
                      <mat-option value="ASSIGNED">Assigned</mat-option>
                      <mat-option value="BOOKED">Booked</mat-option>
                      <mat-option value="IN_TRANSIT">In Transit</mat-option>
                      <mat-option value="DELIVERED">Delivered</mat-option>
                      <mat-option value="CANCELLED">Cancelled</mat-option>
                    </mat-select>
                  </mat-form-field>
                  <div class="error-message" *ngIf="hasFieldError('status')">
                    {{ getFieldErrorMessage('status') }}
                  </div>
                </div>
              </div>

              <div class="form-actions">
                <button mat-raised-button type="submit" 
                        [disabled]="statusForm.invalid || isLoading"
                        class="btn-primary">
                  <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                  <span *ngIf="!isLoading">Update Status</span>
                </button>
              </div>
            </form>

            <div *ngIf="bookingData" class="booking-info">
              <div class="info-title">
                <mat-icon>info_outline</mat-icon>
                <span>Current Booking Information</span>
              </div>
              <div class="info-grid">
                <div class="info-item">
                  <span class="info-label">Booking ID:</span>
                  <span class="info-value">{{ bookingData.bookingId }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Customer Name:</span>
                  <span class="info-value">{{ bookingData.customer?.customerName || 'N/A' }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Receiver Name:</span>
                  <span class="info-value">{{ bookingData.receiverName }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Current Status:</span>
                  <span class="status-badge" [class]="'status-' + (bookingData.parcelStatus?.toLowerCase() || 'unknown')">
                    {{ bookingData.parcelStatus || 'Unknown' }}
                  </span>
                </div>
                <div class="info-item">
                  <span class="info-label">Delivery Address:</span>
                  <span class="info-value">{{ bookingData.receiverAddress }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Amount:</span>
                  <span class="info-value">₹{{ bookingData.parcelServiceCost | number:'1.2-2' }}</span>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .delivery-status-container {
      min-height: 100vh;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .delivery-status-container::before {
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

    .delivery-status-content {
      width: 100%;
      max-width: 800px;
      position: relative;
      z-index: 2;
    }

    .delivery-status-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .delivery-status-title {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .delivery-status-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .status-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    .status-card ::ng-deep .mat-mdc-card-header {
      margin-bottom: 30px;
    }

    .status-card ::ng-deep .mat-mdc-card-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .status-card ::ng-deep .mat-mdc-card-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .status-form {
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

    /* Hide the default mat-label since we're using custom labels */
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
      display: none !important;
    }

    .form-field ::ng-deep .mat-mdc-form-field-error {
      display: none !important;
    }

    .form-field ::ng-deep .mat-mdc-form-field-error-wrapper {
      display: none !important;
    }

    /* Additional form field enhancements */
    .form-field ::ng-deep .mat-mdc-form-field-infix {
      padding: 12px 0;
    }

    .form-field ::ng-deep .mat-mdc-form-field-outline {
      color: rgba(255, 255, 255, 0.2);
    }

    .form-field ::ng-deep .mat-mdc-form-field-outline-thick {
      color: #ff6b35;
    }

    /* Enhanced focus states */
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

    .form-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
      margin-top: 32px;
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

    .booking-info {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin-top: 32px;
    }

    .info-title {
      font-size: 1.2rem;
      font-weight: 600;
      margin-bottom: 20px;
      color: #ffffff;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .info-title mat-icon {
      color: #ff6b35;
    }

    .info-grid {
      display: grid;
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

    .info-label {
      color: #e0e0e0;
      font-size: 0.9rem;
    }

    .info-value {
      color: #ffffff;
      font-weight: 600;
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


    
    .status-scheduled {
      background: linear-gradient(135deg, #ff9800 0%, #f57c00 100%);
      color: #fff;
    }
    
    .status-picked_up {
      background: linear-gradient(135deg, #4caf50 0%, #388e3c 100%);
      color: #fff;
    }
    
    .status-assigned {
      background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%);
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

    .error-message {
      color: #ff6b6b;
      font-size: 0.85rem;
      margin-top: 8px;
      font-weight: 500;
      padding: 8px 12px;
      background: rgba(255, 107, 107, 0.1);
      border: 1px solid rgba(255, 107, 107, 0.3);
      border-radius: 6px;
      margin-left: 4px;
      display: block;
      animation: fadeIn 0.3s ease-in;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(-5px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .form-field ::ng-deep .mat-mdc-form-field-subscript-wrapper {
      display: none !important;
    }

    .form-field ::ng-deep .mat-mdc-form-field-error {
      display: none !important;
    }

    .form-field ::ng-deep .mat-mdc-form-field-error-wrapper {
      display: none !important;
    }

    @media (max-width: 768px) {
      .delivery-status-container {
        padding: 60px 20px 20px;
      }

      .status-card {
        padding: 30px 20px;
      }

      .delivery-status-title {
        font-size: 2rem;
      }

      .form-actions {
        flex-direction: column;
        align-items: center;
      }

      .info-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }
    }

    @media (max-width: 480px) {
      .delivery-status-title {
        font-size: 1.8rem;
      }

      .status-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class DeliveryStatusComponent {
  statusForm: FormGroup;
  isLoading = false;
  bookingData: Booking | null = null;

  constructor(
    private fb: FormBuilder,
    private deliveryStatusService: DeliveryStatusService,
    private snackBar: MatSnackBar
  ) {
    this.statusForm = this.fb.group({
      bookingId: ['', Validators.required],
      status: ['', Validators.required]
    });

    // Add real-time validation
    this.statusForm.valueChanges.subscribe(() => {
      this.triggerValidation();
    });
  }

  loadBookingInfo() {
    const bookingId = this.statusForm.get('bookingId')?.value;
    if (bookingId) {
      this.deliveryStatusService.getBookingById(bookingId).subscribe({
        next: (booking: Booking) => {
          this.bookingData = booking;
          // Auto-fill current status
          this.statusForm.patchValue({ status: booking.parcelStatus });
        },
        error: (error: any) => {
          console.error('Error loading booking:', error);
          this.bookingData = null;
          this.snackBar.open('Booking not found', 'Close', { duration: 3000 });
        }
      });
    }
  }

  updateStatus() {
    if (this.statusForm.valid) {
      this.isLoading = true;
      const statusData = this.statusForm.value;

      console.log('Updating status:', statusData);
      console.log('Current form state:', this.statusForm.value);
      console.log('Form valid:', this.statusForm.valid);
      
      // Validate that we have a valid status
      if (!statusData.status || statusData.status === '') {
        this.isLoading = false;
        this.snackBar.open('Please select a valid status', 'Close', { duration: 3000 });
        return;
      }

      this.deliveryStatusService.updateDeliveryStatus(statusData.bookingId, statusData.status).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          console.log('Status update response:', response);
          
          // Backend returns the updated Booking object directly
          if (response && response.parcelStatus) {
            this.bookingData = response;
            
            // Show success message with the new status
            const newStatus = response.parcelStatus;
            this.snackBar.open(`Status updated successfully to: ${newStatus}!`, 'Close', { duration: 3000 });
            
            // Refresh the form to show the new status
            this.statusForm.patchValue({
              status: response.parcelStatus
            });
            
            // Also refresh the booking info display
            this.loadBookingInfo();
          } else {
            this.snackBar.open('Failed to update status - invalid response', 'Close', { duration: 3000 });
          }
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Error updating status:', error);
          
          let errorMessage = 'Failed to update status. Please try again.';
          
          // Handle different types of errors
          if (error.status === 404) {
            errorMessage = 'Booking not found. Please check the booking ID.';
          } else if (error.status === 400) {
            errorMessage = 'Invalid status value. Please select a valid status.';
          } else if (error.error && error.error.message) {
            errorMessage = error.error.message;
          } else if (error.message) {
            errorMessage = error.message;
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
        }
      });
    } else {
      this.markFormGroupTouched(this.statusForm);
    }
  }

  private handleBackendValidationErrors(errors: any) {
    // Clear any existing errors first
    Object.keys(this.statusForm.controls).forEach(key => {
      const control = this.statusForm.get(key);
      if (control) {
        control.setErrors(null);
      }
    });

    // Set backend validation errors on form controls
    Object.keys(errors).forEach(fieldName => {
      const control = this.statusForm.get(fieldName);
      if (control) {
        control.setErrors({ [fieldName]: errors[fieldName] });
        control.markAsTouched();
      }
    });

    // Show general error message
    this.snackBar.open('Please correct the validation errors below', 'Close', { duration: 5000 });
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      if (control) {
        control.markAsTouched();
      }
    });
  }

  private triggerValidation() {
    Object.keys(this.statusForm.controls).forEach(key => {
      const control = this.statusForm.get(key);
      if (control) {
        control.updateValueAndValidity({ onlySelf: false, emitEvent: false });
      }
    });
  }

  hasFieldError(fieldName: string): boolean {
    const field = this.statusForm.get(fieldName);
    if (!field) return false;
    
    // Show errors when field is invalid AND (touched OR form is submitted)
    return field.invalid && (field.touched || field.dirty);
  }

  getFieldErrorMessage(fieldName: string): string {
    const field = this.statusForm.get(fieldName);
    if (!field || !field.errors) return '';
    
    // Check for all possible error types
    if (field.errors['required']) {
      return `${this.getFieldDisplayName(fieldName)} is required`;
    }
    
    // Check for any other custom errors (including backend validation errors)
    const errorKeys = Object.keys(field.errors);
    for (const errorKey of errorKeys) {
      if (field.errors[errorKey] && typeof field.errors[errorKey] === 'string') {
        return field.errors[errorKey];
      }
    }
    
    return `${this.getFieldDisplayName(fieldName)} is invalid`;
  }

  private getFieldDisplayName(fieldName: string): string {
    const displayNames: { [key: string]: string } = {
      bookingId: 'Booking ID',
      status: 'Status'
    };
    return displayNames[fieldName] || fieldName;
  }

  onFieldBlur(fieldName: string) {
    const field = this.statusForm.get(fieldName);
    if (field) {
      field.markAsTouched();
      field.updateValueAndValidity({ onlySelf: false, emitEvent: false });
    }
  }
}