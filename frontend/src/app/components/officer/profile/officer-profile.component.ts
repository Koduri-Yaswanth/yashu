import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-officer-profile',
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
    MatExpansionModule,
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="officer" theme="officer"></app-navbar>

    <div class="profile-container">
      <div class="profile-content">
        <div class="profile-header">
          <h1 class="profile-title">Officer Profile</h1>
          <p class="profile-subtitle">View and update your profile information</p>
        </div>

        <mat-card class="profile-card">
          <mat-card-header>
            <mat-card-title>
              <mat-icon class="profile-icon">person</mat-icon>
              Officer Profile
            </mat-card-title>
            <mat-card-subtitle>View and update your profile information</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
            <!-- Profile Information -->
            <div class="profile-info" *ngIf="userInfo">
              <div class="section-title">
                <mat-icon>person</mat-icon>
                <span>Personal Information</span>
              </div>
              <div class="info-grid">
                <div class="info-item">
                  <strong>Officer ID:</strong> <span>{{ userInfo.uniqueId || userInfo.id }}</span>
                </div>
                <div class="info-item">
                  <strong>Name:</strong> <span>{{ userInfo.officerName || userInfo.customerName }}</span>
                </div>
                <div class="info-item">
                  <strong>Email:</strong> <span>{{ userInfo.email }}</span>
                </div>
                <div class="info-item">
                  <strong>Mobile:</strong> <span>{{ userInfo.countryCode }} {{ userInfo.mobileNumber }}</span>
                </div>
                <div class="info-item">
                  <strong>Address:</strong> <span>{{ userInfo.address }}</span>
                </div>
                <div class="info-item">
                  <strong>Role:</strong> <span>{{ userInfo.role }}</span>
                </div>
              </div>
            </div>

            <!-- Change Password Section -->
            <mat-expansion-panel class="password-panel">
              <mat-expansion-panel-header>
                <mat-panel-title>
                  <mat-icon>lock</mat-icon>
                  Change Password
                </mat-panel-title>
              </mat-expansion-panel-header>

              <form [formGroup]="passwordForm" (ngSubmit)="changePassword()">
                <div class="form-section">
                  <div class="form-field-container">
                    <label class="field-label">Current Password</label>
                    <mat-form-field appearance="outline" class="full-width" [class.mat-form-field-invalid]="passwordForm.get('currentPassword')?.invalid && passwordForm.get('currentPassword')?.touched">
                      <input matInput type="password" formControlName="currentPassword" placeholder="Enter current password">
                    </mat-form-field>
                    <div class="error-message" *ngIf="passwordForm.get('currentPassword')?.hasError('required') && passwordForm.get('currentPassword')?.touched">
                      Current password is required
                    </div>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">New Password</label>
                    <mat-form-field appearance="outline" class="full-width" [class.mat-form-field-invalid]="passwordForm.get('newPassword')?.invalid && passwordForm.get('newPassword')?.touched">
                      <input matInput type="password" formControlName="newPassword" placeholder="Enter new password">
                    </mat-form-field>
                    <div class="error-message" *ngIf="passwordForm.get('newPassword')?.hasError('required') && passwordForm.get('newPassword')?.touched">
                      New password is required
                    </div>
                    <div class="error-message" *ngIf="passwordForm.get('newPassword')?.hasError('minlength') && passwordForm.get('newPassword')?.touched">
                      Password must be at least 8 characters
                    </div>
                    <div class="error-message" *ngIf="passwordForm.get('newPassword')?.hasError('pattern') && passwordForm.get('newPassword')?.touched">
                      Password must contain at least one uppercase letter, one lowercase letter, and one number
                    </div>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">Confirm New Password</label>
                    <mat-form-field appearance="outline" class="full-width" [class.mat-form-field-invalid]="passwordForm.get('confirmPassword')?.invalid && passwordForm.get('confirmPassword')?.touched">
                      <input matInput type="password" formControlName="confirmPassword" placeholder="Confirm new password">
                    </mat-form-field>
                    <div class="error-message" *ngIf="passwordForm.get('confirmPassword')?.hasError('required') && passwordForm.get('confirmPassword')?.touched">
                      Confirm password is required
                    </div>
                    <div class="error-message" *ngIf="passwordForm.get('confirmPassword')?.hasError('passwordMismatch') && passwordForm.get('confirmPassword')?.touched">
                      Passwords do not match
                    </div>
                  </div>

                  <div class="form-actions">
                    <button mat-raised-button type="submit" 
                            [disabled]="passwordForm.invalid || isLoading"
                            class="btn-primary">
                      <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                      <span *ngIf="!isLoading">Update Password</span>
                    </button>
                  </div>
                </div>
              </form>
            </mat-expansion-panel>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .profile-container {
      min-height: 100vh;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .profile-container::before {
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

    .profile-content {
      width: 100%;
      max-width: 800px;
      position: relative;
      z-index: 2;
    }

    .profile-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .profile-title {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .profile-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .profile-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    .profile-card ::ng-deep .mat-mdc-card-header {
      margin-bottom: 30px;
    }

    .profile-card ::ng-deep .mat-mdc-card-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .profile-icon {
      color: #ff6b35;
      font-size: 2rem;
      width: 2rem;
      height: 2rem;
    }

    .profile-card ::ng-deep .mat-mdc-card-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .profile-info {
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

    .info-item strong {
      color: #ff6b35;
      font-size: 0.9rem;
      font-weight: 600;
    }

    .info-item span {
      color: #ffffff;
      font-weight: 600;
      font-size: 0.95rem;
    }

    .status-badge {
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
      color: #fff;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .password-panel {
      margin-top: 30px;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
    }

    .password-panel ::ng-deep .mat-expansion-panel-header {
      background: rgba(255, 107, 53, 0.1);
      border-radius: 12px 12px 0 0;
    }

    .password-panel ::ng-deep .mat-expansion-panel-header-title {
      color: #ff6b35;
      font-weight: 600;
      font-size: 1.1rem;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .password-panel ::ng-deep .mat-expansion-panel-header-title mat-icon {
      color: #ff6b35;
    }

    .password-panel ::ng-deep .mat-expansion-panel-body {
      padding: 24px;
    }

    .form-section {
      margin-bottom: 24px;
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

    .form-actions {
      display: flex;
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

    .full-width {
      width: 100%;
    }

    .full-width ::ng-deep .mat-mdc-form-field-subscript-wrapper {
      display: none !important;
    }

    .full-width ::ng-deep .mat-mdc-form-field-error {
      display: none !important;
    }

    .full-width ::ng-deep .mat-mdc-form-field-error-wrapper {
      display: none !important;
    }

    @media (max-width: 768px) {
      .profile-container {
        padding: 60px 20px 20px;
      }

      .profile-card {
        padding: 30px 20px;
      }

      .profile-title {
        font-size: 2rem;
      }

      .info-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }

      .form-actions {
        flex-direction: column;
        align-items: center;
      }
    }

    @media (max-width: 480px) {
      .profile-title {
        font-size: 1.8rem;
      }

      .profile-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class OfficerProfileComponent implements OnInit {
  userInfo: any = null;
  passwordForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {
    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/)
      ]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit() {
    this.loadUserInfo();
  }

  loadUserInfo() {
    this.userInfo = this.authService.getCurrentUserByRole('OFFICER');
    if (!this.userInfo) {
      this.router.navigate(['/login']);
    }
  }

  passwordMatchValidator(form: FormGroup) {
    const newPassword = form.get('newPassword');
    const confirmPassword = form.get('confirmPassword');
    
    if (newPassword && confirmPassword && newPassword.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    
    return null;
  }

  changePassword() {
    if (this.passwordForm.valid) {
      this.isLoading = true;
      const passwordData = this.passwordForm.value;

      console.log('Changing password...');

      this.authService.changePassword(passwordData).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.snackBar.open('Password updated successfully', 'Close', { duration: 3000 });
            this.passwordForm.reset();
          } else {
            this.snackBar.open(response.message || 'Failed to update password', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Error changing password:', error);
          this.snackBar.open('Failed to update password. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }
} 