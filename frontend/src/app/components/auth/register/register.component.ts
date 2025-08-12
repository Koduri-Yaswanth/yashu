import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../services/auth.service';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatDialogModule,
    MatIconModule,
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="landing" theme="landing"></app-navbar>

    <div class="register-container">
      <div class="register-content">
        <div class="register-header">
          <h1 class="register-title">Create Account</h1>
          <p class="register-subtitle">Join our courier service platform</p>
        </div>

        <mat-card class="register-card">
          <form [formGroup]="registerForm" (ngSubmit)="register()" class="register-form">
            <!-- Role Selection -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Select Role</label>
                <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('role')">
                  <mat-select formControlName="role" (blur)="onFieldBlur('role')">
                    <mat-option value="CUSTOMER">Customer</mat-option>
                    <mat-option value="OFFICER">Officer</mat-option>
                  </mat-select>
                </mat-form-field>
                <div class="error-message" *ngIf="hasFieldError('role')">
                  {{ getFieldErrorMessage('role') }}
                </div>
              </div>
            </div>

            <!-- Customer Name -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Customer Name</label>
                <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('customerName')">
                  <input matInput formControlName="customerName" placeholder="Enter your full name" (blur)="onFieldBlur('customerName')">
                </mat-form-field>
                <div class="error-message" *ngIf="hasFieldError('customerName')">
                  {{ getFieldErrorMessage('customerName') }}
                </div>
              </div>
            </div>

            <!-- Email -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Email</label>
                <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('email')">
                  <input matInput formControlName="email" type="email" placeholder="Enter your email address" (blur)="onFieldBlur('email')">
                </mat-form-field>
                <div class="error-message" *ngIf="hasFieldError('email')">
                  {{ getFieldErrorMessage('email') }}
                </div>
              </div>
            </div>

            <!-- Phone -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Country Code</label>
                <mat-form-field appearance="outline" class="country-code" [class.mat-form-field-invalid]="hasFieldError('countryCode')">
                  <input matInput formControlName="countryCode" placeholder="+91" (blur)="onFieldBlur('countryCode')">
                </mat-form-field>
                <div class="error-message" *ngIf="hasFieldError('countryCode')">
                  {{ getFieldErrorMessage('countryCode') }}
                </div>
              </div>

              <div class="form-field-container">
                <label class="field-label">Mobile Number</label>
                <mat-form-field appearance="outline" class="mobile-number" [class.mat-form-field-invalid]="hasFieldError('mobileNumber')">
                  <input matInput formControlName="mobileNumber" placeholder="Enter 10-digit mobile number" (blur)="onFieldBlur('mobileNumber')">
                </mat-form-field>
                <div class="error-message" *ngIf="hasFieldError('mobileNumber')">
                  {{ getFieldErrorMessage('mobileNumber') }}
                </div>
              </div>
            </div>

            <!-- Address -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Address</label>
                <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('address')">
                  <textarea matInput formControlName="address" rows="3" placeholder="Enter your complete address" (blur)="onFieldBlur('address')"></textarea>
                  <mat-hint align="end">{{ registerForm.get('address')?.value?.length || 0 }}/10 characters</mat-hint>
                </mat-form-field>
                <div class="error-message" *ngIf="hasFieldError('address')">
                  {{ getFieldErrorMessage('address') }}
                </div>
              </div>
            </div>

            <!-- Get Updates -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Get Updates Via</label>
                <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('getUpdatesVia')">
                  <mat-select formControlName="getUpdatesVia" (blur)="onFieldBlur('getUpdatesVia')">
                    <mat-option value="EMAIL">Email</mat-option>
                    <mat-option value="SMS">SMS</mat-option>
                    <mat-option value="BOTH">Both</mat-option>
                  </mat-select>
                </mat-form-field>
                <div class="error-message" *ngIf="hasFieldError('getUpdatesVia')">
                  {{ getFieldErrorMessage('getUpdatesVia') }}
                </div>
              </div>
            </div>

            <!-- Password -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Password</label>
                <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('password')">
                  <input matInput [type]="showPassword ? 'text' : 'password'" 
                         formControlName="password"
                         (input)="checkPasswordMatch()" 
                         (blur)="onFieldBlur('password')"
                         placeholder="Enter your password">
                  <button mat-icon-button matSuffix (click)="togglePasswordVisibility()" 
                          [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showPassword">
                    <mat-icon>{{ showPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                </mat-form-field>
                <div class="error-message" *ngIf="hasFieldError('password')">
                  {{ getFieldErrorMessage('password') }}
                </div>
              </div>
            </div>

            <!-- Confirm Password -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Confirm Password</label>
                <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError('confirmPassword')">
                  <input matInput [type]="showConfirmPassword ? 'text' : 'password'" 
                         formControlName="confirmPassword"
                         (input)="checkPasswordMatch()" 
                         (blur)="onFieldBlur('confirmPassword')"
                         placeholder="Confirm your password">
                  <button mat-icon-button matSuffix (click)="toggleConfirmPasswordVisibility()" 
                          [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showConfirmPassword">
                    <mat-icon>{{ showConfirmPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                </mat-form-field>
                <div class="error-message" *ngIf="hasFieldError('confirmPassword')">
                  {{ getFieldErrorMessage('confirmPassword') }}
                </div>
              </div>
            </div>

            <!-- Password Match Indicator -->
            <div class="password-match-indicator" *ngIf="registerForm.get('confirmPassword')?.value">
              <div class="match-status" [class.matched]="passwordsMatch" [class.mismatched]="!passwordsMatch">
                <mat-icon>{{ passwordsMatch ? 'check_circle' : 'error' }}</mat-icon>
                <span>{{ passwordsMatch ? 'Passwords match' : 'Passwords do not match' }}</span>
              </div>
            </div>

            <!-- Submit Button -->
            <div class="form-actions">
              <button mat-raised-button type="submit" 
                      [disabled]="registerForm.invalid || isLoading"
                      class="register-button">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Create Account</span>
              </button>
            </div>
          </form>

          <div class="login-link">
            <p>Already have an account? <a routerLink="/login" class="login-link-text">Login here</a></p>
          </div>
        </mat-card>
      </div>
    </div>

    <!-- Success Popup Dialog -->
    <div *ngIf="showSuccessPopup" class="success-popup-overlay">
      <div class="success-popup">
        <div class="success-header">
          <h2>🎉 Registration Successful!</h2>
        </div>
        <div class="success-content">
          <div class="user-info">
            <p><strong>Name:</strong> {{ registrationData?.customerName }}</p>
            <p><strong>Email:</strong> {{ registrationData?.email }}</p>
            <p><strong>{{ registrationData?.role === 'CUSTOMER' ? 'Customer' : 'Officer' }} ID:</strong> {{ registrationData?.uniqueId }}</p>
          </div>
          <div class="success-message">
            <p>Your account has been created successfully!</p>
            <p><strong>Important:</strong> Please use your <strong>{{ registrationData?.role === 'CUSTOMER' ? 'Customer' : 'Officer' }} ID</strong> to login, not your email address.</p>
          </div>
        </div>
        <div class="success-actions">
          <button mat-raised-button color="primary" (click)="goToLogin()">
            Go to Login
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .register-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .register-container::before {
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

    .register-content {
      width: 100%;
      max-width: 600px;
      position: relative;
      z-index: 2;
    }

    .register-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .register-title {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .register-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .register-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    .register-form {
      margin-bottom: 30px;
    }

    .form-row {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }

    .country-code {
      flex: 0 0 120px;
    }

    .mobile-number {
      flex: 1;
    }

    /* Enhanced styling for mobile number and country code fields */
    .country-code ::ng-deep .mat-mdc-text-field-wrapper,
    .mobile-number ::ng-deep .mat-mdc-text-field-wrapper {
      background: rgba(255, 255, 255, 0.12);
      border: 2px solid rgba(0, 188, 212, 0.3);
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 188, 212, 0.1);
    }

    .country-code ::ng-deep .mat-mdc-text-field-wrapper:hover,
    .mobile-number ::ng-deep .mat-mdc-text-field-wrapper:hover {
      border-color: rgba(0, 188, 212, 0.6);
      background: rgba(255, 255, 255, 0.15);
      box-shadow: 0 6px 16px rgba(0, 188, 212, 0.2);
      transform: translateY(-1px);
    }

    .country-code ::ng-deep .mat-mdc-text-field-wrapper.mdc-text-field--focused,
    .mobile-number ::ng-deep .mat-mdc-text-field-wrapper.mdc-text-field--focused {
      border-color: #00bcd4;
      background: rgba(255, 255, 255, 0.18);
      box-shadow: 0 0 0 4px rgba(0, 188, 212, 0.15);
      transform: translateY(-2px);
    }

    .country-code ::ng-deep .mat-mdc-form-field-label,
    .mobile-number ::ng-deep .mat-mdc-form-field-label {
      color: #e0e0e0;
      font-weight: 600;
    }

    .country-code ::ng-deep .mat-mdc-form-field-label.mat-mdc-form-field-label--floating,
    .mobile-number ::ng-deep .mat-mdc-form-field-label.mat-mdc-form-field-label--floating {
      color: #00bcd4;
      font-weight: 700;
    }

    .country-code ::ng-deep .mat-mdc-input-element,
    .mobile-number ::ng-deep .mat-mdc-input-element {
      color: #fff;
      font-weight: 600;
      font-size: 1.05rem;
    }

    .country-code ::ng-deep .mat-mdc-input-element::placeholder,
    .mobile-number ::ng-deep .mat-mdc-input-element::placeholder {
      color: rgba(255, 255, 255, 0.7);
      opacity: 1;
      font-style: italic;
      font-weight: 500;
    }

    .country-code ::ng-deep .mat-mdc-form-field-infix,
    .mobile-number ::ng-deep .mat-mdc-form-field-infix {
      padding: 14px 0;
    }

    .country-code ::ng-deep .mat-mdc-form-field-outline,
    .mobile-number ::ng-deep .mat-mdc-form-field-outline {
      color: rgba(0, 188, 212, 0.3);
    }

    .country-code ::ng-deep .mat-mdc-form-field-outline-thick,
    .mobile-number ::ng-deep .mat-mdc-form-field-outline-thick {
      color: #00bcd4;
    }

    .country-code ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-outline-thick,
    .mobile-number ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-outline-thick {
      color: #00bcd4;
    }

    .country-code ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-label,
    .mobile-number ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-label {
      color: #00bcd4;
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
      background: rgba(255, 255, 255, 0.08);
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .form-field ::ng-deep .mat-mdc-text-field-wrapper:hover {
      border-color: rgba(0, 188, 212, 0.5);
      background: rgba(255, 255, 255, 0.12);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    .form-field ::ng-deep .mat-mdc-text-field-wrapper.mdc-text-field--focused {
      border-color: #00bcd4;
      background: rgba(255, 255, 255, 0.15);
      box-shadow: 0 0 0 3px rgba(0, 188, 212, 0.1);
    }

    .form-field ::ng-deep .mat-mdc-input-element {
      color: #fff;
      font-weight: 500;
    }

    .form-field ::ng-deep .mat-mdc-input-element::placeholder {
      color: rgba(255, 255, 255, 0.6);
      opacity: 1;
      font-style: italic;
    }

    /* Enhanced select field styling */
    .form-field ::ng-deep .mat-mdc-select {
      color: #fff;
      font-weight: 500;
    }

    .form-field ::ng-deep .mat-mdc-select-value {
      color: #fff;
      font-weight: 500;
    }

    .form-field ::ng-deep .mat-mdc-select-arrow {
      color: #00bcd4;
    }

    .form-field ::ng-deep .mat-mdc-select-trigger {
      background: rgba(255, 255, 255, 0.08);
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      padding: 8px 12px;
    }

    .form-field ::ng-deep .mat-mdc-select-trigger:hover {
      border-color: rgba(0, 188, 212, 0.5);
      background: rgba(255, 255, 255, 0.12);
    }

    .form-field ::ng-deep .mat-mdc-select-trigger.mat-mdc-select-focused {
      border-color: #00bcd4;
      background: rgba(255, 255, 255, 0.15);
      box-shadow: 0 0 0 3px rgba(0, 188, 212, 0.1);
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
      color: #00bcd4;
    }

    .form-field ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-label {
      color: #00bcd4;
    }

    .form-field ::ng-deep .mat-mdc-form-field-error,
    .country-code ::ng-deep .mat-mdc-form-field-error,
    .mobile-number ::ng-deep .mat-mdc-form-field-error {
      color: #ff6b6b !important;
      font-size: 0.85rem !important;
      margin-top: 8px !important;
      font-weight: 500 !important;
      display: block !important;
      opacity: 1 !important;
      visibility: visible !important;
      position: static !important;
    }

    .form-field ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-subscript-wrapper,
    .country-code ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-subscript-wrapper,
    .mobile-number ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-subscript-wrapper {
      display: block !important;
      height: auto !important;
      overflow: visible !important;
    }

    .form-field ::ng-deep .mat-mdc-select {
      color: #fff;
    }

    .form-field ::ng-deep .mat-mdc-select-value {
      color: #fff;
    }

    .form-field ::ng-deep .mat-mdc-select-arrow {
      color: #a0a0a0;
    }

    .form-field ::ng-deep .mat-mdc-textarea {
      color: #fff;
    }

    /* Password Match Indicator */
    .password-match-indicator {
      margin: 10px 0;
      padding: 10px;
      border-radius: 8px;
      font-size: 0.9rem;
    }

    .match-status {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 6px;
      border-left: 4px solid;
    }

    .match-status.matched {
      color: #4caf50;
      background-color: rgba(76, 175, 80, 0.1);
      border-left-color: #4caf50;
    }

    .match-status.mismatched {
      color: #f44336;
      background-color: rgba(244, 67, 54, 0.1);
      border-left-color: #f44336;
    }

    .match-status mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    .form-actions {
      display: flex;
      justify-content: center;
      margin-top: 30px;
    }

    .register-button {
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      color: #fff;
      border: none;
      padding: 16px 32px;
      border-radius: 12px;
      font-size: 1.1rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 8px 32px rgba(0, 188, 212, 0.3);
    }

    .register-button:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(0, 188, 212, 0.4);
    }

    .register-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .login-link {
      text-align: center;
      margin-top: 30px;
      padding-top: 30px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .login-link p {
      color: #a0a0a0;
      margin: 0;
      font-size: 1rem;
    }

    .login-link-text {
      color: #00bcd4;
      text-decoration: none;
      font-weight: 600;
      transition: color 0.3s ease;
    }

    .login-link-text:hover {
      color: #0097a7;
      text-decoration: underline;
    }

    /* Success Popup Styles */
    .success-popup-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.8);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
      backdrop-filter: blur(10px);
    }

    .success-popup {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      padding: 40px;
      max-width: 500px;
      width: 90%;
      text-align: center;
      backdrop-filter: blur(20px);
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    }

    .success-header h2 {
      color: #ffffff;
      margin-bottom: 20px;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .success-content {
      margin-bottom: 30px;
    }

    .user-info {
      background: rgba(255, 255, 255, 0.05);
      padding: 20px;
      border-radius: 12px;
      margin-bottom: 20px;
      text-align: left;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .user-info p {
      margin: 8px 0;
      font-size: 1rem;
      color: #fff;
    }

    .success-message {
      color: #a0a0a0;
      font-size: 1rem;
    }

    .success-message p {
      margin: 5px 0;
    }

    .success-actions {
      display: flex;
      justify-content: center;
    }

    .success-actions button {
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      color: #fff;
      border: none;
      padding: 12px 30px;
      border-radius: 12px;
      font-size: 1.1rem;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .success-actions button:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 32px rgba(0, 188, 212, 0.4);
    }

    @media (max-width: 768px) {
      .register-container {
        padding: 60px 20px 20px;
      }

      .register-title {
        font-size: 2.5rem;
      }

      .register-card {
        padding: 30px 20px;
      }

      .form-row {
        flex-direction: column;
        gap: 0;
      }

      .country-code,
      .mobile-number {
        flex: none;
      }
    }

    @media (max-width: 480px) {
      .register-title {
        font-size: 2rem;
      }

      .register-subtitle {
        font-size: 1rem;
      }

      .register-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup;
  isLoading = false;
  showSuccessPopup = false;
  registrationData: any;
  showPassword = false;
  showConfirmPassword = false;
  passwordsMatch = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.registerForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      countryCode: ['+91', [Validators.required]],
      mobileNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      address: ['', [Validators.required, Validators.minLength(10)]],
      getUpdatesVia: ['EMAIL', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
      preferences: [''],
      role: ['CUSTOMER']
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {
    this.initializeForm();
    this.addRealTimeValidation();
    this.loadRegisterData();
  }

  private initializeForm(): void {
    this.registerForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      countryCode: ['+91', [Validators.required]],
      mobileNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      address: ['', [Validators.required, Validators.minLength(10)]],
      getUpdatesVia: ['EMAIL', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
      preferences: [''],
      role: ['CUSTOMER']
    }, { validators: this.passwordMatchValidator });
  }

  private addRealTimeValidation(): void {
    this.registerForm.valueChanges.subscribe(() => {
      this.clearErrors();
    });
  }

  private loadRegisterData(): void {
  }

  private clearErrors(): void {
    Object.keys(this.registerForm.controls).forEach(key => {
      const control = this.registerForm.get(key);
      if (control) {
        control.setErrors(null);
      }
    });
  }

  hasFieldError(fieldName: string): boolean {
    const field = this.registerForm.get(fieldName);
    if (!field) return false;
    
    return field.invalid && (field.touched || field.dirty);
  }

  getFieldErrorMessage(fieldName: string): string {
    const field = this.registerForm.get(fieldName);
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
      if (fieldName === 'mobileNumber') {
        return 'Mobile number has to start from 6-9. Mobile Number must be 10 digits';
      }
      if (fieldName === 'password') {
        return 'Password must contain uppercase, lowercase, number, and special character';
      }
      if (fieldName === 'countryCode') {
        return 'Please enter a valid country code (e.g., +91)';
      }
    }
    if (field.errors['email']) {
      return 'Please enter a valid email format';
    }
    if (field.errors['invalidEmailFormat']) {
      return 'Please enter a valid email format (e.g., user@example.com)';
    }
    if (field.errors['invalidEmailDomain']) {
      return 'Please enter a valid email domain';
    }
    if (field.errors['emailExists']) {
      return 'This email is already registered. Please use a different email.';
    }
    if (field.errors['passwordMismatch']) {
      return 'Passwords do not match';
    }
    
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
      customerName: 'Name',
      email: 'Email',
      mobileNumber: 'Mobile number',
      password: 'Password',
      confirmPassword: 'Confirm password',
      countryCode: 'Country code',
      address: 'Address',
      getUpdatesVia: 'Get updates preference',
      role: 'Role'
    };
    return displayNames[fieldName] || fieldName;
  }

  onFieldBlur(fieldName: string) {
    const field = this.registerForm.get(fieldName);
    if (field) {
      field.markAsTouched();
      field.updateValueAndValidity({ onlySelf: false, emitEvent: false });
    }
  }

  emailFormatValidator() {
    return (control: any) => {
      const email = control.value;
      if (!email) return null;
      
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email)) {
        return { invalidEmailFormat: true };
      }
      
      const domain = email.split('@')[1];
      if (domain && domain.length < 3) {
        return { invalidEmailDomain: true };
      }
      
      return null;
    };
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    
    return null;
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  checkPasswordMatch() {
    const password = this.registerForm.get('password')?.value;
    const confirmPassword = this.registerForm.get('confirmPassword')?.value;
    
    if (confirmPassword) {
      this.passwordsMatch = password === confirmPassword;
      
      if (password !== confirmPassword) {
        this.registerForm.get('confirmPassword')?.setErrors({ passwordMismatch: true });
      } else {
        this.registerForm.get('confirmPassword')?.setErrors(null);
      }
    } else {
      this.passwordsMatch = false;
    }
  }

  register() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      const registerData = this.registerForm.value;

      this.authService.register(registerData).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          
          if (response.success) {
            this.registrationData = response;
            this.showSuccessPopup = true;
          } else {
            let errorMessage = response.message || 'Registration failed';
            if (errorMessage.includes('Email already registered')) {
              errorMessage = 'This email is already registered. Please use a different email or try logging in.';
              this.registerForm.get('email')?.setValue('');
            }
            this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
          }
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Registration error:', error);
          
          if (error.error && error.error.errors) {
            this.handleBackendValidationErrors(error.error.errors);
          } else {
            let errorMessage = 'Registration failed. Please try again.';
            if (error.error && error.error.message) {
              errorMessage = error.error.message;
            }
            
            this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
          }
        }
      });
    } else {
      this.markFormGroupTouched(this.registerForm);
    }
  }

  private handleBackendValidationErrors(errors: any) {
    Object.keys(this.registerForm.controls).forEach(key => {
      const control = this.registerForm.get(key);
      if (control) {
        control.setErrors(null);
      }
    });

    Object.keys(errors).forEach(fieldName => {
      const control = this.registerForm.get(fieldName);
      if (control) {
        control.setErrors({ [fieldName]: errors[fieldName] });
        control.markAsTouched();
      }
    });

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

  goToLogin() {
    this.router.navigate(['/login']);
  }

  getRoleTitle(): string {
    const role = this.registerForm.get('role')?.value;
    return role === 'OFFICER' ? 'Officer' : 'Customer';
  }
} 