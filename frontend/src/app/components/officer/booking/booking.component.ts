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
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { BookingService } from '../../../services/booking.service';
import { AuthService } from '../../../services/auth.service';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-officer-booking',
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
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="officer" theme="officer"></app-navbar>

    <div class="booking-container">
      <div class="booking-content">
        <div class="booking-header">
          <h1 class="booking-title">Create Customer Booking</h1>
          <p class="booking-subtitle">Fill in the details to create a courier booking for customer</p>
        </div>

        <mat-card class="booking-card">
          <mat-card-header>
            <mat-card-title>Create Customer Booking</mat-card-title>
            <mat-card-subtitle>Fill in the details to create a courier booking for customer</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
            <form [formGroup]="bookingForm" (ngSubmit)="createBooking()" class="booking-form">
              <div class="form-section">
                <h3>Customer Details</h3>
                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Customer Name</label>
                    <mat-form-field appearance="outline" class="full-width">
                      <input matInput formControlName="customerName">
                      <mat-error *ngIf="bookingForm.get('customerName')?.hasError('required')">
                        Customer name is required
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Customer Email</label>
                    <mat-form-field appearance="outline" class="full-width">
                      <input matInput formControlName="customerEmail" type="email">
                      <mat-error *ngIf="bookingForm.get('customerEmail')?.hasError('required')">
                        Customer email is required
                      </mat-error>
                      <mat-error *ngIf="bookingForm.get('customerEmail')?.hasError('email')">
                        Please enter a valid email
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Customer Mobile</label>
                    <mat-form-field appearance="outline" class="full-width">
                      <input matInput formControlName="customerMobile">
                      <mat-error *ngIf="bookingForm.get('customerMobile')?.hasError('required')">
                        Customer mobile is required
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>
              </div>

              <div class="form-section">
                <h3>Receiver Details</h3>
                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Receiver Name</label>
                    <mat-form-field appearance="outline" class="full-width">
                      <input matInput formControlName="receiverName">
                      <mat-error *ngIf="bookingForm.get('receiverName')?.hasError('required')">
                        Receiver name is required
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Receiver Address</label>
                    <mat-form-field appearance="outline" class="full-width">
                      <textarea matInput formControlName="receiverAddress" rows="3"></textarea>
                      <mat-error *ngIf="bookingForm.get('receiverAddress')?.hasError('required')">
                        Receiver address is required
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">PIN Code</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput formControlName="receiverPin">
                      <mat-error *ngIf="bookingForm.get('receiverPin')?.hasError('required')">
                        PIN code is required
                      </mat-error>
                      <mat-error *ngIf="bookingForm.get('receiverPin')?.hasError('pattern')">
                        PIN code must be 6 digits starting with 1-9
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>
              </div>

              <div class="form-section">
                <h3>Package Details</h3>
                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Package Weight (kg)</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput formControlName="packageWeight" type="number" step="0.1">
                      <mat-error *ngIf="bookingForm.get('packageWeight')?.hasError('required')">
                        Package weight is required
                      </mat-error>
                      <mat-error *ngIf="bookingForm.get('packageWeight')?.hasError('min')">
                        Weight must be at least 0.1 kg
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Package Description</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <textarea matInput formControlName="packageDescription" rows="2"></textarea>
                      <mat-error *ngIf="bookingForm.get('packageDescription')?.hasError('required')">
                        Package description is required
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Delivery Type</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <mat-select formControlName="deliveryType">
                        <mat-option value="STANDARD">Standard Delivery</mat-option>
                        <mat-option value="EXPRESS">Express Delivery</mat-option>
                        <mat-option value="SAME_DAY">Same Day Delivery</mat-option>
                      </mat-select>
                      <mat-error *ngIf="bookingForm.get('deliveryType')?.hasError('required')">
                        Delivery type is required
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Packing Type</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <mat-select formControlName="packingType">
                        <mat-option value="BASIC">Basic Packing</mat-option>
                        <mat-option value="PREMIUM">Premium Packing</mat-option>
                        <mat-option value="CUSTOM">Custom Packing</mat-option>
                      </mat-select>
                      <mat-error *ngIf="bookingForm.get('packingType')?.hasError('required')">
                        Packing type is required
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>
              </div>

              <div class="form-section">
                <h3>Pickup & Delivery Dates</h3>
                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Pickup Date</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput [matDatepicker]="pickupPicker" formControlName="pickupDate">
                      <mat-datepicker-toggle matSuffix [for]="pickupPicker"></mat-datepicker-toggle>
                      <mat-datepicker #pickupPicker></mat-datepicker>
                      <mat-error *ngIf="bookingForm.get('pickupDate')?.hasError('required')">
                        Pickup date is required
                      </mat-error>
                      <mat-error *ngIf="bookingForm.get('pickupDate')?.hasError('pastDate')">
                        Pickup date cannot be in the past
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Drop-off Date</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput [matDatepicker]="dropoffPicker" formControlName="dropoffDate">
                      <mat-datepicker-toggle matSuffix [for]="dropoffPicker"></mat-datepicker-toggle>
                      <mat-datepicker #dropoffPicker></mat-datepicker>
                      <mat-error *ngIf="bookingForm.get('dropoffDate')?.hasError('required')">
                        Drop-off date is required
                      </mat-error>
                      <mat-error *ngIf="bookingForm.get('dropoffDate')?.hasError('dropoffDate')">
                        Drop-off date must be after pickup date
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>
              </div>

              <div class="cost-breakdown">
                <h3>Cost Breakdown</h3>
                <div class="cost-item">
                  <span>Base Rate:</span>
                  <span>₹{{ weightCharge }}</span>
                </div>
                <div class="cost-item">
                  <span>Delivery Charge:</span>
                  <span>₹{{ deliveryCharge }}</span>
                </div>
                <div class="cost-item">
                  <span>Packing Charge:</span>
                  <span>₹{{ packingCharge }}</span>
                </div>
                <div class="cost-item total">
                  <span>Subtotal:</span>
                  <span>₹{{ subtotal }}</span>
                </div>
                <div class="cost-item">
                  <span>Tax (18%):</span>
                  <span>₹{{ taxAmount }}</span>
                </div>
                <div class="cost-item final-total">
                  <span>Total Amount:</span>
                  <span>₹{{ calculatedCost }}</span>
                </div>
              </div>

              <div class="booking-actions">
                <button mat-raised-button type="submit" 
                        [disabled]="bookingForm.invalid || isLoading"
                        class="btn-primary">
                  <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                  <span *ngIf="!isLoading">Create Booking</span>
                </button>
              </div>
            </form>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .booking-container {
      min-height: 100vh;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      background: #000;
      padding: 80px 20px 20px;
      position: relative;
    }

    .booking-container::before {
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

    .booking-content {
      width: 100%;
      max-width: 1000px;
      position: relative;
      z-index: 2;
    }

    .booking-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .booking-title {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .booking-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .booking-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    .booking-card ::ng-deep .mat-mdc-card-header {
      margin-bottom: 30px;
    }

    .booking-card ::ng-deep .mat-mdc-card-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .booking-card ::ng-deep .mat-mdc-card-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .booking-form {
      margin-bottom: 30px;
    }

    .form-section {
      margin-bottom: 32px;
    }

    .form-section h3 {
      font-size: 1.3rem;
      font-weight: 700;
      margin-bottom: 20px;
      color: #ff6b35;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .form-row {
      display: flex;
      gap: 24px;
      margin-bottom: 24px;
    }

    .form-field-container {
      flex: 1;
    }

    .field-label {
      display: block;
      color: #ff6b35;
      font-weight: 600;
      font-size: 0.95rem;
      margin-bottom: 8px;
      margin-left: 4px;
    }

    .full-width {
      width: 100%;
    }

    .half-width {
      width: 100%;
    }

    .full-width ::ng-deep .mat-mdc-form-field,
    .half-width ::ng-deep .mat-mdc-form-field {
      color: #fff;
    }

    /* Hide the default mat-label since we're using custom labels */
    .full-width ::ng-deep .mat-mdc-form-field-label,
    .half-width ::ng-deep .mat-mdc-form-field-label {
      display: none !important;
    }

    .full-width ::ng-deep .mat-mdc-text-field-wrapper,
    .half-width ::ng-deep .mat-mdc-text-field-wrapper {
      background: rgba(255, 255, 255, 0.15);
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .full-width ::ng-deep .mat-mdc-text-field-wrapper:hover,
    .half-width ::ng-deep .mat-mdc-text-field-wrapper:hover {
      border-color: rgba(255, 107, 53, 0.7);
      background: rgba(255, 255, 255, 0.2);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    .full-width ::ng-deep .mat-mdc-text-field-wrapper.mdc-text-field--focused,
    .half-width ::ng-deep .mat-mdc-text-field-wrapper.mdc-text-field--focused {
      border-color: #ff6b35;
      background: rgba(255, 255, 255, 0.25);
      box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.2);
    }

    .full-width ::ng-deep .mat-mdc-input-element,
    .half-width ::ng-deep .mat-mdc-input-element {
      color: #ffffff !important;
      font-weight: 600;
      font-size: 1rem;
    }

    .full-width ::ng-deep .mat-mdc-input-element:focus,
    .half-width ::ng-deep .mat-mdc-input-element:focus {
      color: #ffffff !important;
    }

    .full-width ::ng-deep .mat-mdc-input-element:not(:placeholder-shown),
    .half-width ::ng-deep .mat-mdc-input-element:not(:placeholder-shown) {
      color: #ffffff !important;
    }

    .full-width ::ng-deep .mat-mdc-input-element::placeholder,
    .half-width ::ng-deep .mat-mdc-input-element::placeholder {
      color: rgba(255, 255, 255, 0.8);
      opacity: 1;
      font-style: italic;
      font-weight: 500;
    }

    .full-width ::ng-deep .mat-mdc-form-field-subscript-wrapper,
    .half-width ::ng-deep .mat-mdc-form-field-subscript-wrapper {
      display: none;
    }

    .full-width ::ng-deep .mat-mdc-form-field-infix,
    .half-width ::ng-deep .mat-mdc-form-field-infix {
      padding: 12px 0;
    }

    .full-width ::ng-deep .mat-mdc-form-field-outline,
    .half-width ::ng-deep .mat-mdc-form-field-outline {
      color: rgba(255, 255, 255, 0.2);
    }

    .full-width ::ng-deep .mat-mdc-form-field-outline-thick,
    .half-width ::ng-deep .mat-mdc-form-field-outline-thick {
      color: #ff6b35;
    }

    .full-width ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-outline-thick,
    .half-width ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-outline-thick {
      color: #ff6b35;
    }

    .full-width ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-label,
    .half-width ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-label {
      color: #ff6b35;
    }

    .full-width ::ng-deep .mat-mdc-form-field-error,
    .half-width ::ng-deep .mat-mdc-form-field-error {
      color: #ff6b6b;
      font-size: 0.85rem;
      margin-top: 8px;
      font-weight: 500;
    }

    .cost-breakdown {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 32px;
    }

    .cost-breakdown h3 {
      font-size: 1.3rem;
      font-weight: 700;
      margin-bottom: 20px;
      color: #ff6b35;
    }

    .cost-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 4px 0;
      margin-bottom: 2px;
      color: #e0e0e0;
      font-size: 0.95rem;
    }

    .cost-item.total {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 12px;
      margin-top: 12px;
      font-weight: 600;
      color: #fff;
    }

    .cost-item.final-total {
      border-top: 2px solid rgba(255, 107, 53, 0.3);
      padding-top: 16px;
      margin-top: 16px;
      font-weight: 700;
      color: #ff6b35;
      font-size: 1.1rem;
    }

    .booking-actions {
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
      box-shadow: 0 8px 32px rgba(255, 107, 53, 0.3);
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(255, 107, 53, 0.4);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    @media (max-width: 768px) {
      .booking-container {
        padding: 60px 20px 20px;
      }

      .booking-card {
        padding: 30px 20px;
      }

      .booking-title {
        font-size: 2rem;
      }

      .form-row {
        flex-direction: column;
        gap: 16px;
      }

      .booking-actions {
        flex-direction: column;
        align-items: center;
      }
    }

    @media (max-width: 480px) {
      .booking-title {
        font-size: 1.8rem;
      }

      .booking-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class BookingComponent implements OnInit {
  bookingForm: FormGroup;
  isLoading = false;
  calculatedCost = 0;
  weightCharge = 0;
  deliveryCharge = 0;
  packingCharge = 0;
  subtotal = 0;
  taxAmount = 0;

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.bookingForm = this.fb.group({
      customerName: ['', Validators.required],
      customerEmail: ['', [Validators.required, Validators.email]],
      customerMobile: ['', Validators.required],
      receiverName: ['', Validators.required],
      receiverAddress: ['', Validators.required],
      receiverPin: ['', [Validators.required, Validators.pattern(/^[1-9][0-9]{5}$/)]],
      packageWeight: ['', [Validators.required, Validators.min(0.1)]],
      packageDescription: ['', Validators.required],
      deliveryType: ['STANDARD', Validators.required],
      packingType: ['BASIC', Validators.required],
      pickupDate: ['', [Validators.required, this.pastDateValidator()]],
      dropoffDate: ['', [Validators.required, this.dropoffDateValidator()]]
    });

    // Listen to form changes to recalculate cost
    this.bookingForm.valueChanges.subscribe(() => {
      this.calculateCost();
    });
  }

  ngOnInit() {
    // Check if officer is authenticated
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser || !this.authService.isOfficerAuthenticated()) {
      this.router.navigate(['/login']);
    }
  }

  pastDateValidator() {
    return (control: any) => {
      const date = new Date(control.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return date < today ? { pastDate: true } : null;
    };
  }

  dropoffDateValidator() {
    return (control: any) => {
      const dropoffDate = new Date(control.value);
      const pickupDate = new Date(this.bookingForm?.get('pickupDate')?.value);
      return dropoffDate <= pickupDate ? { dropoffDate: true } : null;
    };
  }

  calculateCost() {
    const weight = parseFloat(this.bookingForm.get('packageWeight')?.value) || 0;
    const deliveryType = this.bookingForm.get('deliveryType')?.value;
    const packingType = this.bookingForm.get('packingType')?.value;

    // Weight charge: ₹50 per kg
    this.weightCharge = weight * 50;

    // Delivery charge based on type
    switch (deliveryType) {
      case 'STANDARD':
        this.deliveryCharge = 100;
        break;
      case 'EXPRESS':
        this.deliveryCharge = 200;
        break;
      case 'SAME_DAY':
        this.deliveryCharge = 300;
        break;
      default:
        this.deliveryCharge = 100;
    }

    // Packing charge based on type
    switch (packingType) {
      case 'BASIC':
        this.packingCharge = 50;
        break;
      case 'PREMIUM':
        this.packingCharge = 150;
        break;
      case 'CUSTOM':
        this.packingCharge = 250;
        break;
      default:
        this.packingCharge = 50;
    }

    this.subtotal = this.weightCharge + this.deliveryCharge + this.packingCharge;
    this.taxAmount = this.subtotal * 0.18; // 18% tax
    this.calculatedCost = this.subtotal + this.taxAmount;
  }

  hasFieldError(fieldName: string): boolean {
    const field = this.bookingForm.get(fieldName);
    if (!field) return false;
    
    // Show errors when field is invalid AND (touched OR form is submitted)
    return field.invalid && (field.touched || field.dirty);
  }

  createBooking() {
    if (this.bookingForm.valid) {
      this.isLoading = true;
      const bookingData = this.bookingForm.value;

      this.bookingService.createOfficerBooking(bookingData).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.snackBar.open('Booking created successfully!', 'Close', { duration: 3000 });
            this.bookingForm.reset();
            this.calculatedCost = 0;
          } else {
            this.snackBar.open(response.message || 'Booking creation failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          let errorMessage = 'Booking creation failed. Please try again.';
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
          this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
        }
      });
    } else {
      this.markFormGroupTouched(this.bookingForm);
      // Force validation update to ensure errors are displayed
      this.triggerValidation();
    }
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
    Object.keys(this.bookingForm.controls).forEach(key => {
      const control = this.bookingForm.get(key);
      if (control) {
        control.updateValueAndValidity({ onlySelf: false, emitEvent: false });
      }
    });
  }
}