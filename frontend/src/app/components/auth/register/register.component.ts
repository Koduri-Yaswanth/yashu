import { Component } from '@angular/core';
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
                <mat-form-field appearance="outline" class="form-field">
                  <mat-select formControlName="role">
                    <mat-option value="CUSTOMER">Customer</mat-option>
                    <mat-option value="OFFICER">Officer</mat-option>
                  </mat-select>
                  <mat-error *ngIf="registerForm.get('role')?.hasError('required')">
                    Please select a role
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <!-- Name -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">{{ getRoleTitle() }} Name</label>
                <mat-form-field appearance="outline" class="form-field">
                  <input matInput formControlName="customerName">
                  <mat-error *ngIf="registerForm.get('customerName')?.hasError('required')">
                    Name is required
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('customerName')?.hasError('minlength')">
                    Name must be at least 2 characters
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <!-- Email -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Email</label>
                <mat-form-field appearance="outline" class="form-field">
                  <input matInput formControlName="email" type="email">
                  <mat-error *ngIf="registerForm.get('email')?.hasError('required')">
                    Email is required
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('email')?.hasError('email') || registerForm.get('email')?.hasError('invalidEmailFormat')">
                    Please enter a valid email format (e.g., user&#64;example.com)
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('email')?.hasError('invalidEmailDomain')">
                    Please enter a valid email domain
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('email')?.hasError('emailExists')">
                    This email is already registered. Please use a different email.
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <!-- Phone -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Country Code</label>
                <mat-form-field appearance="outline" class="country-code">
                  <input matInput formControlName="countryCode">
                  <mat-error *ngIf="registerForm.get('countryCode')?.hasError('required')">
                    Country code is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-field-container">
                <label class="field-label">Mobile Number</label>
                <mat-form-field appearance="outline" class="mobile-number">
                  <input matInput formControlName="mobileNumber">
                  <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('required')">
                    Mobile number is required
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('pattern')">
                    Mobile number must be 10 digits starting with 6-9
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('minlength')">
                    Mobile number must be 10 digits
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('maxlength')">
                    Mobile number must be 10 digits
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <!-- Address -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Address</label>
                <mat-form-field appearance="outline" class="form-field">
                  <textarea matInput formControlName="address" rows="3"></textarea>
                  <mat-error *ngIf="registerForm.get('address')?.hasError('required')">
                    Address is required
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('address')?.hasError('minlength')">
                    Address must be at least 10 characters
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <!-- Get Updates -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Get Updates Via</label>
                <mat-form-field appearance="outline" class="form-field">
                  <mat-select formControlName="getUpdatesVia">
                    <mat-option value="EMAIL">Email</mat-option>
                    <mat-option value="SMS">SMS</mat-option>
                    <mat-option value="BOTH">Both</mat-option>
                  </mat-select>
                  <mat-error *ngIf="registerForm.get('getUpdatesVia')?.hasError('required')">
                    Please select how you want to receive updates
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <!-- Password -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Password</label>
                <mat-form-field appearance="outline" class="form-field">
                  <input matInput [type]="showPassword ? 'text' : 'password'" 
                         formControlName="password"
                         (input)="checkPasswordMatch()">
                  <button mat-icon-button matSuffix (click)="togglePasswordVisibility()" 
                          [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showPassword">
                    <mat-icon>{{ showPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                  <mat-error *ngIf="registerForm.get('password')?.hasError('required')">
                    Password is required
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('password')?.hasError('minlength')">
                    Password must be at least 6 characters
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('password')?.hasError('pattern')">
                    Password must contain uppercase, lowercase, number, and special character
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <!-- Confirm Password -->
            <div class="form-row">
              <div class="form-field-container">
                <label class="field-label">Confirm Password</label>
                <mat-form-field appearance="outline" class="form-field">
                  <input matInput [type]="showConfirmPassword ? 'text' : 'password'" 
                         formControlName="confirmPassword"
                         (input)="checkPasswordMatch()">
                  <button mat-icon-button matSuffix (click)="toggleConfirmPasswordVisibility()" 
                          [attr.aria-label]="'Hide confirm password'" [attr.aria-pressed]="showConfirmPassword">
                    <mat-icon>{{ showConfirmPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                  <mat-error *ngIf="registerForm.get('confirmPassword')?.hasError('required')">
                    Confirm password is required
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('confirmPassword')?.hasError('passwordMismatch')">
                    Passwords do not match
                  </mat-error>
                </mat-form-field>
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
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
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
      color: #4caf50;
      margin: 0 0 20px 0;
      font-size: 1.8rem;
      font-weight: 700;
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
export class RegisterComponent {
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
      email: ['', [Validators.required, Validators.email, this.emailFormatValidator()]],
      mobileNumber: ['', [
        Validators.required, 
        Validators.pattern(/^[6-9]\d{9}$/),
        Validators.minLength(10),
        Validators.maxLength(10)
      ]],
      password: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/)
      ]],
      confirmPassword: ['', Validators.required],
      countryCode: ['+91', Validators.required],
      address: ['', [Validators.required, Validators.minLength(10)]],
      role: ['CUSTOMER', Validators.required],
      getUpdatesVia: ['EMAIL', Validators.required]
    }, { validators: this.passwordMatchValidator });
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
      
      // Update form validation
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
          
          let errorMessage = 'Registration failed. Please try again.';
          
          if (error.status === 400) {
            if (error.error && error.error.message) {
              errorMessage = error.error.message;
              if (errorMessage.includes('Email already registered')) {
                errorMessage = 'This email is already registered. Please use a different email or try logging in.';
                this.registerForm.get('email')?.setValue('');
              }
            }
          } else if (error.status === 409) {
            errorMessage = 'This email is already registered. Please use a different email or try logging in.';
            this.registerForm.get('email')?.setValue('');
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  getRoleTitle(): string {
    const role = this.registerForm.get('role')?.value;
    return role === 'CUSTOMER' ? 'Customer' : 'Officer';
  }
} 