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
  selector: 'app-customer-profile',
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
    <app-navbar type="customer" theme="customer"></app-navbar>

    <div class="profile-container">
      <mat-card class="profile-card">
        <mat-card-header>
          <mat-card-title>
            <mat-icon class="profile-icon">person</mat-icon>
            Customer Profile
          </mat-card-title>
          <mat-card-subtitle>View and update your profile information</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <!-- Profile Information -->
          <div class="profile-info" *ngIf="userInfo">
            <h3>Personal Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <strong>Customer ID:</strong> {{ userInfo.uniqueId || userInfo.id }}
              </div>
              <div class="info-item">
                <strong>Name:</strong> {{ userInfo.customerName }}
              </div>
              <div class="info-item">
                <strong>Email:</strong> {{ userInfo.email }}
              </div>
              <div class="info-item">
                <strong>Mobile:</strong> {{ userInfo.countryCode }} {{ userInfo.mobileNumber }}
              </div>
              <div class="info-item">
                <strong>Address:</strong> {{ userInfo.address }}
              </div>
              <div class="info-item">
                <strong>Role:</strong> {{ userInfo.role }}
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
               <div class="form-field-container">
                 <label class="field-label">Current Password</label>
                 <mat-form-field appearance="outline" class="full-width">
                   <input matInput type="password" formControlName="currentPassword">
                   <mat-error *ngIf="passwordForm.get('currentPassword')?.hasError('required')">
                     Current password is required
                   </mat-error>
                 </mat-form-field>
               </div>

               <div class="form-field-container">
                 <label class="field-label">New Password</label>
                 <mat-form-field appearance="outline" class="full-width">
                   <input matInput type="password" formControlName="newPassword">
                   <mat-error *ngIf="passwordForm.get('newPassword')?.hasError('required')">
                     New password is required
                   </mat-error>
                   <mat-error *ngIf="passwordForm.get('newPassword')?.hasError('minlength')">
                     Password must be at least 6 characters
                   </mat-error>
                   <mat-error *ngIf="passwordForm.get('newPassword')?.hasError('pattern')">
                     Password must contain uppercase, lowercase, number, and special character
                   </mat-error>
                 </mat-form-field>
               </div>

               <div class="form-field-container">
                 <label class="field-label">Confirm New Password</label>
                 <mat-form-field appearance="outline" class="full-width">
                   <input matInput type="password" formControlName="confirmPassword">
                   <mat-error *ngIf="passwordForm.get('confirmPassword')?.hasError('required')">
                     Confirm password is required
                   </mat-error>
                   <mat-error *ngIf="passwordForm.get('confirmPassword')?.hasError('passwordMismatch')">
                     Passwords do not match
                   </mat-error>
                 </mat-form-field>
               </div>

              <div class="form-actions">
                <button mat-raised-button color="primary" 
                        type="submit" 
                        [disabled]="passwordForm.invalid || isLoading">
                  <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                  <span *ngIf="!isLoading">Update Password</span>
                </button>
              </div>
            </form>
          </mat-expansion-panel>
        </mat-card-content>
      </mat-card>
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
      background: radial-gradient(circle at 30% 20%, rgba(0, 188, 212, 0.05) 0%, transparent 50%),
                  radial-gradient(circle at 70% 80%, rgba(255, 107, 53, 0.05) 0%, transparent 50%);
      pointer-events: none;
    }

    .profile-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      max-width: 800px;
      width: 100%;
      position: relative;
      z-index: 2;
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

    .profile-card ::ng-deep .mat-mdc-card-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .profile-icon {
      color: #00bcd4;
      font-size: 2rem;
      width: 2rem;
      height: 2rem;
    }

    .profile-info {
      margin-bottom: 30px;
    }

    .profile-info h3 {
      color: #00bcd4;
      margin-bottom: 20px;
      font-size: 1.3rem;
      font-weight: 700;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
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
      border-color: rgba(0, 188, 212, 0.3);
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
    }

    .info-item strong {
      color: #e0e0e0;
      font-size: 0.9rem;
      font-weight: 600;
    }

    .info-item span {
      color: #ffffff;
      font-weight: 600;
    }

    .password-panel {
      margin-top: 30px;
    }

    .password-panel ::ng-deep .mat-mdc-expansion-panel {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      backdrop-filter: blur(10px);
    }

    .password-panel ::ng-deep .mat-mdc-expansion-panel-header {
      color: #00bcd4;
      font-weight: 600;
      font-size: 1.1rem;
    }

    .password-panel ::ng-deep .mat-mdc-expansion-panel-header-title {
      color: #00bcd4;
      font-weight: 600;
      font-size: 1.1rem;
    }

    .password-panel ::ng-deep .mat-mdc-expansion-panel-header-description {
      color: #a0a0a0;
    }

    .password-panel ::ng-deep .mat-mdc-expansion-panel-body {
      padding: 24px;
    }

    .password-panel ::ng-deep .mat-icon {
      color: #00bcd4;
      margin-right: 8px;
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

     .full-width {
       width: 100%;
     }

     .full-width ::ng-deep .mat-mdc-form-field {
       color: #fff;
     }

     /* Hide the default mat-label since we're using custom labels */
     .full-width ::ng-deep .mat-mdc-form-field-label {
       display: none !important;
     }

     .full-width ::ng-deep .mat-mdc-text-field-wrapper {
       background: rgba(255, 255, 255, 0.08);
       border: 2px solid rgba(255, 255, 255, 0.2);
       border-radius: 12px;
       box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
     }

     .full-width ::ng-deep .mat-mdc-text-field-wrapper:hover {
       border-color: rgba(0, 188, 212, 0.5);
       background: rgba(255, 255, 255, 0.12);
       box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
     }

     .full-width ::ng-deep .mat-mdc-text-field-wrapper.mdc-text-field--focused {
       border-color: #00bcd4;
       background: rgba(255, 255, 255, 0.15);
       box-shadow: 0 0 0 3px rgba(0, 188, 212, 0.2);
     }

     .full-width ::ng-deep .mat-mdc-input-element {
       color: #ffffff;
       font-weight: 600;
       font-size: 1rem;
     }

     .full-width ::ng-deep .mat-mdc-input-element::placeholder {
       color: rgba(255, 255, 255, 0.8);
       opacity: 1;
       font-style: italic;
       font-weight: 500;
     }

     .full-width ::ng-deep .mat-mdc-form-field-outline {
       color: rgba(255, 255, 255, 0.2);
     }

     .full-width ::ng-deep .mat-mdc-form-field-outline-thick {
       color: #00bcd4;
     }

     .full-width ::ng-deep .mat-mdc-form-field-error {
       color: #ff6b6b;
       font-size: 0.85rem;
       margin-top: 8px;
       font-weight: 500;
       text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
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
      .profile-container {
        padding: 60px 20px 20px;
      }

      .profile-card {
        padding: 30px 20px;
      }

      .profile-card ::ng-deep .mat-mdc-card-title {
        font-size: 2rem;
      }

      .info-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 480px) {
      .profile-card ::ng-deep .mat-mdc-card-title {
        font-size: 1.8rem;
      }

      .profile-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class CustomerProfileComponent implements OnInit {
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
    this.userInfo = this.authService.getCurrentUserByRole('CUSTOMER');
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