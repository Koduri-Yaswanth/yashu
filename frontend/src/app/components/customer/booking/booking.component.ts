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
  selector: 'app-booking',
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
    <app-navbar type="customer" theme="customer"></app-navbar>

    <div class="booking-container">
      <div class="booking-content">
        <div class="booking-header">
          <h1 class="booking-title">Create New Booking</h1>
          <p class="booking-subtitle">Fill in the details to create your courier booking</p>
        </div>

        <mat-card class="booking-card">
          <mat-card-header>
            <mat-card-title>Create New Booking</mat-card-title>
            <mat-card-subtitle>Fill in the details to create your courier booking</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
            <div class="user-info" *ngIf="currentUser">
              <h3>Customer Information</h3>
              <div class="info-grid">
                <div class="info-item">
                  <strong>Name:</strong> {{ currentUser.customerName }}
                </div>
                <div class="info-item">
                  <strong>Email:</strong> {{ currentUser.email }}
                </div>
              </div>
            </div>

            <form [formGroup]="bookingForm" (ngSubmit)="createBooking()" class="booking-form">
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
                      <mat-error *ngIf="bookingForm.get('receiverPin')?.hasError('minlength')">
                        PIN code must be 6 digits
                      </mat-error>
                      <mat-error *ngIf="bookingForm.get('receiverPin')?.hasError('maxlength')">
                        PIN code must be 6 digits
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Mobile Number</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput formControlName="receiverMobile">
                      <mat-error *ngIf="bookingForm.get('receiverMobile')?.hasError('required')">
                        Mobile number is required
                      </mat-error>
                      <mat-error *ngIf="bookingForm.get('receiverMobile')?.hasError('pattern')">
                        Mobile number must be 10 digits starting with 6-9
                      </mat-error>
                      <mat-error *ngIf="bookingForm.get('receiverMobile')?.hasError('minlength')">
                        Mobile number must be 10 digits
                      </mat-error>
                      <mat-error *ngIf="bookingForm.get('receiverMobile')?.hasError('maxlength')">
                        Mobile number must be 10 digits
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>
              </div>

              <div class="form-section">
                <h3>Parcel Details</h3>
                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Weight (in grams)</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput type="number" formControlName="parcelWeightInGram" 
                             (input)="calculateCost()">
                      <mat-error *ngIf="bookingForm.get('parcelWeightInGram')?.hasError('required')">
                        Weight is required
                      </mat-error>
                      <mat-error *ngIf="bookingForm.get('parcelWeightInGram')?.hasError('min')">
                        Weight must be at least 1 gram
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Contents Description</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput formControlName="parcelContentsDescription">
                      <mat-error *ngIf="bookingForm.get('parcelContentsDescription')?.hasError('required')">
                        Contents description is required
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Delivery Type</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <mat-select formControlName="parcelDeliveryType" (selectionChange)="calculateCost()">
                        <mat-option value="STANDARD">Standard (3-5 days)</mat-option>
                        <mat-option value="EXPRESS">Express (1-2 days)</mat-option>
                        <mat-option value="SAME_DAY">Same Day</mat-option>
                      </mat-select>
                      <mat-error *ngIf="bookingForm.get('parcelDeliveryType')?.hasError('required')">
                        Delivery type is required
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Packing Preference</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <mat-select formControlName="parcelPackingPreference" (selectionChange)="calculateCost()">
                        <mat-option value="BASIC">Basic Packing</mat-option>
                        <mat-option value="PREMIUM">Premium Packing</mat-option>
                      </mat-select>
                      <mat-error *ngIf="bookingForm.get('parcelPackingPreference')?.hasError('required')">
                        Packing preference is required
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>
              </div>

              <div class="form-section">
                <h3>Pickup & Delivery Schedule</h3>
                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Pickup Date</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput [matDatepicker]="pickupDatePicker" 
                             formControlName="pickupDate" (dateChange)="onPickupDateChange()">
                      <mat-datepicker-toggle matSuffix [for]="pickupDatePicker"></mat-datepicker-toggle>
                      <mat-datepicker #pickupDatePicker></mat-datepicker>
                      <mat-error *ngIf="bookingForm.get('pickupDate')?.hasError('required')">
                        Pickup date is required
                      </mat-error>
                      <mat-error *ngIf="bookingForm.get('pickupDate')?.hasError('invalidDate')">
                        Pickup date cannot be in the past
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Pickup Time</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput type="time" formControlName="pickupTime" 
                             (input)="updatePickupDateTime()">
                      <mat-error *ngIf="bookingForm.get('pickupTime')?.hasError('required')">
                        Pickup time is required
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Drop-off Date</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput [matDatepicker]="dropoffDatePicker" 
                             formControlName="dropoffDate" (dateChange)="onDropoffDateChange()">
                      <mat-datepicker-toggle matSuffix [for]="dropoffDatePicker"></mat-datepicker-toggle>
                      <mat-datepicker #dropoffDatePicker></mat-datepicker>
                      <mat-error *ngIf="bookingForm.get('dropoffDate')?.hasError('required')">
                        Drop-off date is required
                      </mat-error>
                      <mat-error *ngIf="bookingForm.get('dropoffDate')?.hasError('invalidDate')">
                        Drop-off date must be after pickup date
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Drop-off Time</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput type="time" formControlName="dropoffTime" 
                             (input)="updateDropoffDateTime()">
                      <mat-error *ngIf="bookingForm.get('dropoffTime')?.hasError('required')">
                        Drop-off time is required
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>
                             </div>
 
               <!-- Cost Calculation Section -->
               <div class="cost-breakdown" *ngIf="calculatedCost > 0">
                 <div class="cost-item">
                   <span class="cost-label">Base Rate:</span>
                   <span class="cost-value">₹50.00</span>
                 </div>
                 <div class="cost-item">
                   <span class="cost-label">Weight Charge ({{ bookingForm.get('parcelWeightInGram')?.value || 0 }}g):</span>
                   <span class="cost-value">₹{{ weightCharge | number:'1.2-2' }}</span>
                 </div>
                 <div class="cost-item">
                   <span class="cost-label">Delivery Charge ({{ getDeliveryTypeName() }}):</span>
                   <span class="cost-value">₹{{ deliveryCharge | number:'1.2-2' }}</span>
                 </div>
                 <div class="cost-item">
                   <span class="cost-label">Packing Charge ({{ getPackingTypeName() }}):</span>
                   <span class="cost-value">₹{{ packingCharge | number:'1.2-2' }}</span>
                 </div>
                 <div class="cost-item total">
                   <span class="cost-label">Subtotal:</span>
                   <span class="cost-value">₹{{ subtotal | number:'1.2-2' }}</span>
                 </div>
                 <div class="cost-item">
                   <span class="cost-label">Tax (5%):</span>
                   <span class="cost-value">₹{{ taxAmount | number:'1.2-2' }}</span>
                 </div>
                 <div class="cost-item final-total">
                   <span class="cost-label">Total Cost:</span>
                   <span class="cost-value">₹{{ calculatedCost | number:'1.2-2' }}</span>
                 </div>
               </div>

              <div class="form-actions">
                <button mat-raised-button color="primary" 
                        type="submit" 
                        [disabled]="bookingForm.invalid || isLoading">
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
      background: radial-gradient(circle at 30% 20%, rgba(0, 188, 212, 0.05) 0%, transparent 50%),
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

    .user-info {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 30px;
    }

    .user-info h3 {
      color: #00bcd4;
      margin-bottom: 16px;
      font-size: 1.3rem;
      font-weight: 700;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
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

    .booking-form {
      margin-bottom: 30px;
    }

    .form-section {
      margin-bottom: 32px;
    }

    .form-section h3 {
      color: #00bcd4;
      margin-bottom: 20px;
      font-size: 1.3rem;
      font-weight: 700;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }

    .form-row {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }

    .full-width {
      flex: 1;
    }

    .half-width {
      flex: 0 0 calc(50% - 10px);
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

    .full-width, .half-width {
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
      background: rgba(255, 255, 255, 0.08);
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .full-width ::ng-deep .mat-mdc-text-field-wrapper:hover,
    .half-width ::ng-deep .mat-mdc-text-field-wrapper:hover {
      border-color: rgba(0, 188, 212, 0.5);
      background: rgba(255, 255, 255, 0.12);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    .full-width ::ng-deep .mat-mdc-text-field-wrapper.mdc-text-field--focused,
    .half-width ::ng-deep .mat-mdc-text-field-wrapper.mdc-text-field--focused {
      border-color: #00bcd4;
      background: rgba(255, 255, 255, 0.15);
      box-shadow: 0 0 0 3px rgba(0, 188, 212, 0.2);
    }

    .full-width ::ng-deep .mat-mdc-input-element,
    .half-width ::ng-deep .mat-mdc-input-element {
      color: #ffffff;
      font-weight: 600;
      font-size: 1rem;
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

    /* Enhanced select field styling */
    .full-width ::ng-deep .mat-mdc-select,
    .half-width ::ng-deep .mat-mdc-select {
      color: #ffffff;
      font-weight: 600;
      font-size: 1rem;
    }

    .full-width ::ng-deep .mat-mdc-select-value,
    .half-width ::ng-deep .mat-mdc-select-value {
      color: #ffffff;
      font-weight: 600;
      font-size: 1rem;
    }

    .full-width ::ng-deep .mat-mdc-select-arrow,
    .half-width ::ng-deep .mat-mdc-select-arrow {
      color: #00bcd4;
    }

    .full-width ::ng-deep .mat-mdc-select-trigger,
    .half-width ::ng-deep .mat-mdc-select-trigger {
      background: rgba(255, 255, 255, 0.08);
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      padding: 8px 12px;
    }

    .full-width ::ng-deep .mat-mdc-select-trigger:hover,
    .half-width ::ng-deep .mat-mdc-select-trigger:hover {
      border-color: rgba(0, 188, 212, 0.5);
      background: rgba(255, 255, 255, 0.12);
    }

    .full-width ::ng-deep .mat-mdc-select-trigger.mat-mdc-select-focused,
    .half-width ::ng-deep .mat-mdc-select-trigger.mat-mdc-select-focused {
      border-color: #00bcd4;
      background: rgba(255, 255, 255, 0.15);
      box-shadow: 0 0 0 3px rgba(0, 188, 212, 0.2);
    }

    /* Additional form field enhancements */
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
      color: #00bcd4;
    }

    /* Enhanced focus states */
    .full-width ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-outline-thick,
    .half-width ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-outline-thick {
      color: #00bcd4;
    }

    .full-width ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-label,
    .half-width ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-label {
      color: #00bcd4;
    }

    .full-width ::ng-deep .mat-mdc-form-field-error,
    .half-width ::ng-deep .mat-mdc-form-field-error {
      color: #ff6b6b;
      font-size: 0.85rem;
      margin-top: 8px;
      font-weight: 500;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    }

    .radio-group {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }

    .radio-group ::ng-deep .mat-mdc-radio-button {
      color: #fff;
    }

    .radio-group ::ng-deep .mat-mdc-radio-button .mdc-form-field > label {
      color: #fff;
    }

    .radio-group ::ng-deep .mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background .mdc-radio__outer-circle {
      border-color: #00bcd4;
    }

    .radio-group ::ng-deep .mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background .mdc-radio__inner-circle {
      border-color: #00bcd4;
    }

    .radio-group ::ng-deep .mat-mdc-radio-button .mdc-radio__ripple {
      background: rgba(0, 188, 212, 0.1);
    }

    .summary-section {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin-top: 32px;
    }

    .summary-title {
      font-size: 1.2rem;
      font-weight: 600;
      margin-bottom: 20px;
      color: #fff;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .summary-title mat-icon {
      color: #00bcd4;
    }

    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }

    .summary-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .summary-label {
      color: #e0e0e0;
      font-size: 0.9rem;
    }

    .summary-value {
      color: #ffffff;
      font-weight: 600;
    }

    .cost-display {
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      border-radius: 12px;
      padding: 20px;
      text-align: center;
      margin-top: 20px;
    }

    .cost-label {
      color: rgba(255, 255, 255, 0.8);
      font-size: 0.9rem;
      margin-bottom: 8px;
    }

    .cost-amount {
      color: #ffffff;
      font-size: 2rem;
      font-weight: 700;
    }

    .booking-actions {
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
      box-shadow: 0 8px 32px rgba(0, 188, 212, 0.3);
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(0, 188, 212, 0.4);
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
    }

         .btn-secondary:hover {
       background: rgba(255, 255, 255, 0.15);
       border-color: rgba(255, 255, 255, 0.3);
       transform: translateY(-1px);
     }

                                                           .cost-breakdown {
         display: flex;
         flex-direction: column;
         gap: 4px;
         width: 100%;
         background: rgba(255, 255, 255, 0.05);
         border: 1px solid rgba(255, 255, 255, 0.1);
         border-radius: 12px;
         padding: 20px;
         margin: 20px 0;
         backdrop-filter: blur(10px);
         box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
       }

                       .cost-item {
         display: flex;
         justify-content: space-between;
         align-items: center;
         padding: 4px 0;
         margin-bottom: 2px;
       }

       .cost-item:last-child {
         margin-bottom: 0;
       }

       .cost-item.total {
         font-weight: 600;
         margin-top: 8px;
         padding-top: 8px;
       }

       .cost-item.final-total {
         font-weight: 700;
         font-size: 1.1rem;
         margin-top: 8px;
         padding-top: 8px;
       }

     .cost-label {
       color: #e0e0e0;
       font-size: 1rem;
       font-weight: 500;
     }

     .cost-value {
       color: #ffffff;
       font-weight: 600;
       font-size: 1.1rem;
     }

     .cost-item.total .cost-label,
     .cost-item.total .cost-value {
       color: #00bcd4;
       font-weight: 600;
     }

     .cost-item.final-total .cost-label,
     .cost-item.final-total .cost-value {
       color: #ffffff;
       font-weight: 700;
       font-size: 1.2rem;
     }

     .form-actions {
       display: flex;
       justify-content: center;
       margin-top: 24px;
     }

     .form-actions ::ng-deep .mat-mdc-raised-button {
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

     .form-actions ::ng-deep .mat-mdc-raised-button:hover:not(:disabled) {
       transform: translateY(-2px);
       box-shadow: 0 12px 40px rgba(0, 188, 212, 0.4);
     }

     .form-actions ::ng-deep .mat-mdc-raised-button:disabled {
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
        gap: 0;
      }

      .half-width {
        flex: none;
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
  currentUser: any = null;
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
      receiverName: ['', [Validators.required, Validators.minLength(2)]],
      receiverAddress: ['', [Validators.required, Validators.minLength(10)]],
      receiverPin: ['', [
        Validators.required, 
        Validators.pattern(/^[1-9]\d{5}$/),
        Validators.minLength(6),
        Validators.maxLength(6)
      ]],
      receiverMobile: ['', [
        Validators.required, 
        Validators.pattern(/^[6-9]\d{9}$/),
        Validators.minLength(10),
        Validators.maxLength(10)
      ]],
      parcelWeightInGram: ['', [
        Validators.required, 
        Validators.min(1), 
        Validators.max(50000)
      ]],
      parcelContentsDescription: ['', [
        Validators.required, 
        Validators.minLength(10), 
        Validators.maxLength(500)
      ]],
      parcelDeliveryType: ['STANDARD', Validators.required],
      parcelPackingPreference: ['BASIC', Validators.required],
      pickupDate: ['', [Validators.required, this.pastDateValidator()]],
      pickupTime: ['', Validators.required],
      dropoffDate: ['', [Validators.required, this.pastDateValidator()]],
      dropoffTime: ['', Validators.required],
      parcelPickupTime: [''],
      parcelDropoffTime: ['']
    });
  }

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUserByRole('CUSTOMER');
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    
    this.calculateCost();
  }

  // Custom validator for past dates
  pastDateValidator() {
    return (control: any) => {
      if (!control.value) return null;
      
      const selectedDate = new Date(control.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        return { invalidDate: true };
      }
      return null;
    };
  }

  // Custom validator for dropoff date after pickup date
  dropoffDateValidator() {
    return (control: any) => {
      if (!control.value) return null;
      
      const pickupDate = this.bookingForm?.get('pickupDate')?.value;
      if (!pickupDate) return null;
      
      const dropoffDate = new Date(control.value);
      const pickup = new Date(pickupDate);
      
      if (dropoffDate <= pickup) {
        return { invalidDate: true };
      }
      return null;
    };
  }

  onPickupDateChange() {
    // Update dropoff date validation when pickup date changes
    const dropoffDateControl = this.bookingForm.get('dropoffDate');
    if (dropoffDateControl) {
      dropoffDateControl.setValidators([Validators.required, this.pastDateValidator(), this.dropoffDateValidator()]);
      dropoffDateControl.updateValueAndValidity();
    }
    this.updatePickupDateTime();
  }

  onDropoffDateChange() {
    this.updateDropoffDateTime();
  }

  updatePickupDateTime() {
    const pickupDate = this.bookingForm.get('pickupDate')?.value;
    const pickupTime = this.bookingForm.get('pickupTime')?.value;
    
    if (pickupDate && pickupTime) {
      const dateTime = new Date(pickupDate);
      const [hours, minutes] = pickupTime.split(':');
      dateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      
      this.bookingForm.patchValue({
        parcelPickupTime: dateTime.toISOString()
      });
    }
  }

  updateDropoffDateTime() {
    const dropoffDate = this.bookingForm.get('dropoffDate')?.value;
    const dropoffTime = this.bookingForm.get('dropoffTime')?.value;
    
    if (dropoffDate && dropoffTime) {
      const dateTime = new Date(dropoffDate);
      const [hours, minutes] = dropoffTime.split(':');
      dateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      
      this.bookingForm.patchValue({
        parcelDropoffTime: dateTime.toISOString()
      });
    }
  }

  calculateCost() {
    const weight = this.bookingForm.get('parcelWeightInGram')?.value || 0;
    const deliveryType = this.bookingForm.get('parcelDeliveryType')?.value || 'STANDARD';
    const packingType = this.bookingForm.get('parcelPackingPreference')?.value || 'BASIC';

    // Base rate
    const baseRate = 50.0;

    // Weight charge (₹0.02 per gram)
    this.weightCharge = weight * 0.02;

    // Delivery charge
    switch (deliveryType) {
      case 'STANDARD':
        this.deliveryCharge = 30.0;
        break;
      case 'EXPRESS':
        this.deliveryCharge = 80.0;
        break;
      case 'SAME_DAY':
        this.deliveryCharge = 150.0;
        break;
      default:
        this.deliveryCharge = 30.0;
    }

    // Packing charge
    switch (packingType) {
      case 'BASIC':
        this.packingCharge = 10.0;
        break;
      case 'PREMIUM':
        this.packingCharge = 30.0;
        break;
      default:
        this.packingCharge = 10.0;
    }

    // Calculate subtotal
    this.subtotal = baseRate + this.weightCharge + this.deliveryCharge + this.packingCharge;

    // Calculate tax (5%)
    this.taxAmount = this.subtotal * 0.05;

    // Calculate total
    this.calculatedCost = this.subtotal + this.taxAmount;
  }

  getDeliveryTypeName(): string {
    const deliveryType = this.bookingForm.get('parcelDeliveryType')?.value;
    switch (deliveryType) {
      case 'STANDARD':
        return 'Standard';
      case 'EXPRESS':
        return 'Express';
      case 'SAME_DAY':
        return 'Same Day';
      default:
        return 'Standard';
    }
  }

  getPackingTypeName(): string {
    const packingType = this.bookingForm.get('parcelPackingPreference')?.value;
    switch (packingType) {
      case 'BASIC':
        return 'Basic';
      case 'PREMIUM':
        return 'Premium';
      default:
        return 'Basic';
    }
  }

  createBooking() {
    if (this.bookingForm.valid) {
      // Update datetime fields before submission
      this.updatePickupDateTime();
      this.updateDropoffDateTime();
      
      // Calculate cost before submission
      this.calculateCost();
      
      this.isLoading = true;
      const bookingRequest = this.bookingForm.value;

      this.bookingService.createBooking(bookingRequest).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.snackBar.open(response.message || 'Booking created successfully!', 'Close', { duration: 3000 });
            this.router.navigate(['/customer/payment'], {
              queryParams: { 
                bookingId: response.booking?.bookingId,
                amount: this.calculatedCost
              }
            });
          } else {
            this.snackBar.open(response.message || 'Booking creation failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.snackBar.open('Booking creation failed. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }
} 