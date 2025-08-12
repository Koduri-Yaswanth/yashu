import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { PickupSchedulingService } from '../../../services/pickup-scheduling.service';
import { Booking } from '../../../models/booking.model';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-pickup-scheduling',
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
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="officer" theme="officer"></app-navbar>

    <div class="pickup-scheduling-container">
      <div class="pickup-scheduling-content">
        <div class="pickup-scheduling-header">
          <h1 class="pickup-scheduling-title">Update Pickup & Drop Schedule</h1>
          <p class="pickup-scheduling-subtitle">Update pickup and drop times based on Booking ID</p>
        </div>

        <mat-card class="scheduling-card">
          <mat-card-header>
            <mat-card-title>Update Pickup & Drop Schedule</mat-card-title>
            <mat-card-subtitle>Update pickup and drop times based on Booking ID</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
            <form [formGroup]="schedulingForm" (ngSubmit)="updateSchedule()" class="scheduling-form">
              <div class="form-section">
                <div class="section-title">
                  <mat-icon>schedule</mat-icon>
                  <span>Schedule Update</span>
                </div>
                
                <div class="form-field-container">
                  <label class="field-label">Booking ID</label>
                  <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('bookingId')">
                    <input matInput formControlName="bookingId" 
                           (blur)="onFieldBlur('bookingId')" placeholder="Enter booking ID to schedule">
                  </mat-form-field>
                  <div class="error-message" *ngIf="hasFieldError('bookingId')">
                    {{ getFieldErrorMessage('bookingId') }}
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Pickup Date</label>
                    <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('pickupDate')">
                      <input matInput [matDatepicker]="pickupDatePicker" 
                             formControlName="pickupDate" (blur)="onFieldBlur('pickupDate')">
                      <mat-datepicker-toggle matSuffix [for]="pickupDatePicker"></mat-datepicker-toggle>
                      <mat-datepicker #pickupDatePicker></mat-datepicker>
                    </mat-form-field>
                    <div class="error-message" *ngIf="hasFieldError('pickupDate')">
                      {{ getFieldErrorMessage('pickupDate') }}
                    </div>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Pickup Time</label>
                    <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('pickupTime')">
                      <input matInput type="time" formControlName="pickupTime" (blur)="onFieldBlur('pickupTime')">
                    </mat-form-field>
                    <div class="error-message" *ngIf="hasFieldError('pickupTime')">
                      {{ getFieldErrorMessage('pickupTime') }}
                    </div>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Drop Date</label>
                    <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('dropDate')">
                      <input matInput [matDatepicker]="dropDatePicker" 
                             formControlName="dropDate" (blur)="onFieldBlur('dropDate')">
                      <mat-datepicker-toggle matSuffix [for]="dropDatePicker"></mat-datepicker-toggle>
                      <mat-datepicker #dropDatePicker></mat-datepicker>
                    </mat-form-field>
                    <div class="error-message" *ngIf="hasFieldError('dropDate')">
                      {{ getFieldErrorMessage('dropDate') }}
                    </div>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Drop Time</label>
                    <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('dropTime')">
                      <input matInput type="time" formControlName="dropTime" (blur)="onFieldBlur('dropTime')">
                    </mat-form-field>
                    <div class="error-message" *ngIf="hasFieldError('dropTime')">
                      {{ getFieldErrorMessage('dropTime') }}
                    </div>
                  </div>
                </div>
              </div>

              <div class="form-actions">
                <button mat-raised-button type="submit" 
                        [disabled]="schedulingForm.invalid || isLoading"
                        class="btn-primary">
                  <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                  <span *ngIf="!isLoading">Update Schedule</span>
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
                  <span class="info-label">Current Pickup:</span>
                  <span class="info-value">{{ bookingData.parcelPickupTime | date:'medium' }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Current Drop:</span>
                  <span class="info-value">{{ bookingData.parcelDropoffTime | date:'medium' }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Status:</span>
                  <span class="status-badge" [class]="'status-' + (bookingData.parcelStatus?.toLowerCase() || 'unknown')">
                    {{ bookingData.parcelStatus || 'Unknown' }}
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
    .pickup-scheduling-container {
      min-height: 100vh;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .pickup-scheduling-container::before {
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

    .pickup-scheduling-content {
      width: 100%;
      max-width: 800px;
      position: relative;
      z-index: 2;
    }

    .pickup-scheduling-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .pickup-scheduling-title {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .pickup-scheduling-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .scheduling-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    .scheduling-card ::ng-deep .mat-mdc-card-header {
      margin-bottom: 30px;
    }

    .scheduling-card ::ng-deep .mat-mdc-card-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .scheduling-card ::ng-deep .mat-mdc-card-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .scheduling-form {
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

    .form-field ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-subscript-wrapper {
      display: block !important;
      height: auto !important;
      overflow: visible !important;
    }

    .form-row {
      display: flex;
      gap: 24px;
      margin-bottom: 24px;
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
      .pickup-scheduling-container {
        padding: 60px 20px 20px;
      }

      .scheduling-card {
        padding: 30px 20px;
      }

      .pickup-scheduling-title {
        font-size: 2rem;
      }

      .form-row {
        flex-direction: column;
        gap: 16px;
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
      .pickup-scheduling-title {
        font-size: 1.8rem;
      }

      .scheduling-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class PickupSchedulingComponent implements OnInit {
  schedulingForm: FormGroup;
  isLoading = false;
  bookingData: Booking | null = null;

  constructor(
    private fb: FormBuilder,
    private pickupSchedulingService: PickupSchedulingService,
    private snackBar: MatSnackBar
  ) {
    this.schedulingForm = this.fb.group({
      bookingId: ['', Validators.required],
      pickupDate: ['', [Validators.required, this.pastDateValidator()]],
      pickupTime: ['', Validators.required],
      dropDate: ['', [Validators.required, this.pastDateValidator()]],
      dropTime: ['', Validators.required]
    }, { validators: this.dateRangeValidator });

    // Add real-time validation
    this.schedulingForm.valueChanges.subscribe(() => {
      this.triggerValidation();
    });
  }

  ngOnInit() {
    // Component initialization
  }

  pastDateValidator() {
    return (control: any) => {
      if (!control.value) return null;
      
      const selectedDate = new Date(control.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        return { pastDate: true };
      }
      return null;
    };
  }

  dateRangeValidator(form: FormGroup) {
    const pickupDate = form.get('pickupDate');
    const dropDate = form.get('dropDate');
    
    if (pickupDate && dropDate && pickupDate.value && dropDate.value) {
      const pickup = new Date(pickupDate.value);
      const drop = new Date(dropDate.value);
      
      if (drop < pickup) {
        dropDate.setErrors({ invalidRange: true });
        return { invalidRange: true };
      }
    }
    
    return null;
  }

  loadBookingInfo() {
    const bookingId = this.schedulingForm.get('bookingId')?.value;
    if (bookingId) {
      this.pickupSchedulingService.getBookingById(bookingId).subscribe({
        next: (booking: Booking) => {
          this.bookingData = booking;
          // Auto-fill current dates and times
          if (booking.parcelPickupTime) {
            const pickupDate = new Date(booking.parcelPickupTime);
            this.schedulingForm.patchValue({
              pickupDate: pickupDate,
              pickupTime: pickupDate.toTimeString().slice(0, 5)
            });
          }
          if (booking.parcelDropoffTime) {
            const dropDate = new Date(booking.parcelDropoffTime);
            this.schedulingForm.patchValue({
              dropDate: dropDate,
              dropTime: dropDate.toTimeString().slice(0, 5)
            });
          }
        },
        error: (error: any) => {
          console.error('Error loading booking:', error);
          this.bookingData = null;
          this.snackBar.open('Booking not found', 'Close', { duration: 3000 });
        }
      });
    }
    // Call blur handler for validation
    this.onFieldBlur('bookingId');
  }

  updateSchedule() {
    if (this.schedulingForm.valid) {
      this.isLoading = true;
      const { bookingId, pickupDate, pickupTime, dropDate, dropTime } = this.schedulingForm.value;

      // Combine date and time
      const pickupDateTime = this.combineDateTime(pickupDate, pickupTime);
      const dropDateTime = this.combineDateTime(dropDate, dropTime);

      console.log('Updating schedule for booking:', bookingId);

      this.pickupSchedulingService.updateSchedule(bookingId, pickupDateTime, dropDateTime).subscribe({
        next: (updatedBooking: Booking) => {
          this.isLoading = false;
          this.bookingData = updatedBooking;
          this.snackBar.open('Schedule updated successfully', 'Close', { duration: 3000 });
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Error updating schedule:', error);
          
          // Handle backend validation errors
          if (error.error && error.error.errors) {
            this.handleBackendValidationErrors(error.error.errors);
          } else {
            let errorMessage = 'Failed to update schedule. Please try again.';
            if (error.error && error.error.message) {
              errorMessage = error.error.message;
            }
            this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
          }
        }
      });
    } else {
      this.markFormGroupTouched(this.schedulingForm);
    }
  }

  private handleBackendValidationErrors(errors: any) {
    // Clear any existing errors first
    Object.keys(this.schedulingForm.controls).forEach(key => {
      const control = this.schedulingForm.get(key);
      if (control) {
        control.setErrors(null);
      }
    });

    // Set backend validation errors on form controls
    Object.keys(errors).forEach(fieldName => {
      const control = this.schedulingForm.get(fieldName);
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

  private combineDateTime(date: Date, time: string): string {
    const dateStr = date.toISOString().split('T')[0];
    return `${dateStr}T${time}:00`;
  }

  private triggerValidation() {
    Object.keys(this.schedulingForm.controls).forEach(key => {
      const control = this.schedulingForm.get(key);
      if (control) {
        control.updateValueAndValidity({ onlySelf: false, emitEvent: false });
      }
    });
  }

  hasFieldError(fieldName: string): boolean {
    const field = this.schedulingForm.get(fieldName);
    if (!field) return false;
    
    // Show errors when field is invalid AND (touched OR form is submitted)
    return field.invalid && (field.touched || field.dirty);
  }

  getFieldErrorMessage(fieldName: string): string {
    const field = this.schedulingForm.get(fieldName);
    if (!field || !field.errors) return '';
    
    // Check for all possible error types
    if (field.errors['required']) {
      return `${this.getFieldDisplayName(fieldName)} is required`;
    }
    if (field.errors['pattern']) {
      if (fieldName === 'bookingId') {
        return 'Please enter a valid booking ID';
      }
    }
    if (field.errors['pastDate']) {
      return 'Date cannot be in the past';
    }
    if (field.errors['invalidRange']) {
      return 'Drop date must be after pickup date';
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
      pickupDate: 'Pickup date',
      pickupTime: 'Pickup time',
      dropDate: 'Drop date',
      dropTime: 'Drop time'
    };
    return displayNames[fieldName] || fieldName;
  }

  onFieldBlur(fieldName: string) {
    const field = this.schedulingForm.get(fieldName);
    if (field) {
      field.markAsTouched();
      field.updateValueAndValidity({ onlySelf: false, emitEvent: false });
    }
  }
}