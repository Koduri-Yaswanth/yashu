/**
 * Customer Booking Component
 * 
 * This component handles the creation of new courier bookings by customers.
 * It provides a comprehensive form for customers to input receiver details,
 * package information, delivery preferences, and pickup/dropoff scheduling.
 * 
 * Features:
 * - Receiver information input (name, address, PIN, mobile)
 * - Package details (weight, contents, description)
 * - Delivery type selection (Standard, Express, Same Day)
 * - Packing preference selection (Basic, Standard, Premium)
 * - Pickup and dropoff date/time scheduling
 * - Real-time cost calculation based on selections
 * - Form validation with custom error messages
 * - Integration with booking service for backend communication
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
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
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
    MatIconModule,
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
                  <strong>Name:</strong> <span>{{ currentUser.customerName }}</span>
                </div>
                <div class="info-item">
                  <strong>Email:</strong> <span>{{ currentUser.email }}</span>
                </div>
              </div>
            </div>

            <form [formGroup]="bookingForm" (ngSubmit)="createBooking()" class="booking-form">
              <div class="form-section">
                <h3>Receiver Details</h3>
                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Receiver Name</label>
                    <mat-form-field appearance="outline" class="full-width" [class.mat-form-field-invalid]="hasFieldError('receiverName')">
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
                    <mat-form-field appearance="outline" class="full-width" [class.mat-form-field-invalid]="hasFieldError('receiverAddress')">
                      <textarea matInput formControlName="receiverAddress" rows="3" placeholder="Enter receiver address" (blur)="onFieldBlur('receiverAddress')"></textarea>
                      <mat-hint align="end">{{ bookingForm.get('receiverAddress')?.value?.length || 0 }}/10 characters</mat-hint>
                    </mat-form-field>
                    <div class="error-message" *ngIf="hasFieldError('receiverAddress')">
                      {{ getFieldErrorMessage('receiverAddress') }}
                    </div>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">PIN Code</label>
                    <mat-form-field appearance="outline" class="half-width" [class.mat-form-field-invalid]="hasFieldError('receiverPin')">
                      <input matInput formControlName="receiverPin" placeholder="Enter 6-digit PIN" (blur)="onFieldBlur('receiverPin')">
                      <mat-error *ngIf="hasFieldError('receiverPin')">
                        {{ getFieldErrorMessage('receiverPin') }}
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Mobile Number</label>
                    <mat-form-field appearance="outline" class="half-width" [class.mat-form-field-invalid]="hasFieldError('receiverMobile')">
                      <input matInput formControlName="receiverMobile" placeholder="Enter mobile number" (blur)="onFieldBlur('receiverMobile')">
                      <mat-error *ngIf="hasFieldError('receiverMobile')">
                        {{ getFieldErrorMessage('receiverMobile') }}
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>
              </div>

              <div class="form-section">
                <h3>Parcel Details</h3>
                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Parcel Weight (in grams)</label>
                    <mat-form-field appearance="outline" class="half-width" [class.mat-form-field-invalid]="hasFieldError('parcelWeightInGram')">
                      <input matInput type="number" formControlName="parcelWeightInGram" 
                             (input)="calculateCost()" placeholder="Enter weight in grams" (blur)="onFieldBlur('parcelWeightInGram')">
                      <mat-error *ngIf="hasFieldError('parcelWeightInGram')">
                        {{ getFieldErrorMessage('parcelWeightInGram') }}
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Parcel Contents Description</label>
                    <mat-form-field appearance="outline" class="half-width" [class.mat-form-field-invalid]="hasFieldError('parcelContentsDescription')">
                      <textarea matInput formControlName="parcelContentsDescription" rows="3" placeholder="Describe parcel contents" (blur)="onFieldBlur('parcelContentsDescription')"></textarea>
                      <mat-error *ngIf="hasFieldError('parcelContentsDescription')">
                        {{ getFieldErrorMessage('parcelContentsDescription') }}
                      </mat-error>
                      <mat-hint align="end">{{ bookingForm.get('parcelContentsDescription')?.value?.length || 0 }}/500 characters</mat-hint>
                    </mat-form-field>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Delivery Type</label>
                    <mat-form-field appearance="outline" class="half-width" [class.mat-form-field-invalid]="hasFieldError('parcelDeliveryType')">
                      <mat-select formControlName="parcelDeliveryType" (selectionChange)="calculateCost()" (blur)="onFieldBlur('parcelDeliveryType')">
                        <mat-option value="STANDARD">Standard (3-5 days)</mat-option>
                        <mat-option value="EXPRESS">Express (1-2 days)</mat-option>
                        <mat-option value="SAME_DAY">Same Day</mat-option>
                      </mat-select>
                      <mat-error *ngIf="hasFieldError('parcelDeliveryType')">
                        {{ getFieldErrorMessage('parcelDeliveryType') }}
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Packing Preference</label>
                    <mat-form-field appearance="outline" class="half-width" [class.mat-form-field-invalid]="hasFieldError('parcelPackingPreference')">
                      <mat-select formControlName="parcelPackingPreference" (selectionChange)="calculateCost()" (blur)="onFieldBlur('parcelPackingPreference')">
                        <mat-option value="BASIC">Basic Packing</mat-option>
                        <mat-option value="STANDARD">Standard Packing</mat-option>
                        <mat-option value="PREMIUM">Premium Packing</mat-option>
                      </mat-select>
                      <mat-error *ngIf="hasFieldError('parcelPackingPreference')">
                        {{ getFieldErrorMessage('parcelPackingPreference') }}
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
                             formControlName="pickupDate" (dateChange)="onPickupDateChange()" (blur)="onFieldBlur('pickupDate')">
                      <mat-datepicker-toggle matSuffix [for]="pickupDatePicker"></mat-datepicker-toggle>
                      <mat-datepicker #pickupDatePicker></mat-datepicker>
                      <mat-error *ngIf="hasFieldError('pickupDate')">
                        {{ getFieldErrorMessage('pickupDate') }}
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Pickup Time</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput type="time" formControlName="pickupTime" 
                             (input)="updatePickupDateTime()" (blur)="onFieldBlur('pickupTime')">
                      <mat-error *ngIf="hasFieldError('pickupTime')">
                        {{ getFieldErrorMessage('pickupTime') }}
                      </mat-error>
                    </mat-form-field>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Drop-off Date</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput [matDatepicker]="dropoffDatePicker" 
                             formControlName="dropoffDate" (dateChange)="onDropoffDateChange()" (blur)="onFieldBlur('dropoffDate')">
                      <mat-datepicker-toggle matSuffix [for]="dropoffDatePicker"></mat-datepicker-toggle>
                      <mat-datepicker #dropoffDatePicker></mat-datepicker>
                      <mat-error *ngIf="hasFieldError('dropoffDate')">
                        {{ getFieldErrorMessage('dropoffDate') }}
                      </mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Drop-off Time</label>
                    <mat-form-field appearance="outline" class="half-width">
                      <input matInput type="time" formControlName="dropoffTime" 
                             (input)="updateDropoffDateTime()" (blur)="onFieldBlur('dropoffTime')">
                      <mat-error *ngIf="hasFieldError('dropoffTime')">
                        {{ getFieldErrorMessage('dropoffTime') }}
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

              <div class="booking-actions">
                <button mat-raised-button type="submit"
                        [disabled]="bookingForm.invalid || isLoading"
                        class="btn-primary">
                  <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                  <span *ngIf="!isLoading">Create Booking</span>
                </button>
                <button mat-stroked-button type="button" 
                        (click)="resetForm()" 
                        class="btn-secondary"
                        [disabled]="isLoading">
                  Reset Form
                </button>
              </div>
            </form>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
          /* Immediate styling to prevent black text flash - highest priority */
      .booking-container ::ng-deep input,
      .booking-container ::ng-deep textarea,
      .booking-container ::ng-deep .mat-mdc-input-element,
      .booking-container ::ng-deep .mat-mdc-select-value,
      .booking-container ::ng-deep .mat-mdc-select {
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        font-weight: 400 !important;
      }

    .booking-container ::ng-deep input::placeholder,
    .booking-container ::ng-deep textarea::placeholder,
    .booking-container ::ng-deep .mat-mdc-input-element::placeholder {
      color: rgba(255, 255, 255, 0.8) !important;
      opacity: 1;
    }

          /* Additional immediate styling for specific input types */
      .booking-container ::ng-deep input[type="text"],
      .booking-container ::ng-deep input[type="email"],
      .booking-container ::ng-deep input[type="password"],
      .booking-container ::ng-deep input[type="number"],
      .booking-container ::ng-deep input[type="tel"],
      .booking-container ::ng-deep input[type="time"],
      .booking-container ::ng-deep textarea {
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        transition: none !important;
        font-weight: 400 !important;
      }

          /* Force immediate application for form fields */
      .booking-container ::ng-deep .mat-mdc-form-field input,
      .booking-container ::ng-deep .mat-mdc-form-field textarea {
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        transition: none !important;
        font-weight: 400 !important;
      }

      /* Calendar icon styling - cyan color */
      .booking-container ::ng-deep .mat-datepicker-toggle {
        color: #00bcd4 !important;
      }
      
      .booking-container ::ng-deep .mat-datepicker-toggle .mat-icon-button {
        color: #00bcd4 !important;
      }
      
      .booking-container ::ng-deep .mat-datepicker-toggle .mat-icon {
        color: #00bcd4 !important;
      }
      
      .booking-container ::ng-deep .mat-datepicker-toggle:hover {
        color: #00acc1 !important;
      }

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
      color: #00bcd4;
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
      color: #ffffff;
      margin-bottom: 16px;
      font-weight: 600;
      font-size: 1.2rem;
    }

    .form-section h4 {
      color: #ffffff;
      margin-bottom: 12px;
      font-weight: 500;
      font-size: 1.1rem;
    }

    .form-section h5 {
      color: #ffffff;
      margin-bottom: 8px;
      font-weight: 500;
      font-size: 1rem;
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

    .full-width ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-subscript-wrapper,
    .half-width ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-subscript-wrapper {
      display: block !important;
      height: auto !important;
      overflow: visible !important;
      min-height: 20px !important;
    }

    .full-width ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-error-wrapper,
    .half-width ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-error-wrapper {
      display: block !important;
      height: auto !important;
      overflow: visible !important;
      opacity: 1 !important;
      visibility: visible !important;
    }

    /* Enhanced error state styling */
    .full-width ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-outline,
    .half-width ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-outline {
      color: #ff6b6b !important;
    }

    .full-width ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-outline-thick,
    .half-width ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-outline-thick {
      color: #ff6b6b !important;
    }

    /* Ensure error messages are always visible when field is invalid */
    .full-width ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-subscript-wrapper,
    .half-width ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-subscript-wrapper {
      display: block !important;
      height: auto !important;
      overflow: visible !important;
    }

    .full-width ::ng-deep .mat-mdc-form-field-error-wrapper,
    .half-width ::ng-deep .mat-mdc-form-field-error-wrapper {
      padding: 0 !important;
      margin: 0 !important;
    }

    /* Character counter styling */
    .full-width ::ng-deep .mat-mdc-form-field-hint,
    .half-width ::ng-deep .mat-mdc-form-field-hint {
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.8rem;
      margin-top: 4px;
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

    .btn-secondary:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(255, 255, 255, 0.3);
      transform: translateY(-1px);
    }

    .btn-secondary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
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
  // Form group for the booking form with all input fields and validation
  bookingForm: FormGroup;
  
  // Loading state indicator for form submission
  isLoading = false;
  
  // Current authenticated customer user information
  currentUser: any = null;
  
  // Cost calculation properties
  calculatedCost = 0;        // Total calculated cost for the booking
  weightCharge = 0;          // Cost based on package weight
  deliveryCharge = 0;        // Cost based on delivery type (Standard/Express/Same Day)
  packingCharge = 0;         // Cost based on packing preference (Basic/Standard/Premium)
  subtotal = 0;              // Sum of weight, delivery, and packing charges
  taxAmount = 0;             // Tax amount calculated on subtotal

  /**
   * Constructor initializes the component with required services and form configuration
   * @param fb - FormBuilder service for creating reactive forms
   * @param bookingService - Service for booking-related API operations
   * @param authService - Service for authentication and user management
   * @param router - Angular router for navigation
   * @param snackBar - Material snackbar for user notifications
   */
  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    // Initialize the reactive form with all required fields and validators
    this.bookingForm = this.fb.group({
      // Receiver information fields
      receiverName: ['', [Validators.required, Validators.minLength(2)]],
      receiverAddress: ['', [Validators.required, Validators.minLength(10)]],
      receiverPin: ['', [
        Validators.required, 
        Validators.pattern(/^[1-9]\d{5}$/),  // 6-digit PIN starting with non-zero
        Validators.minLength(6),
        Validators.maxLength(6)
      ]],
      receiverMobile: ['', [
        Validators.required, 
        Validators.pattern(/^[6-9]\d{9}$/),  // 10-digit mobile starting with 6-9
        Validators.minLength(10),
        Validators.maxLength(10)
      ]],
      
      // Package details fields
      parcelWeightInGram: ['', [
        Validators.required, 
        Validators.min(1),      // Minimum 1 gram
        Validators.max(50000)   // Maximum 50kg (50,000 grams)
      ]],
      parcelContentsDescription: ['', [
        Validators.required, 
        Validators.minLength(10),   // Minimum 10 characters
        Validators.maxLength(500)   // Maximum 500 characters
      ]],
      
      // Service selection fields with default values
      parcelDeliveryType: ['STANDARD', Validators.required],      // Standard, Express, Same Day
      parcelPackingPreference: ['BASIC', Validators.required],    // Basic, Standard, Premium
      
      // Scheduling fields
      pickupDate: ['', [Validators.required, this.pastDateValidator()]],
      pickupTime: ['09:00', [Validators.required, this.timeValidator()]],
      dropoffDate: ['', [Validators.required, this.pastDateValidator(), this.dropoffDateValidator()]],
      dropoffTime: ['18:00', [Validators.required, this.timeValidator()]],
      
      // Computed datetime fields for backend
      parcelPickupTime: [''],
      parcelDropoffTime: ['']
    });

    // Listen to form changes to recalculate cost and trigger validation
    this.bookingForm.valueChanges.subscribe(() => {
      this.calculateCost();
      // Trigger validation on all fields to ensure error messages are displayed
      Object.keys(this.bookingForm.controls).forEach(key => {
        const control = this.bookingForm.get(key);
        if (control) {
          control.updateValueAndValidity({ onlySelf: false, emitEvent: false });
        }
      });
    });

    // Add specific validation triggers for address field
    const addressControl = this.bookingForm.get('receiverAddress');
    if (addressControl) {
      addressControl.valueChanges.subscribe(() => {
        // Force validation update for immediate feedback
        addressControl.updateValueAndValidity({ onlySelf: false, emitEvent: false });
      });
    }
  }

  /**
   * Lifecycle hook that is called after data-bound properties are initialized
   * - Authenticates the current user and redirects if not logged in
   * - Sets up form validation triggers
   * - Calculates initial cost
   */
  ngOnInit() {
    // Get current authenticated customer user
    this.currentUser = this.authService.getCurrentUserByRole('CUSTOMER');
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    
    // Set up form validation triggers for real-time validation
    this.bookingForm.valueChanges.subscribe(() => {
      this.triggerValidation();
    });
    
    // Calculate initial cost based on default form values
    this.calculateCost();
  }

  /**
   * Triggers validation on all form controls to ensure error messages are displayed
   * This method is called whenever form values change to provide immediate feedback
   */
  private triggerValidation() {
    Object.keys(this.bookingForm.controls).forEach(key => {
      const control = this.bookingForm.get(key);
      if (control) {
        control.updateValueAndValidity({ onlySelf: false, emitEvent: false });
      }
    });
  }

  /**
   * Checks if a specific form field has validation errors
   * @param fieldName - Name of the form field to check
   * @returns true if field has errors and is touched/dirty, false otherwise
   */
  hasFieldError(fieldName: string): boolean {
    const field = this.bookingForm.get(fieldName);
    if (!field) return false;
    
    // Show errors when field is invalid AND (touched OR form is submitted)
    return field.invalid && (field.touched || field.dirty);
  }

  /**
   * Generates user-friendly error messages for form field validation errors
   * @param fieldName - Name of the form field
   * @returns Descriptive error message string
   */
  getFieldErrorMessage(fieldName: string): string {
    const field = this.bookingForm.get(fieldName);
    if (!field || !field.errors) return '';
    
    // Check for all possible error types and return appropriate messages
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
    if (field.errors['min']) {
      const minValue = field.errors['min'].min;
      return `${this.getFieldDisplayName(fieldName)} must be at least ${minValue}`;
    }
    if (field.errors['max']) {
      const maxValue = field.errors['max'].max;
      return `${this.getFieldDisplayName(fieldName)} must not exceed ${maxValue}`;
    }
    if (field.errors['pattern']) {
      if (fieldName === 'receiverPin') {
        return 'PIN code must be 6 digits';
      }
      if (fieldName === 'receiverMobile') {
        return 'Mobile number has to start from 6-9. Mobile Number must be 10 digits';
      }
    }
    if (field.errors['invalidPastDate']) {
      return 'Pickup date cannot be in the past';
    }
    if (field.errors['invalidDropoffDate']) {
      return 'Dropoff date must be after pickup date';
    }
    if (field.errors['invalidTimeFormat']) {
      return 'Time must be in HH:MM format (e.g., 09:30)';
    }
    if (field.errors['outsideBusinessHours']) {
      return 'Time must be between 6:00 AM and 8:00 PM';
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
      receiverName: 'Receiver name',
      receiverAddress: 'Receiver address',
      receiverPin: 'PIN code',
      receiverMobile: 'Mobile number',
      parcelWeightInGram: 'Parcel weight',
      parcelContentsDescription: 'Parcel contents',
      parcelDeliveryType: 'Delivery type',
      parcelPackingPreference: 'Packing type',
      pickupDate: 'Pickup date',
      pickupTime: 'Pickup time',
      dropoffDate: 'Dropoff date',
      dropoffTime: 'Dropoff time'
    };
    return displayNames[fieldName] || fieldName;
  }

  pastDateValidator() {
    return (control: any) => {
      const selectedDate = control.value;
      if (!selectedDate) return null;
      
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        return { invalidPastDate: true };
      }
      return null;
    };
  }

  dropoffDateValidator() {
    return (control: any) => {
      const dropoffDate = control.value;
      const pickupDate = this.bookingForm?.get('pickupDate')?.value;
      
      if (!dropoffDate || !pickupDate) return null;
      
      if (dropoffDate <= pickupDate) {
        return { invalidDropoffDate: true };
      }
      return null;
    };
  }

  timeValidator() {
    return (control: any) => {
      const timeValue = control.value;
      if (!timeValue) return null;
      
      // Check if time is in valid format (HH:MM)
      const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
      if (!timeRegex.test(timeValue)) {
        return { invalidTimeFormat: true };
      }
      
      // Check if time is within business hours (6 AM to 8 PM)
      const [hours, minutes] = timeValue.split(':').map(Number);
      if (hours < 6 || hours > 20 || (hours === 20 && minutes > 0)) {
        return { outsideBusinessHours: true };
      }
      
      return null;
    };
  }

  onPickupDateChange() {
    this.calculateCost();
    this.updatePickupDateTime();
    
    // Set dropoff date to be at least 1 day after pickup date
    const pickupDate = this.bookingForm.get('pickupDate')?.value;
    if (pickupDate) {
      const dropoffDate = new Date(pickupDate);
      dropoffDate.setDate(dropoffDate.getDate() + 1);
      
      this.bookingForm.patchValue({
        dropoffDate: dropoffDate
      });
    }
    
    const dropoffControl = this.bookingForm.get('dropoffDate');
    if (dropoffControl) {
      dropoffControl.updateValueAndValidity();
    }
  }

  onDropoffDateChange() {
    this.calculateCost();
    this.updateDropoffDateTime();
  }

  updatePickupDateTime() {
    const pickupDate = this.bookingForm.get('pickupDate')?.value;
    if (pickupDate) {
      const timeString = '09:00';
      const dateTime = new Date(pickupDate);
      const [hours, minutes] = timeString.split(':').map(Number);
      dateTime.setHours(hours, minutes, 0, 0);
      this.bookingForm.patchValue({
        parcelPickupTime: dateTime.toISOString()
      });
    }
  }

  updateDropoffDateTime() {
    const dropoffDate = this.bookingForm.get('dropoffDate')?.value;
    if (dropoffDate) {
      const timeString = '18:00';
      const dateTime = new Date(dropoffDate);
      const [hours, minutes] = timeString.split(':').map(Number);
      dateTime.setHours(hours, minutes, 0, 0);
      this.bookingForm.patchValue({
        parcelDropoffTime: dateTime.toISOString()
      });
    }
  }

  calculateCost() {
    const weight = this.bookingForm.get('parcelWeightInGram')?.value || 0;
    const deliveryType = this.bookingForm.get('parcelDeliveryType')?.value;
    const packingType = this.bookingForm.get('parcelPackingPreference')?.value;
    
    const baseRate = 50;
    
    this.weightCharge = weight * 0.02;
    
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
    
    switch (packingType) {
      case 'BASIC':
        this.packingCharge = 50;
        break;
      case 'PREMIUM':
        this.packingCharge = 100;
        break;
      case 'LUXURY':
        this.packingCharge = 150;
        break;
      default:
        this.packingCharge = 50;
    }
    
    this.subtotal = baseRate + this.weightCharge + this.deliveryCharge + this.packingCharge;
    this.taxAmount = this.subtotal * 0.05;
    this.calculatedCost = Math.round(this.subtotal + this.taxAmount);
  }

  getDeliveryTypeName(): string {
    const deliveryType = this.bookingForm.get('parcelDeliveryType')?.value;
    switch (deliveryType) {
      case 'STANDARD': return 'Standard (3-5 days)';
      case 'EXPRESS': return 'Express (1-2 days)';
      case 'SAME_DAY': return 'Same Day';
      default: return 'Standard';
    }
  }

  getPackingTypeName(): string {
    const packingType = this.bookingForm.get('parcelPackingPreference')?.value;
    switch (packingType) {
      case 'BASIC': return 'Basic';
      case 'PREMIUM': return 'Premium';
      case 'LUXURY': return 'Luxury';
      default: return 'Basic';
    }
  }

  createBooking() {
    if (this.bookingForm.valid) {
      this.isLoading = true;
      const bookingData = this.bookingForm.value;

      console.log('Creating booking:', bookingData);

      this.bookingService.createBooking(bookingData).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          console.log('Booking response received:', response);
          console.log('Response type:', typeof response);
          console.log('Response keys:', Object.keys(response));
          console.log('Response.booking:', response.booking);
          console.log('Response.booking type:', typeof response.booking);
          if (response.booking) {
            console.log('Response.booking keys:', Object.keys(response.booking));
          }
          
          if (response.success) {
            this.snackBar.open('Booking created successfully! Redirecting to payment...', 'Close', { duration: 3000 });
            
            // Prepare query parameters for payment page
            const queryParams: any = {
              amount: this.calculatedCost,
              receiverName: this.bookingForm.get('receiverName')?.value,
              receiverAddress: this.bookingForm.get('receiverAddress')?.value,
              receiverPin: this.bookingForm.get('receiverPin')?.value,
              receiverMobile: this.bookingForm.get('receiverMobile')?.value,
              parcelWeight: this.bookingForm.get('parcelWeightInGram')?.value,
              parcelContents: this.bookingForm.get('parcelContentsDescription')?.value,
              deliveryType: this.bookingForm.get('parcelDeliveryType')?.value,
              packingPreference: this.bookingForm.get('parcelPackingPreference')?.value,
              pickupDate: this.bookingForm.get('pickupDate')?.value,
              pickupTime: this.bookingForm.get('pickupTime')?.value,
              dropoffDate: this.bookingForm.get('dropoffDate')?.value,
              dropoffTime: this.bookingForm.get('dropoffTime')?.value
            };
            
            // Add booking ID if available
            if (response.booking && response.booking.bookingId) {
              queryParams.bookingId = response.booking.bookingId;
              console.log('Using booking ID from response:', response.booking.bookingId);
            } else {
              console.error('No booking ID in response!');
              console.log('Response structure:', response);
              console.log('Response.booking:', response.booking);
              this.snackBar.open('Failed to get booking ID. Please try again.', 'Close', { duration: 5000 });
              return;
            }
            
            console.log('Navigating to payment page with params:', queryParams);
            
            // Navigate to payment page
            this.router.navigate(['/customer/payment'], { queryParams }).then(() => {
              console.log('Navigation to payment page successful');
            }).catch((error) => {
              console.error('Navigation to payment page failed:', error);
              this.snackBar.open('Failed to redirect to payment page. Please navigate manually.', 'Close', { duration: 5000 });
            });
          } else {
            this.snackBar.open(response.message || 'Failed to create booking', 'Close', { duration: 3000 });
          }
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Error creating booking:', error);
          
          // Handle backend validation errors
          if (error.error && error.error.errors) {
            this.handleBackendValidationErrors(error.error.errors);
          } else {
            let errorMessage = 'Failed to create booking. Please try again.';
            if (error.error && error.error.message) {
              errorMessage = error.error.message;
            }
            this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
          }
        }
      });
    } else {
      this.markFormGroupTouched(this.bookingForm);
    }
  }

  private handleBackendValidationErrors(errors: any) {
    // Clear any existing errors first
    Object.keys(this.bookingForm.controls).forEach(key => {
      const control = this.bookingForm.get(key);
      if (control) {
        control.setErrors(null);
      }
    });

    // Set backend validation errors on form controls
    Object.keys(errors).forEach(fieldName => {
      const control = this.bookingForm.get(fieldName);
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
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else {
        control?.markAsTouched();
      }
    });
  }

  onFieldBlur(fieldName: string) {
    const field = this.bookingForm.get(fieldName);
    if (field) {
      field.markAsTouched();
      field.updateValueAndValidity({ onlySelf: false, emitEvent: false });
    }
  }

  getFormErrors(): any {
    const errors: any = {};
    Object.keys(this.bookingForm.controls).forEach(key => {
      const control = this.bookingForm.get(key);
      if (control?.errors) {
        errors[key] = control.errors;
      }
    });
    return errors;
  }

  resetForm() {
    this.bookingForm.reset();
    this.calculateCost();
    this.markFormGroupTouched(this.bookingForm);
  }
} 