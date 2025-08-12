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
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../services/auth.service';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatTabsModule,
    MatIconModule,
    RouterModule,
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="landing" theme="landing"></app-navbar>

    <div class="login-container">
      <div class="login-content">
        <div class="login-header">
          <h1 class="login-title">Welcome Back</h1>
          <p class="login-subtitle">Sign in to your account to continue</p>
        </div>

        <mat-card class="login-card">
          <mat-tab-group class="login-tabs" [class.customer-active]="activeTabIndex === 0" [class.officer-active]="activeTabIndex === 1" (selectedIndexChange)="onTabChange($event)">
            <mat-tab label="Customer Login" class="customer-tab">
              <form [formGroup]="customerLoginForm" (ngSubmit)="customerLogin()" class="login-form">
                <div class="form-field-container">
                  <label class="field-label">Customer ID (Unique ID)</label>
                  <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError(customerLoginForm, 'email')">
                    <input matInput formControlName="email" type="text" placeholder="Enter your Customer ID (e.g., CUST123456789)" (blur)="onFieldBlur(customerLoginForm, 'email')">
                  </mat-form-field>
                  <div class="error-message" *ngIf="hasFieldError(customerLoginForm, 'email')">
                    {{ getFieldErrorMessage(customerLoginForm, 'email') }}
                  </div>
                </div>

                <div class="form-field-container">
                  <label class="field-label">Password</label>
                  <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError(customerLoginForm, 'password')">
                    <input matInput [type]="showCustomerPassword ? 'text' : 'password'" 
                           formControlName="password" 
                           placeholder="Enter your password"
                           (blur)="onFieldBlur(customerLoginForm, 'password')">
                    <button mat-icon-button matSuffix (click)="toggleCustomerPasswordVisibility()" 
                            [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showCustomerPassword">
                      <mat-icon>{{ showCustomerPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                    </button>
                  </mat-form-field>
                  <div class="error-message" *ngIf="hasFieldError(customerLoginForm, 'password')">
                    {{ getFieldErrorMessage(customerLoginForm, 'password') }}
                  </div>
                </div>

                <button mat-raised-button type="submit" 
                        [disabled]="customerLoginForm.invalid || isLoading"
                        class="login-button customer-btn">
                  <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                  <span *ngIf="!isLoading">Customer Login</span>
                </button>
                
                <div class="help-text">
                  <p><strong>Note:</strong> Use your Customer ID (Unique ID), not your email address. Your Customer ID was provided during registration.</p>
                </div>
              </form>
            </mat-tab>

            <mat-tab label="Officer Login" class="officer-tab">
              <form [formGroup]="officerLoginForm" (ngSubmit)="officerLogin()" class="login-form">
                <div class="form-field-container">
                  <label class="field-label">Officer ID (Unique ID)</label>
                  <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError(officerLoginForm, 'email')">
                    <input matInput formControlName="email" type="text" placeholder="Enter your Officer ID (e.g., OFF123456789)" (blur)="onFieldBlur(officerLoginForm, 'email')">
                  </mat-form-field>
                  <div class="error-message" *ngIf="hasFieldError(officerLoginForm, 'email')">
                    {{ getFieldErrorMessage(officerLoginForm, 'email') }}
                  </div>
                </div>

                <div class="form-field-container">
                  <label class="field-label">Password</label>
                  <mat-form-field appearance="outline" class="form-field" [class.mat-form-field-invalid]="hasFieldError(officerLoginForm, 'password')">
                    <input matInput [type]="showOfficerPassword ? 'text' : 'password'" 
                           formControlName="password" 
                           placeholder="Enter your password"
                           (blur)="onFieldBlur(officerLoginForm, 'password')">
                    <button mat-icon-button matSuffix (click)="toggleOfficerPasswordVisibility()" 
                            [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showOfficerPassword">
                      <mat-icon>{{ showOfficerPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                    </button>
                  </mat-form-field>
                  <div class="error-message" *ngIf="hasFieldError(officerLoginForm, 'password')">
                    {{ getFieldErrorMessage(officerLoginForm, 'password') }}
                  </div>
                </div>

                <button mat-raised-button type="submit" 
                        [disabled]="officerLoginForm.invalid || isLoading"
                        class="login-button officer-btn">
                  <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                  <span *ngIf="!isLoading">Officer Login</span>
                </button>
                
                <div class="help-text">
                  <p><strong>Note:</strong> Use your Officer ID (Unique ID), not your email address. Your Officer ID was provided during registration.</p>
                </div>
              </form>
            </mat-tab>
          </mat-tab-group>

          <div class="register-link">
            <p>Don't have an account? <a routerLink="/register" class="register-link-text">Register here</a></p>
          </div>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .login-container::before {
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

    .login-content {
      width: 100%;
      max-width: 500px;
      position: relative;
      z-index: 2;
    }

    .login-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .login-title {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .login-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .login-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    .login-tabs {
      margin-bottom: 30px;
    }

    .login-tabs ::ng-deep .mat-mdc-tab-group {
      color: #fff;
    }

    /* Force tab colors with higher specificity */
    .login-tabs ::ng-deep .mat-mdc-tab-label {
      color: #a0a0a0 !important;
      font-weight: 500;
      font-size: 1rem;
    }

    .login-tabs ::ng-deep .mat-mdc-tab-label.mat-mdc-tab-label-active {
      color: #00bcd4 !important;
    }

    /* Customer Login Tab - Cyan */
    .login-tabs ::ng-deep .mat-mdc-tab-label:nth-child(1) {
      color: #00bcd4 !important;
    }

    .login-tabs ::ng-deep .mat-mdc-tab-label:nth-child(1).mat-mdc-tab-label-active {
      color: #00bcd4 !important;
    }

    /* Officer Login Tab - Orange */
    .login-tabs ::ng-deep .mat-mdc-tab-label:nth-child(2) {
      color: #ff6b35 !important;
    }

    .login-tabs ::ng-deep .mat-mdc-tab-label:nth-child(2).mat-mdc-tab-label-active {
      color: #ff6b35 !important;
    }

    /* Additional force overrides for Material Design */
    .login-tabs ::ng-deep .mat-mdc-tab-label-content {
      color: inherit !important;
    }

    .login-tabs ::ng-deep .mat-mdc-tab-label.mat-mdc-tab-label-active .mat-mdc-tab-label-content {
      color: inherit !important;
    }

    /* Ink bar styling */
    .login-tabs ::ng-deep .mat-mdc-ink-bar {
      background-color: #00bcd4 !important;
    }

    .login-tabs.customer-active ::ng-deep .mat-mdc-ink-bar {
      background-color: #00bcd4 !important;
    }

    .login-tabs.officer-active ::ng-deep .mat-mdc-ink-bar {
      background-color: #ff6b35 !important;
    }

    /* Customer tab styling */
    .login-tabs ::ng-deep .customer-tab .mat-mdc-tab-label {
      color: #00bcd4 !important;
    }

    .login-tabs ::ng-deep .customer-tab.mat-mdc-tab-active .mat-mdc-tab-label {
      color: #00bcd4 !important;
    }

    /* Officer tab styling */
    .login-tabs ::ng-deep .officer-tab .mat-mdc-tab-label {
      color: #ff6b35 !important;
    }

    .login-tabs ::ng-deep .officer-tab.mat-mdc-tab-active .mat-mdc-tab-label {
      color: #ff6b35 !important;
    }

    /* Force tab text colors with maximum specificity */
    .login-tabs ::ng-deep .mat-mdc-tab-label span {
      color: inherit !important;
    }

    .login-tabs ::ng-deep .mat-mdc-tab-label.mat-mdc-tab-label-active span {
      color: inherit !important;
    }

    /* Ensure tab colors are visible on all states */
    .login-tabs ::ng-deep .mat-mdc-tab-label:not(.mat-mdc-tab-label-active) {
      color: #a0a0a0 !important;
    }

    .login-tabs ::ng-deep .mat-mdc-tab-label:nth-child(1):not(.mat-mdc-tab-label-active) {
      color: #00bcd4 !important;
    }

    .login-tabs ::ng-deep .mat-mdc-tab-label:nth-child(2):not(.mat-mdc-tab-label-active) {
      color: #ff6b35 !important;
    }

    .login-form {
      padding: 20px 0;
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
      color: #ff6b6b !important;
      font-size: 0.85rem !important;
      margin-top: 8px !important;
      font-weight: 500 !important;
      display: block !important;
      opacity: 1 !important;
      visibility: visible !important;
      position: static !important;
    }

    .form-field ::ng-deep .mat-mdc-form-field.mat-form-field-invalid .mat-mdc-form-field-subscript-wrapper {
      display: block !important;
      height: auto !important;
      overflow: visible !important;
    }

    .login-button {
      width: 100%;
      padding: 16px;
      border-radius: 12px;
      font-size: 1.1rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border: none;
      margin-top: 16px;
    }

    .customer-btn {
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      color: #fff;
      box-shadow: 0 8px 32px rgba(0, 188, 212, 0.3);
    }

    .customer-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(0, 188, 212, 0.4);
    }

    .officer-btn {
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
      color: #fff;
      box-shadow: 0 8px 32px rgba(255, 107, 53, 0.3);
    }

    .officer-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(255, 107, 53, 0.4);
    }

    .login-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .register-link {
      text-align: center;
      margin-top: 30px;
      padding-top: 30px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .register-link p {
      color: #a0a0a0;
      margin: 0;
      font-size: 1rem;
    }

    .register-link-text {
      color: #00bcd4;
      text-decoration: none;
      font-weight: 600;
    }

    .register-link-text:hover {
      color: #0097a7;
    }

    .help-text {
      margin-top: 20px;
      padding: 15px;
      background-color: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      color: #a0a0a0;
      font-size: 0.9rem;
      text-align: center;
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

    @media (max-width: 768px) {
      .login-container {
        padding: 60px 20px 20px;
      }

      .login-title {
        font-size: 2.5rem;
      }

      .login-card {
        padding: 30px 20px;
      }

      .login-tabs ::ng-deep .mat-mdc-tab-label {
        font-size: 0.9rem;
      }
    }

    @media (max-width: 480px) {
      .login-title {
        font-size: 2rem;
      }

      .login-subtitle {
        font-size: 1rem;
      }

      .login-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class LoginComponent implements OnInit {
  customerLoginForm: FormGroup;
  officerLoginForm: FormGroup;
  isLoading = false;
  showCustomerPassword = false;
  showOfficerPassword = false;
  activeTabIndex = 0;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.customerLoginForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.officerLoginForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.customerLoginForm.valueChanges.subscribe(() => {
      this.triggerValidation(this.customerLoginForm);
    });

    this.officerLoginForm.valueChanges.subscribe(() => {
      this.triggerValidation(this.officerLoginForm);
    });
  }

  ngOnInit() {
    this.customerLoginForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.officerLoginForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.customerLoginForm.valueChanges.subscribe(() => {
      this.triggerValidation(this.customerLoginForm);
    });

    this.officerLoginForm.valueChanges.subscribe(() => {
      this.triggerValidation(this.officerLoginForm);
    });
  }

  private triggerValidation(form: FormGroup) {
    Object.keys(form.controls).forEach(key => {
      const control = form.get(key);
      if (control) {
        control.updateValueAndValidity({ onlySelf: false, emitEvent: false });
      }
    });
  }

  hasFieldError(form: FormGroup, fieldName: string): boolean {
    const field = form.get(fieldName);
    if (!field) return false;
    
    return field.invalid && (field.touched || field.dirty);
  }

  getFieldErrorMessage(form: FormGroup, fieldName: string): string {
    const field = form.get(fieldName);
    if (!field || !field.errors) return '';
    
    if (field.errors['required']) {
      return `${this.getFieldDisplayName(fieldName)} is required`;
    }
    if (field.errors['pattern']) {
      if (fieldName === 'email') {
        return 'Please enter a valid ID';
      }
    }
    if (field.errors['minlength']) {
      const minLength = field.errors['minlength'].requiredLength;
      return `${this.getFieldDisplayName(fieldName)} must be at least ${minLength} characters`;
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
      email: 'ID',
      password: 'Password'
    };
    return displayNames[fieldName] || fieldName;
  }

  onFieldBlur(form: FormGroup, fieldName: string) {
    const field = form.get(fieldName);
    if (field) {
      field.markAsTouched();
      field.updateValueAndValidity({ onlySelf: false, emitEvent: false });
    }
  }

  toggleCustomerPasswordVisibility() {
    this.showCustomerPassword = !this.showCustomerPassword;
  }

  toggleOfficerPasswordVisibility() {
    this.showOfficerPassword = !this.showOfficerPassword;
  }

  onTabChange(index: number) {
    this.activeTabIndex = index;
  }

  customerLogin() {
    if (this.customerLoginForm.valid) {
      this.isLoading = true;
      const loginData = this.customerLoginForm.value;

      this.authService.login(loginData).subscribe({
        next: (response) => {
          this.isLoading = false;

          if (response.success) {
            localStorage.setItem('customer_token', response.token ?? '');
            localStorage.setItem('customer_user', JSON.stringify({
              id: response.id,
              customerName: response.customerName,
              email: response.email,
              countryCode: response.countryCode,
              mobileNumber: response.mobileNumber,
              address: response.address,
              role: response.role,
              uniqueId: response.uniqueId
            }));

            this.snackBar.open('Login successful!', 'Close', { duration: 3000 });

            this.router.navigate(['/customer/dashboard']);
          } else {
            this.snackBar.open(response.message || 'Login failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Customer login error:', error);
          
          if (error.error && error.error.errors) {
            this.handleBackendValidationErrors(this.customerLoginForm, error.error.errors);
          } else {
            let errorMessage = 'Login failed. Please try again.';
            
            if (error.error && error.error.message) {
              errorMessage = error.error.message;
            } else if (error.status === 401) {
              errorMessage = 'Authentication failed. Please check your Customer ID and password.';
            } else if (error.status === 404) {
              errorMessage = 'Customer ID not found. Please check your ID or register first.';
            } else if (error.status === 400) {
              errorMessage = 'Invalid Customer ID or password. Please check your credentials.';
            }
            
            this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
          }
        }
      });
    } else {
      this.markFormGroupTouched(this.customerLoginForm);
    }
  }

  officerLogin() {
    if (this.officerLoginForm.valid) {
      this.isLoading = true;
      const loginData = this.officerLoginForm.value;

      console.log('Officer login attempt:', loginData);
      console.log('Tokens before login:', {
        customer_token: localStorage.getItem('customer_token') ? 'EXISTS' : 'NOT_EXISTS',
        officer_token: localStorage.getItem('officer_token') ? 'EXISTS' : 'NOT_EXISTS'
      });

      this.authService.officerLogin(loginData).subscribe({
        next: (response) => {
          this.isLoading = false;
          
          console.log('=== Frontend Officer Login Response ===');
          console.log('Full response object:', response);
          console.log('Response type:', typeof response);
          console.log('Response success:', response.success);
          console.log('Response message:', response.message);
          console.log('Response token:', response.token);
          console.log('Response role:', response.role);
          console.log('=== End Frontend Response ===');

          if (response.success) {
            console.log('Officer login successful, storing new officer token...');
            
            localStorage.setItem('officer_token', response.token ?? '');
            localStorage.setItem('officer_user', JSON.stringify({
              id: response.id,
              officerName: response.customerName,
              email: response.email,
              countryCode: response.countryCode,
              mobileNumber: response.mobileNumber,
              address: response.address,
              role: response.role,
              uniqueId: response.uniqueId
            }));

            console.log('New tokens after login:', {
              customer_token: localStorage.getItem('customer_token') ? 'EXISTS' : 'NOT_EXISTS',
              officer_token: localStorage.getItem('officer_token') ? 'EXISTS' : 'NOT_EXISTS'
            });

            this.snackBar.open('Login successful!', 'Close', { duration: 3000 });

            console.log('Attempting to navigate to /officer/dashboard...');
            this.router.navigate(['/officer/dashboard']).then(
              (result) => {
                console.log('Navigation result:', result);
                if (result) {
                  console.log('Successfully navigated to officer dashboard');
                } else {
                  console.log('Navigation failed - result is false');
                }
              },
              (error) => {
                console.error('Navigation error:', error);
              }
            );
          } else {
            console.log('Response indicates failure, showing error message');
            this.snackBar.open(response.message || 'Login failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Officer login error:', error);
          
          if (error.error && error.error.errors) {
            this.handleBackendValidationErrors(this.officerLoginForm, error.error.errors);
          } else {
            let errorMessage = 'Login failed. Please try again.';
            
            if (error.error && error.error.message) {
              errorMessage = error.error.message;
            } else if (error.status === 401) {
              errorMessage = 'Authentication failed. Please check your Officer ID and password.';
            } else if (error.status === 404) {
              errorMessage = 'Officer ID not found. Please check your ID or register first.';
            } else if (error.status === 400) {
              errorMessage = 'Invalid Officer ID or password. Please check your credentials.';
            }
            
            this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
          }
        }
      });
    } else {
      this.markFormGroupTouched(this.officerLoginForm);
    }
  }

  private handleBackendValidationErrors(form: FormGroup, errors: any) {
    Object.keys(form.controls).forEach(key => {
      const control = form.get(key);
      if (control) {
        control.setErrors(null);
      }
    });

    Object.keys(errors).forEach(fieldName => {
      const control = form.get(fieldName);
      if (control) {
        control.setErrors({ [fieldName]: errors[fieldName] });
        control.markAsTouched();
      }
    });

    this.snackBar.open('Please correct the validation errors below', 'Close', { duration: 5000 });
  }

  private markFormGroupTouched(form: FormGroup) {
    Object.keys(form.controls).forEach(key => {
      const control = form.get(key);
      if (control) {
        control.markAsTouched();
      }
    });
  }
} 