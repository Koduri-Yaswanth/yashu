import { Component } from '@angular/core';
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
                  <label class="field-label">Customer ID</label>
                  <mat-form-field appearance="outline" class="form-field">
                    <input matInput formControlName="email" type="text">
                    <mat-error *ngIf="customerLoginForm.get('email')?.hasError('required')">
                      Customer ID is required
                    </mat-error>
                  </mat-form-field>
                </div>

                <div class="form-field-container">
                  <label class="field-label">Password</label>
                  <mat-form-field appearance="outline" class="form-field">
                    <input matInput [type]="showCustomerPassword ? 'text' : 'password'" 
                           formControlName="password">
                    <button mat-icon-button matSuffix (click)="toggleCustomerPasswordVisibility()" 
                            [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showCustomerPassword">
                      <mat-icon>{{ showCustomerPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                    </button>
                    <mat-error *ngIf="customerLoginForm.get('password')?.hasError('required')">
                      Password is required
                    </mat-error>
                  </mat-form-field>
                </div>

                <button mat-raised-button type="submit" 
                        [disabled]="customerLoginForm.invalid || isLoading"
                        class="login-button customer-btn">
                  <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                  <span *ngIf="!isLoading">Customer Login</span>
                </button>
              </form>
            </mat-tab>

            <mat-tab label="Officer Login" class="officer-tab">
              <form [formGroup]="officerLoginForm" (ngSubmit)="officerLogin()" class="login-form">
                <div class="form-field-container">
                  <label class="field-label">Officer ID</label>
                  <mat-form-field appearance="outline" class="form-field">
                    <input matInput formControlName="email" type="text">
                    <mat-error *ngIf="officerLoginForm.get('email')?.hasError('required')">
                      Officer ID is required
                    </mat-error>
                  </mat-form-field>
                </div>

                <div class="form-field-container">
                  <label class="field-label">Password</label>
                  <mat-form-field appearance="outline" class="form-field">
                    <input matInput [type]="showOfficerPassword ? 'text' : 'password'" 
                           formControlName="password">
                    <button mat-icon-button matSuffix (click)="toggleOfficerPasswordVisibility()" 
                            [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showOfficerPassword">
                      <mat-icon>{{ showOfficerPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                    </button>
                    <mat-error *ngIf="officerLoginForm.get('password')?.hasError('required')">
                      Password is required
                    </mat-error>
                  </mat-form-field>
                </div>

                <button mat-raised-button type="submit" 
                        [disabled]="officerLoginForm.invalid || isLoading"
                        class="login-button officer-btn">
                  <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                  <span *ngIf="!isLoading">Officer Login</span>
                </button>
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

    .login-tabs ::ng-deep .mat-mdc-tab-label {
      color: #a0a0a0;
      font-weight: 500;
      font-size: 1rem;
    }

    .login-tabs ::ng-deep .mat-mdc-tab-label.mat-mdc-tab-label-active {
      color: #00bcd4;
    }

    /* Customer Login Tab - Cyan */
    .login-tabs ::ng-deep .mat-mdc-tab-label:nth-child(1) {
      color: #00bcd4;
    }

    .login-tabs ::ng-deep .mat-mdc-tab-label:nth-child(1).mat-mdc-tab-label-active {
      color: #00bcd4;
    }

    /* Officer Login Tab - Orange */
    .login-tabs ::ng-deep .mat-mdc-tab-label:nth-child(2) {
      color: #ff6b35;
    }

    .login-tabs ::ng-deep .mat-mdc-tab-label:nth-child(2).mat-mdc-tab-label-active {
      color: #ff6b35;
    }

    .login-tabs ::ng-deep .mat-mdc-ink-bar {
      background-color: #00bcd4;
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
export class LoginComponent {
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
      email: ['', Validators.required],
      password: ['', Validators.required]
    });

    this.officerLoginForm = this.fb.group({
      email: ['', Validators.required],
      password: ['', Validators.required]
    });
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
            // Store token and user info for customer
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

            // Redirect to customer dashboard
            this.router.navigate(['/customer/dashboard']);
          } else {
            this.snackBar.open(response.message || 'Login failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          
          let errorMessage = 'Login failed. Please try again.';
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }

  officerLogin() {
    if (this.officerLoginForm.valid) {
      this.isLoading = true;
      const loginData = this.officerLoginForm.value;

      this.authService.officerLogin(loginData).subscribe({
        next: (response) => {
          this.isLoading = false;

          if (response.success) {
            // Store token and user info for officer
            localStorage.setItem('officer_token', response.token ?? '');
            localStorage.setItem('officer_user', JSON.stringify({
              id: response.id,
              officerName: response.customerName, // Use officerName instead of customerName
              email: response.email,
              countryCode: response.countryCode,
              mobileNumber: response.mobileNumber,
              address: response.address,
              role: response.role,
              uniqueId: response.uniqueId,
              officerId: response.uniqueId // Add officerId for clarity
            }));

            this.snackBar.open('Login successful!', 'Close', { duration: 3000 });
            this.router.navigate(['/officer/dashboard']);
          } else {
            this.snackBar.open(response.message || 'Login failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          
          let errorMessage = 'Login failed. Please try again.';
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }
} 