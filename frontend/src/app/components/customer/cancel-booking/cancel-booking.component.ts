/**
 * Customer Cancel Booking Component
 * 
 * This component allows customers to cancel their existing courier bookings.
 * It provides a simple form where customers can enter their booking ID
 * to initiate the cancellation process.
 * 
 * Features:
 * - Booking ID input with validation
 * - Real-time form validation with custom error messages
 * - Integration with cancel booking service
 * - Display of cancellation results
 * - User authentication and authorization
 * - Responsive design with Material Design components
 * 
 * @author Courier Management System
 * @version 1.0
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { CancelBookingService } from '../../../services/cancel-booking.service';
import { AuthService } from '../../../services/auth.service';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-cancel-booking',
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
    <app-navbar type="customer" theme="customer"></app-navbar>

    <div class="cancel-container">
      <div class="cancel-content">
        <div class="cancel-header">
          <h1 class="cancel-title">Cancel Booking</h1>
          <p class="cancel-subtitle">Enter your booking ID to cancel your shipment</p>
        </div>

        <mat-card class="cancel-card">
          <mat-card-header>
            <mat-card-title>Cancel Booking</mat-card-title>
            <mat-card-subtitle>Enter your booking ID to cancel your shipment</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
            <form [formGroup]="cancelForm" (ngSubmit)="performCancellation()" class="cancel-form">
              <div class="form-section">
                <h2 class="section-title">
                  <mat-icon>assignment_ind</mat-icon>
                  Booking Details
                </h2>
                <div class="form-field-container">
                  <label class="field-label">Booking ID</label>
                  <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('bookingId')">
                    <input matInput formControlName="bookingId" placeholder="Enter booking ID to cancel" (blur)="onFieldBlur('bookingId')">
                    <mat-error *ngIf="hasFieldError('bookingId')">{{ getFieldErrorMessage('bookingId') }}</mat-error>
                  </mat-form-field>
                </div>
              </div>

              <div class="cancel-actions">
                <button mat-raised-button type="submit" 
                        [disabled]="cancelForm.invalid || isLoading"
                        class="btn-primary">
                  <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                  <span *ngIf="!isLoading">Cancel Booking</span>
                </button>
              </div>
            </form>

                         <div class="cancel-result" *ngIf="cancelResult">
               <h3 class="result-title">
                 <mat-icon>check_circle</mat-icon>
                 Cancellation Result
               </h3>
               <div class="result-grid">
                 <div class="result-item">
                   <span class="result-label">Booking ID:</span>
                   <span class="result-value">{{ cancelResult.bookingId || extractBookingId(cancelResult.message) }}</span>
                 </div>
                 <div class="result-item">
                   <span class="result-label">Status:</span>
                   <span class="result-value status-cancelled">
                     Cancelled
                   </span>
                 </div>
                 <div class="result-item">
                   <span class="result-label">Message:</span>
                   <span class="result-value">{{ cancelResult.message }}</span>
                 </div>
               </div>
             </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .cancel-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .cancel-container::before {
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

    .cancel-content {
      width: 100%;
      max-width: 800px;
      position: relative;
      z-index: 2;
    }

    .cancel-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .cancel-title {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .cancel-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .cancel-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    .cancel-card ::ng-deep .mat-mdc-card-header {
      margin-bottom: 30px;
    }

    .cancel-card ::ng-deep .mat-mdc-card-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .cancel-card ::ng-deep .mat-mdc-card-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .cancel-form {
      margin-bottom: 30px;
    }

    .form-section {
      margin-bottom: 32px;
    }

    .section-title {
      font-size: 1.3rem;
      font-weight: 700;
      margin-bottom: 20px;
      color: #00bcd4;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .section-title mat-icon {
      color: #00bcd4;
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
      color: #00bcd4;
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
      border-color: rgba(0, 188, 212, 0.7);
      background: rgba(255, 255, 255, 0.2);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    .form-field ::ng-deep .mat-mdc-text-field-wrapper.mdc-text-field--focused {
      border-color: #00bcd4;
      background: rgba(255, 255, 255, 0.25);
      box-shadow: 0 0 0 3px rgba(0, 188, 212, 0.2);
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

    /* Additional form field enhancements */
    .form-field ::ng-deep .mat-mdc-form-field-infix {
      padding: 12px 0;
    }

    .form-field ::ng-deep .mat-mdc-form-field-outline {
      color: rgba(255, 255, 255, 0.2);
    }

    .form-field ::ng-deep .mat-mdc-form-field-outline-thick {
      color: #00bcd4;
    }

    /* Enhanced focus states */
    .form-field ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-outline-thick {
      color: #00bcd4;
    }

    .form-field ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-label {
      color: #00bcd4;
    }

    .form-field ::ng-deep .mat-mdc-form-field-error {
      color: #ff6b6b;
      font-size: 0.85rem;
      margin-top: 8px;
      font-weight: 500;
    }

    .cancel-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
      margin-top: 32px;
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

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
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

    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(255, 255, 255, 0.3);
      transform: translateY(-1px);
    }

    .cancel-result {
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
      color: #00bcd4;
    }

    .result-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }

    .result-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .result-label {
      color: #e0e0e0;
      font-size: 0.9rem;
    }

    .result-value {
      color: #ffffff;
      font-weight: 600;
    }

    .status-cancelled {
      background: linear-gradient(135deg, #f44336 0%, #d32f2f 100%);
      color: #fff;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .status-active {
      background: linear-gradient(135deg, #4caf50 0%, #388e3c 100%);
      color: #fff;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .loading-spinner {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 40px;
    }

    .loading-spinner ::ng-deep .mat-mdc-progress-spinner circle {
      stroke: #00bcd4;
    }

    .error-message {
      background: rgba(244, 67, 54, 0.1);
      border: 1px solid rgba(244, 67, 54, 0.3);
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 20px;
      color: #ff6b6b;
    }

    .success-message {
      background: rgba(76, 175, 80, 0.1);
      border: 1px solid rgba(76, 175, 80, 0.3);
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 20px;
      color: #4caf50;
    }

    @media (max-width: 768px) {
      .cancel-container {
        padding: 60px 20px 20px;
      }

      .cancel-card {
        padding: 30px 20px;
      }

      .cancel-title {
        font-size: 2rem;
      }

      .cancel-actions {
        flex-direction: column;
        align-items: center;
      }
    }

    @media (max-width: 480px) {
      .cancel-title {
        font-size: 1.8rem;
      }

      .cancel-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class CancelBookingComponent implements OnInit {
  cancelForm: FormGroup;
  isLoading = false;
  cancelResult: any; // To store cancellation result

  constructor(
    private fb: FormBuilder,
    private cancelBookingService: CancelBookingService,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.cancelForm = this.fb.group({
      bookingId: ['', [Validators.required, Validators.pattern(/^[A-Z0-9]+$/)]]
    });

    // Add real-time validation
    this.cancelForm.valueChanges.subscribe(() => {
      this.triggerValidation();
    });
  }

  ngOnInit() {
    // Check if customer is authenticated
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      this.router.navigate(['/login']);
    }
  }

     extractBookingId(message: string): string {
     // Extract booking ID from message like "Booking cancelled successfully. Booking ID: BK1754499405362"
     const match = message.match(/Booking ID:\s*([A-Z0-9]+)/);
     return match ? match[1] : '';
   }

   performCancellation() {
     if (this.cancelForm.valid) {
         this.isLoading = true;
       const cancelData = this.cancelForm.value;
         
       console.log('Cancelling booking:', cancelData);
         
       this.cancelBookingService.cancelCustomerBooking(cancelData.bookingId).subscribe({
         next: (response: any) => {
             this.isLoading = false;
           if (response.success) {
             this.cancelResult = response;
             this.snackBar.open('Booking cancelled successfully!', 'Close', { duration: 3000 });
             } else {
             this.snackBar.open(response.message || 'Failed to cancel booking', 'Close', { duration: 3000 });
             }
           },
         error: (error: any) => {
             this.isLoading = false;
           console.error('Error cancelling booking:', error);
           
           // Handle backend validation errors
           if (error.error && error.error.errors) {
             this.handleBackendValidationErrors(error.error.errors);
           } else {
             let errorMessage = 'Failed to cancel booking. Please try again.';
             if (error.error && error.error.message) {
               errorMessage = error.error.message;
             }
             this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
           }
         }
       });
     } else {
       this.markFormGroupTouched(this.cancelForm);
     }
   }

  private handleBackendValidationErrors(errors: any) {
    // Clear any existing errors first
    Object.keys(this.cancelForm.controls).forEach(key => {
      const control = this.cancelForm.get(key);
      if (control) {
        control.setErrors(null);
      }
    });

    // Set backend validation errors on form controls
    Object.keys(errors).forEach(fieldName => {
      const control = this.cancelForm.get(fieldName);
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
    Object.keys(this.cancelForm.controls).forEach(key => {
      const control = this.cancelForm.get(key);
      if (control) {
        control.updateValueAndValidity({ onlySelf: false, emitEvent: false });
      }
    });
  }

  hasFieldError(fieldName: string): boolean {
    const field = this.cancelForm.get(fieldName);
    if (!field) return false;
    
    // Show errors when field is invalid AND (touched OR form is submitted)
    return field.invalid && (field.touched || field.dirty);
  }

  getFieldErrorMessage(fieldName: string): string {
    const field = this.cancelForm.get(fieldName);
    if (!field || !field.errors) return '';
    
    // Check for all possible error types
    if (field.errors['required']) {
      return `${this.getFieldDisplayName(fieldName)} is required`;
    }
    if (field.errors['pattern']) {
      if (fieldName === 'bookingId') {
        return 'Please enter a valid booking ID (alphanumeric characters only)';
      }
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
      bookingId: 'Booking ID'
    };
    return displayNames[fieldName] || fieldName;
  }

  onFieldBlur(fieldName: string) {
    const field = this.cancelForm.get(fieldName);
    if (field) {
      field.markAsTouched();
      field.updateValueAndValidity({ onlySelf: false, emitEvent: false });
     }
   }
}