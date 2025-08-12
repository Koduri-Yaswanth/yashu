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
import { MatIconModule } from '@angular/material/icon';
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
    MatIconModule,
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
            <div class="user-info" *ngIf="currentUser">
              <div class="section-title">
                <mat-icon>person</mat-icon>
                <span>Officer Information</span>
              </div>
              <div class="info-grid">
                <div class="info-item">
                  <span class="info-label">Officer Name:</span>
                  <span class="info-value">{{ currentUser.officerName || currentUser.customerName }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Officer ID:</span>
                  <span class="info-value">{{ currentUser.uniqueId }}</span>
                </div>
              </div>
            </div>

            <form [formGroup]="bookingForm" (ngSubmit)="createBooking()" class="booking-form">

              <div class="form-section">
                <div class="section-title">
                  <mat-icon>location_on</mat-icon>
                  <span>Receiver Details</span>
                </div>
                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Receiver Name</label>
                    <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('receiverName')">
                      <input matInput formControlName="receiverName" placeholder="Enter receiver name" (blur)="onFieldBlur('receiverName')">
                    </mat-form-field>
                    <div class="error-message" *ngIf="hasFieldError('receiverName')">
                      {{ getFieldErrorMessage('receiverName') }}
                    </div>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Receiver Address</label>
                    <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('receiverAddress')">
                      <textarea matInput formControlName="receiverAddress" rows="3" placeholder="Enter receiver address" (blur)="onFieldBlur('receiverAddress')"></textarea>
                    </mat-form-field>
                    <div class="error-message" *ngIf="hasFieldError('receiverAddress')">
                      {{ getFieldErrorMessage('receiverAddress') }}
                    </div>
                  </div>
                </div>

                <div class="form-row">
                   <div class="form-field-container">
                    <label class="field-label">Receiver Mobile</label>
                    <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('receiverMobile')">
                      <input matInput formControlName="receiverMobile" type="tel" placeholder="Enter 10-digit mobile number" (blur)="onFieldBlur('receiverMobile')">
                    </mat-form-field>
                    <div class="error-message" *ngIf="hasFieldError('receiverMobile')">
                      {{ getFieldErrorMessage('receiverMobile') }}
                    </div>
                  </div>
                </div>


              </div>

              <div class="form-section">
                <div class="section-title">
                  <mat-icon>inventory</mat-icon>
                  <span>Package Details</span>
                </div>
                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Package Weight (grams)</label>
                    <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('parcelWeight')">
                      <input matInput type="number" formControlName="parcelWeight" (input)="calculateCost()" 
                             placeholder="Enter weight in grams" min="1" step="1" (blur)="onFieldBlur('parcelWeight')">
                    </mat-form-field>
                    <div class="error-message" *ngIf="hasFieldError('parcelWeight')">
                      {{ getFieldErrorMessage('parcelWeight') }}
                    </div>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Package Description</label>
                    <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('parcelDescription')">
                      <textarea matInput formControlName="parcelDescription" rows="3" placeholder="Enter package description" (blur)="onFieldBlur('parcelDescription')"></textarea>
                    </mat-form-field>
                    <div class="error-message" *ngIf="hasFieldError('parcelDescription')">
                      {{ getFieldErrorMessage('parcelDescription') }}
                    </div>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Delivery Type</label>
                    <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('deliveryType')">
                      <mat-select formControlName="deliveryType" (selectionChange)="calculateCost()" (blur)="onFieldBlur('deliveryType')">
                        <mat-option value="STANDARD">Standard Delivery</mat-option>
                        <mat-option value="EXPRESS">Express Delivery</mat-option>
                        <mat-option value="SAME_DAY">Same Day Delivery</mat-option>
                      </mat-select>
                    </mat-form-field>
                    <div class="error-message" *ngIf="hasFieldError('deliveryType')">
                      {{ getFieldErrorMessage('deliveryType') }}
                    </div>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Packing Type</label>
                    <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('packingType')">
                      <mat-select formControlName="packingType" (selectionChange)="calculateCost()" (blur)="onFieldBlur('packingType')">
                        <mat-option value="BASIC">Basic Packing</mat-option>
                        <mat-option value="REGULAR">Regular Packing</mat-option>
                        <mat-option value="PREMIUM">Premium Packing</mat-option>
                      </mat-select>
                    </mat-form-field>
                    <div class="error-message" *ngIf="hasFieldError('packingType')">
                      {{ getFieldErrorMessage('packingType') }}
                    </div>
                  </div>
                </div>
              </div>

              <div class="form-section">
                <div class="section-title">
                  <mat-icon>schedule</mat-icon>
                  <span>Pickup & Delivery Dates</span>
                </div>
                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Pickup Date</label>
                    <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('pickupDate')">
                      <input matInput [matDatepicker]="pickupPicker" formControlName="pickupDate" 
                             (dateChange)="onPickupDateChange()" placeholder="Select pickup date" (blur)="onFieldBlur('pickupDate')">
                      <mat-datepicker-toggle matSuffix [for]="pickupPicker"></mat-datepicker-toggle>
                      <mat-datepicker #pickupPicker [startAt]="minPickupDate"></mat-datepicker>
                      <div class="error-message" *ngIf="hasFieldError('pickupDate')">
                        {{ getFieldErrorMessage('pickupDate') }}
                      </div>
                    </mat-form-field>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Drop-off Date</label>
                                        <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('dropoffDate')">
                      <input matInput [matDatepicker]="dropoffPicker" formControlName="dropoffDate"
                             (dateChange)="onDropoffDateChange()" placeholder="Select drop-off date" (blur)="onFieldBlur('dropoffDate')">
                      <mat-datepicker-toggle matSuffix [for]="dropoffPicker"></mat-datepicker-toggle>
                      <mat-datepicker #dropoffPicker [startAt]="minDropoffDate"></mat-datepicker>
                      <div class="error-message" *ngIf="hasFieldError('dropoffDate')">
                        {{ getFieldErrorMessage('dropoffDate') }}
                      </div>
                    </mat-form-field>
                  </div>
                </div>
              </div>

              <div class="cost-breakdown">
                <div class="section-title">
                  <mat-icon>receipt</mat-icon>
                  <span>Cost Breakdown</span>
                </div>
                <div class="cost-item">
                  <span class="cost-label">Base Rate:</span>
                  <span class="cost-value">₹{{ baseRate }}</span>
                </div>
                <div class="cost-item">
                  <span class="cost-label">Weight Charge:</span>
                  <span class="cost-value">₹{{ weightCharge }}</span>
                </div>
                <div class="cost-item">
                  <span class="cost-label">Delivery Charge:</span>
                  <span class="cost-value">₹{{ deliveryCharge }}</span>
                </div>
                <div class="cost-item">
                  <span class="cost-label">Packing Charge:</span>
                  <span class="cost-value">₹{{ packingCharge }}</span>
                </div>
                <div class="cost-item">
                  <span class="cost-label">Admin Fee:</span>
                  <span class="cost-value">₹{{ adminFee }}</span>
                </div>
                <div class="cost-item total">
                  <span class="cost-label">Total:</span>
                  <span class="cost-value">₹{{ calculatedCost }}</span>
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
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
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

    .booking-header h2 {
      color: #ffffff;
      margin-bottom: 20px;
      font-size: 1.5rem;
      font-weight: 600;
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
      margin-bottom: 40px;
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

    .info-grid {
      display: grid;
      gap: 16px;
    }

    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 20px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      transition: all 0.3s ease;
    }

    .info-item:hover {
      background: rgba(255, 255, 255, 0.08);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .info-label {
      color: #a0a0a0;
      font-size: 0.9rem;
      font-weight: 500;
    }

    .info-value {
      color: #ffffff;
      font-weight: 600;
      font-size: 0.95rem;
    }

    .booking-form {
      margin-bottom: 30px;
    }

    .form-section {
      margin-bottom: 40px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
      margin-bottom: 20px;
    }

    .form-field-container {
      width: 100%;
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

    /* Error message styling */
    .form-field ::ng-deep .mat-mdc-form-field-error,
    .form-field ::ng-deep .mat-mdc-form-field-error-wrapper {
      color: #ff6b6b !important;
      font-size: 0.85rem !important;
      margin-top: 8px !important;
      font-weight: 500 !important;
      display: block !important;
      opacity: 1 !important;
      visibility: visible !important;
      position: static !important;
      height: auto !important;
      overflow: visible !important;
    }

    .form-field ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-subscript-wrapper {
      display: block !important;
      height: auto !important;
      overflow: visible !important;
      min-height: 20px !important;
    }

    .form-field ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-error-wrapper {
      display: block !important;
      height: auto !important;
      overflow: visible !important;
      opacity: 1 !important;
      visibility: visible !important;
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
      color: #ffffff !important;
      font-weight: 600;
      font-size: 1rem;
    }

    .form-field ::ng-deep .mat-mdc-input-element::placeholder {
      color: rgba(255, 255, 255, 0.8) !important;
      opacity: 1;
      font-style: italic;
      font-weight: 500;
    }

    .form-field ::ng-deep .mat-mdc-input-element::-webkit-input-placeholder {
      color: rgba(255, 255, 255, 0.8) !important;
      opacity: 1;
    }

    .form-field ::ng-deep .mat-mdc-input-element::-moz-placeholder {
      color: rgba(255, 255, 255, 0.8) !important;
      opacity: 1;
    }

    .form-field ::ng-deep .mat-mdc-input-element:-ms-input-placeholder {
      color: rgba(255, 255, 255, 0.8) !important;
      opacity: 1;
    }

    .form-field ::ng-deep .mat-mdc-input-element:-moz-placeholder {
      color: rgba(255, 255, 255, 0.8) !important;
      opacity: 1;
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
      color: #ff6b35;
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

    /* Additional styling for select fields */
    .form-field ::ng-deep .mat-mdc-select-value {
      color: #ffffff !important;
    }

    .form-field ::ng-deep .mat-mdc-select-arrow {
      color: #ffffff !important;
    }

    .form-field ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-select-value {
      color: #ffffff !important;
    }

    /* Date picker styling */
    .form-field ::ng-deep .mat-datepicker-toggle {
      color: #ffffff !important;
    }

    .form-field ::ng-deep .mat-datepicker-toggle:hover {
      color: #ff6b35 !important;
    }

    /* Textarea styling */
    .form-field ::ng-deep textarea.mat-mdc-input-element {
      color: #ffffff !important;
      font-weight: 600;
      font-size: 1rem;
    }

    /* Ensure all input types have white text */
    .form-field ::ng-deep input.mat-mdc-input-element,
    .form-field ::ng-deep textarea.mat-mdc-input-element,
    .form-field ::ng-deep .mat-mdc-select-value,
    .form-field ::ng-deep .mat-mdc-select-arrow {
      color: #ffffff !important;
    }

    /* Focus states with white text */
    .form-field ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-input-element,
    .form-field ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-select-value {
      color: #ffffff !important;
    }

    /* Additional Material Design form field styling */
    .form-field ::ng-deep .mat-mdc-form-field-focus-overlay {
      background-color: transparent !important;
    }

    .form-field ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-outline-thick {
      color: #ff6b35 !important;
    }

    .form-field ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-outline {
      color: rgba(255, 107, 53, 0.3) !important;
    }

    /* Ensure all text in form fields is white */
    .form-field ::ng-deep .mat-mdc-form-field * {
      color: #ffffff !important;
    }

    /* Specific override for input elements */
    .form-field ::ng-deep .mat-mdc-form-field input,
    .form-field ::ng-deep .mat-mdc-form-field textarea,
    .form-field ::ng-deep .mat-mdc-form-field .mat-mdc-select-value {
      color: #ffffff !important;
    }

    /* Override any Material Design default colors */
    .form-field ::ng-deep .mat-mdc-form-field.mat-focused input,
    .form-field ::ng-deep .mat-mdc-form-field.mat-focused textarea,
    .form-field ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-select-value {
      color: #ffffff !important;
    }

    /* Handle autofill states */
    .form-field ::ng-deep .mat-mdc-form-field input:-webkit-autofill,
    .form-field ::ng-deep .mat-mdc-form-field input:-webkit-autofill:hover,
    .form-field ::ng-deep .mat-mdc-form-field input:-webkit-autofill:focus,
    .form-field ::ng-deep .mat-mdc-form-field input:-webkit-autofill:active {
      -webkit-text-fill-color: #ffffff !important;
      -webkit-box-shadow: 0 0 0 30px rgba(255, 255, 255, 0.15) inset !important;
      transition: background-color 5000s ease-in-out 0s;
    }

    /* Ensure textarea autofill also has white text */
    .form-field ::ng-deep .mat-mdc-form-field textarea:-webkit-autofill,
    .form-field ::ng-deep .mat-mdc-form-field textarea:-webkit-autofill:hover,
    .form-field ::ng-deep .mat-mdc-form-field textarea:-webkit-autofill:focus,
    .form-field ::ng-deep .mat-mdc-form-field textarea:-webkit-autofill:active {
      -webkit-text-fill-color: #ffffff !important;
      -webkit-box-shadow: 0 0 0 30px rgba(255, 255, 255, 0.15) inset !important;
      transition: background-color 5000s ease-in-out 0s;
    }

    /* Override any browser default input styling */
    .form-field ::ng-deep .mat-mdc-form-field input,
    .form-field ::ng-deep .mat-mdc-form-field textarea {
      color: #ffffff !important;
      caret-color: #ff6b35 !important;
    }

    .cost-breakdown {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 30px;
    }

    .cost-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .cost-item:last-child {
      border-bottom: none;
    }

    .cost-item.total {
      border-top: 2px solid rgba(255, 107, 53, 0.3);
      padding-top: 16px;
      margin-top: 16px;
      font-weight: 700;
      font-size: 1.1rem;
    }

    .cost-label {
      color: #e0e0e0;
      font-size: 0.9rem;
    }

    .cost-value {
      color: #ffffff;
      font-weight: 600;
    }

    .cost-item.total .cost-label,
    .cost-item.total .cost-value {
      color: #ff6b35;
    }

    .booking-actions {
      display: flex;
      justify-content: center;
      margin-top: 32px;
    }

    .booking-actions h3 {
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
        grid-template-columns: 1fr;
      }

      .info-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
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
export class OfficerBookingComponent implements OnInit {
  bookingForm: FormGroup;
  isLoading = false;
  currentUser: any = null;
  calculatedCost = 0;
  baseRate = 50;
  weightCharge = 0;
  deliveryCharge = 0;
  packingCharge = 0;
  adminFee = 50;
  subtotal = 0;
  taxAmount = 0;
  parcelWeightInGram = 0;
  minPickupDate: Date = new Date();
  minDropoffDate: Date = new Date();

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.bookingForm = this.fb.group({
      receiverName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      receiverAddress: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
      receiverMobile: ['', [
        Validators.required, 
        Validators.pattern(/^[0-9]{10}$/),
        Validators.minLength(10),
        Validators.maxLength(10)
      ]],
      parcelWeight: ['', [
        Validators.required, 
        Validators.min(1), 
        Validators.max(1000000),
        Validators.pattern(/^\d+$/)
      ]],
      parcelDescription: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      deliveryType: ['STANDARD', Validators.required],
      packingType: ['BASIC', Validators.required],
      pickupDate: ['', [Validators.required, this.pastDateValidator()]],
      dropoffDate: ['', [Validators.required, this.pastDateValidator()]]
    }, { validators: this.dateRangeValidator });

    this.addRealTimeValidation();
    this.setMinimumDates();
    this.setDefaultTimes();
  }

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUserByRole('OFFICER');
    
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    
    this.calculateCost();
  }

  private addRealTimeValidation(): void {
    this.bookingForm.valueChanges.subscribe(() => {
      this.clearErrors();
    });
  }

  private setMinimumDates(): void {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    this.minPickupDate = today;
    this.minDropoffDate = tomorrow;
  }

  private clearErrors(): void {
    Object.keys(this.bookingForm.controls).forEach(key => {
      const control = this.bookingForm.get(key);
      if (control) {
        control.setErrors(null);
      }
    });
  }

  private validateDates(): boolean {
    const pickupDate = this.bookingForm.get('pickupDate')?.value;
    const dropoffDate = this.bookingForm.get('dropoffDate')?.value;
    
    if (pickupDate && dropoffDate) {
      const pickup = new Date(pickupDate);
      const dropoff = new Date(dropoffDate);
      
      if (dropoff <= pickup) {
        this.bookingForm.get('dropoffDate')?.setErrors({ invalidDate: true });
        return false;
      }
    }
    
    return true;
  }

  private setDefaultTimes(): void {
    const pickupDate = this.bookingForm.get('pickupDate')?.value;
    const dropoffDate = this.bookingForm.get('dropoffDate')?.value;
    
    if (pickupDate) {
      const timeString = '09:00';
      this.bookingForm.patchValue({ pickupTime: timeString });
    }
    
    if (dropoffDate) {
      const timeString = '18:00';
      this.bookingForm.patchValue({ dropoffTime: timeString });
    }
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
    const dropoffDate = form.get('dropoffDate');
    
    if (pickupDate && dropoffDate && pickupDate.value && dropoffDate.value) {
      const pickup = new Date(pickupDate.value);
      const dropoff = new Date(dropoffDate.value);
      
      // Check if dates are valid
      if (isNaN(pickup.getTime()) || isNaN(dropoff.getTime())) {
        return { invalidDate: true };
      }
      
      if (dropoff <= pickup) {
        dropoffDate.setErrors({ invalidDateRange: true });
        return { invalidDateRange: true };
      }
    }
    
    return null;
  }

  onPickupDateChange() {
    this.calculateCost();
    this.updateMinDropoffDate();
  }

  onDropoffDateChange() {
    this.calculateCost();
  }

  updateMinDropoffDate() {
    const pickupDate = this.bookingForm.get('pickupDate')?.value;
    if (pickupDate) {
      const pickup = new Date(pickupDate);
      // Set minimum dropoff date to next day after pickup
      this.minDropoffDate = new Date(pickup);
      this.minDropoffDate.setDate(pickup.getDate() + 1);
    }
  }

  updatePickupDateTime() {
    const pickupDate = this.bookingForm.get('pickupDate')?.value;
    if (pickupDate) {
      const date = new Date(pickupDate);
      const timeString = '09:00'; // Default pickup time
      this.combineDateTime(date, timeString);
    }
  }

  updateDropoffDateTime() {
    const dropoffDate = this.bookingForm.get('dropoffDate')?.value;
    if (dropoffDate) {
      const date = new Date(dropoffDate);
      const timeString = '18:00'; // Default dropoff time
      this.combineDateTime(date, timeString);
    }
  }

  calculateCost() {
    const weight = this.bookingForm.get('parcelWeight')?.value || 0;
    const deliveryType = this.bookingForm.get('deliveryType')?.value || 'STANDARD';
    const packingType = this.bookingForm.get('packingType')?.value || 'BASIC';
    
    // Weight charge calculation - weight is now in grams, apply 0.02 multiplier
    this.parcelWeightInGram = weight || 0; // Weight is already in grams
    this.weightCharge = this.parcelWeightInGram * 0.02; // 2% of weight in grams
    
    // Delivery charge calculation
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
    
    // Packing charge calculation
    switch (packingType) {
      case 'BASIC':
        this.packingCharge = 50;
        break;
      case 'PREMIUM':
        this.packingCharge = 150;
        break;
      default:
        this.packingCharge = 50;
    }
    
    this.subtotal = this.baseRate + this.weightCharge + this.deliveryCharge + this.packingCharge + this.adminFee;
    this.taxAmount = this.subtotal * 0.18; // 18% GST
    this.calculatedCost = Math.round(this.subtotal + this.taxAmount); // Round to nearest whole number
  }

  getDeliveryTypeName(): string {
    const deliveryType = this.bookingForm.get('deliveryType')?.value;
    switch (deliveryType) {
      case 'STANDARD': return 'Standard Delivery';
      case 'EXPRESS': return 'Express Delivery';
      case 'SAME_DAY': return 'Same Day Delivery';
      default: return 'Standard Delivery';
    }
  }

  getPackingTypeName(): string {
    const packingType = this.bookingForm.get('packingType')?.value;
    switch (packingType) {
      case 'BASIC': return 'Basic Packing';
      case 'PREMIUM': return 'Premium Packing';
      default: return 'Basic Packing';
    }
  }

  combineDateTime(date: Date, time: string): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}T${time}:00.000`;
  }

  createBooking() {
    if (this.bookingForm.valid) {
      this.isLoading = true;
      
             // Convert form data to backend expected format
       const bookingData = {
         receiverName: this.bookingForm.get('receiverName')?.value,
         receiverAddress: this.bookingForm.get('receiverAddress')?.value,
         receiverMobile: this.bookingForm.get('receiverMobile')?.value,
         parcelWeightInGram: parseInt(this.bookingForm.get('parcelWeight')?.value), // Convert to integer
         parcelContentsDescription: this.bookingForm.get('parcelDescription')?.value,
         parcelDeliveryType: this.bookingForm.get('deliveryType')?.value,
         parcelPackingPreference: this.bookingForm.get('packingType')?.value,
         parcelPickupTime: this.bookingForm.get('pickupDate')?.value ? this.combineDateTime(this.bookingForm.get('pickupDate')?.value, '09:00') : null,
         parcelDropoffTime: this.bookingForm.get('dropoffDate')?.value ? this.combineDateTime(this.bookingForm.get('dropoffDate')?.value, '18:00') : null
       };

       console.log('Form values:', this.bookingForm.value);
       console.log('Sending booking data:', bookingData);

      this.bookingService.createOfficerBooking(bookingData).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            console.log('=== Officer Booking Success ===');
            console.log('Full response:', response);
            console.log('Response.booking:', response.booking);
            console.log('Response.booking.id:', response.booking?.id);
            console.log('Response.booking.bookingId:', response.booking?.bookingId);
            console.log('Calculated cost:', this.calculatedCost);
            
            this.snackBar.open('Booking created successfully!', 'Close', { duration: 3000 });
            // Redirect to payment page with booking details
            this.router.navigate(['/officer/payment'], {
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
          
          let errorMessage = 'Failed to create booking. Please try again.';
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          } else if (error.status === 401) {
            errorMessage = 'Authentication failed. Please login again.';
          } else if (error.status === 400) {
            if (error.error && error.error.errors) {
              const validationErrors = error.error.errors.map((err: any) => err.defaultMessage || err.message).join(', ');
              errorMessage = `Validation errors: ${validationErrors}`;
            } else {
              errorMessage = 'Invalid booking data. Please check all fields.';
            }
          } else if (error.status === 500) {
            errorMessage = 'Server error. Please try again later.';
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
        }
      });
    } else {
      this.markFormGroupTouched(this.bookingForm);
      // Remove general warning - let individual field errors show instead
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

  hasFieldError(fieldName: string): boolean {
    const field = this.bookingForm.get(fieldName);
    if (!field) return false;
    
    return field.invalid && (field.touched || field.dirty);
  }

  getFieldErrorMessage(fieldName: string): string {
    const field = this.bookingForm.get(fieldName);
    if (!field || !field.errors) return '';
    
    if (field.errors['required']) {
      return `${this.getFieldDisplayName(fieldName)} is required`;
    }
    if (field.errors['minlength']) {
      const minLength = field.errors['minlength'].requiredLength;
      return `${this.getFieldDisplayName(fieldName)} must be at least ${minLength} characters`;
    }
    if (field.errors['maxlength']) {
      const maxLength = field.errors['maxlength'].requiredLength;
      return `${this.getFieldDisplayName(fieldName)} must not exceed ${maxLength} characters`;
    }
    if (field.errors['pattern']) {
      if (fieldName === 'receiverMobile') {
        return 'Please enter a valid 10-digit mobile number';
      }
    }
    if (field.errors['pastDate']) {
      return 'Date cannot be in the past';
    }
    if (field.errors['dropoffDate']) {
      return 'Dropoff date must be after pickup date';
    }
    
    return `${this.getFieldDisplayName(fieldName)} is invalid`;
  }

  private getFieldDisplayName(fieldName: string): string {
    const displayNames: { [key: string]: string } = {
      receiverName: 'Receiver name',
      receiverAddress: 'Receiver address',
      receiverMobile: 'Receiver mobile',
      parcelWeight: 'Parcel weight',
      parcelDescription: 'Parcel description',
      deliveryType: 'Delivery type',
      packingType: 'Packing type',
      pickupDate: 'Pickup date',
      dropoffDate: 'Dropoff date'
    };
    return displayNames[fieldName] || fieldName;
  }

  onFieldBlur(fieldName: string) {
    const field = this.bookingForm.get(fieldName);
    if (field) {
      field.markAsTouched();
      field.updateValueAndValidity({ onlySelf: false, emitEvent: false });
    }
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