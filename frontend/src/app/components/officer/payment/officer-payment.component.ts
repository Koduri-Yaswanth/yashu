import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { PaymentService } from '../../../services/payment.service';
import { AuthService } from '../../../services/auth.service';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-officer-payment',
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
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="officer" theme="officer"></app-navbar>

    <div class="payment-container">
      <mat-card class="payment-card">
        <mat-card-header>
          <mat-card-title>Payment Details (Officer)</mat-card-title>
          <mat-card-subtitle>Process payment for customer booking</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="booking-summary" *ngIf="bookingDetails">
            <h3>Booking Summary</h3>
            <div class="summary-grid">
              <div class="summary-item">
                <strong>Booking ID:</strong> {{ bookingDetails.bookingId }}
              </div>
              <div class="summary-item">
                <strong>Amount:</strong> ₹{{ bookingDetails.totalAmount }}
              </div>
              <div class="summary-item">
                <strong>Customer:</strong> {{ bookingDetails.customerName }}
              </div>
            </div>
          </div>

          <form [formGroup]="paymentForm" (ngSubmit)="processPayment()" class="payment-form">
            <div class="form-section">
              <h3>Card Information</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Card Number</mat-label>
                  <input matInput formControlName="cardNumber" placeholder="1234 5678 9012 3456"
                         maxlength="19" (input)="formatCardNumber($event)">
                  <mat-error *ngIf="paymentForm.get('cardNumber')?.hasError('required')">
                    Card number is required
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('cardNumber')?.hasError('invalidCard')">
                    Please enter a valid card number
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Expiry Date</mat-label>
                  <input matInput formControlName="expiryDate" placeholder="MM/YY" maxlength="5">
                  <mat-error *ngIf="paymentForm.get('expiryDate')?.hasError('required')">
                    Expiry date is required
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('expiryDate')?.hasError('invalidExpiry')">
                    Please enter a valid expiry date (MM/YY)
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>CVV</mat-label>
                  <input matInput [type]="showCVV ? 'text' : 'password'" formControlName="cvv" 
                         placeholder="123" maxlength="4">
                  <button mat-icon-button matSuffix (click)="toggleCVVVisibility()" 
                          [attr.aria-label]="'Hide CVV'" [attr.aria-pressed]="showCVV">
                    <mat-icon>{{ showCVV ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                  <mat-error *ngIf="paymentForm.get('cvv')?.hasError('required')">
                    CVV is required
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('cvv')?.hasError('pattern')">
                    CVV must be 3-4 digits
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Cardholder Name</mat-label>
                  <input matInput formControlName="cardholderName" placeholder="Enter cardholder name">
                  <mat-error *ngIf="paymentForm.get('cardholderName')?.hasError('required')">
                    Cardholder name is required
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <div class="form-section">
              <h3>Billing Address</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Billing Address</mat-label>
                  <textarea matInput formControlName="billingAddress" rows="3" 
                           placeholder="Enter billing address"></textarea>
                  <mat-error *ngIf="paymentForm.get('billingAddress')?.hasError('required')">
                    Billing address is required
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <div class="payment-actions">
              <button mat-raised-button type="submit" 
                      [disabled]="paymentForm.invalid || isLoading"
                      class="pay-button">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Process Payment ₹{{ bookingDetails?.totalAmount || 0 }}</span>
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .payment-container {
      min-height: 100vh;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .payment-container::before {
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

    .payment-card {
      width: 100%;
      max-width: 800px;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      position: relative;
      z-index: 2;
    }

    .payment-card ::ng-deep .mat-mdc-card-header {
      margin-bottom: 30px;
    }

    .payment-card ::ng-deep .mat-mdc-card-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .payment-card ::ng-deep .mat-mdc-card-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .booking-summary {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 107, 53, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 30px;
    }

    .booking-summary h3 {
      margin: 0 0 20px 0;
      color: #ff6b35;
      font-size: 1.3rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
    }

    .summary-item {
      padding: 16px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #ffffff;
      transition: all 0.3s ease;
    }

    .summary-item:hover {
      background: rgba(255, 255, 255, 0.08);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .payment-form {
      margin-top: 20px;
    }

    .form-section {
      margin-bottom: 40px;
      padding: 24px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 107, 53, 0.1);
      border-radius: 12px;
    }

    .form-section h3 {
      margin: 0 0 20px 0;
      color: #ff6b35;
      font-size: 1.3rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .form-row {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }

    .full-width {
      width: 100%;
    }

    .half-width {
      flex: 1;
    }

    .payment-actions {
      display: flex;
      justify-content: center;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .pay-button {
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
      width: 100%;
      max-width: 300px;
      justify-content: center;
    }

    .pay-button:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(255, 107, 53, 0.4);
    }

    .pay-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    mat-form-field {
      width: 100%;
    }

    mat-form-field ::ng-deep .mat-mdc-form-field {
      color: #fff;
    }

    mat-form-field ::ng-deep .mat-mdc-text-field-wrapper {
      background: rgba(255, 255, 255, 0.15);
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    mat-form-field ::ng-deep .mat-mdc-text-field-wrapper:hover {
      border-color: rgba(255, 107, 53, 0.7);
      background: rgba(255, 255, 255, 0.2);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    mat-form-field ::ng-deep .mat-mdc-text-field-wrapper.mdc-text-field--focused {
      border-color: #ff6b35;
      background: rgba(255, 255, 255, 0.25);
      box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.2);
    }

    mat-form-field ::ng-deep .mat-mdc-input-element {
      color: #ffffff;
      font-weight: 600;
      font-size: 1rem;
    }

    mat-form-field ::ng-deep .mat-mdc-input-element::placeholder {
      color: rgba(255, 255, 255, 0.8);
      opacity: 1;
      font-style: italic;
      font-weight: 500;
    }

    mat-form-field ::ng-deep .mat-mdc-form-field-label {
      color: #a0a0a0;
    }

    mat-form-field ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-label {
      color: #ff6b35;
    }

    mat-form-field ::ng-deep .mat-mdc-form-field-outline {
      color: rgba(255, 255, 255, 0.2);
    }

    mat-form-field ::ng-deep .mat-mdc-form-field-outline-thick {
      color: #ff6b35;
    }

    mat-form-field ::ng-deep .mat-mdc-form-field-error {
      color: #ff6b6b;
      font-size: 0.85rem;
      margin-top: 8px;
      font-weight: 500;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    }

    @media (max-width: 768px) {
      .payment-container {
        padding: 60px 20px 20px;
      }

      .payment-card {
        padding: 30px 20px;
      }

      .form-row {
        flex-direction: column;
      }
      
      .half-width {
        width: 100%;
      }

      .summary-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 480px) {
      .payment-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class OfficerPaymentComponent implements OnInit {
  paymentForm: FormGroup;
  isLoading = false;
  bookingDetails: any = null;
  showCVV = false; // New property to control CVV visibility

  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.paymentForm = this.fb.group({
      cardNumber: ['', [Validators.required, Validators.pattern('^[0-9 ]{16,19}$'), this.cardNumberValidator()]],
      cardholderName: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      expiryDate: ['', [Validators.required, Validators.pattern('^(0[1-9]|1[0-2])/([0-9]{2})$'), this.expiryDateValidator()]],
      cvv: ['', [Validators.required, Validators.pattern('^[0-9]{3,4}$')]],
      billingAddress: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const bookingId = params['bookingId'];
      const amount = params['amount'];
      const customerName = params['customerName'];
      
      if (bookingId && amount) {
        this.bookingDetails = {
          bookingId: bookingId,
          totalAmount: amount,
          customerName: customerName || 'Demo Customer'
        };
      } else {
        this.snackBar.open('Invalid booking information', 'Close', { duration: 3000 });
        this.router.navigate(['/officer/dashboard']);
      }
    });
  }

  formatCardNumber(event: any) {
    let cardNumber = event.target.value.replace(/\s/g, '');
    if (cardNumber.length > 16) {
      cardNumber = cardNumber.slice(0, 16);
    }
    this.paymentForm.get('cardNumber')?.setValue(cardNumber);
  }

  toggleCVVVisibility() {
    this.showCVV = !this.showCVV;
  }

  // Custom validator for card number
  cardNumberValidator() {
    return (control: any) => {
      if (!control.value) return null;
      
      const cardNumber = control.value.replace(/\s/g, '');
      
      // Check if it's an error demo card
      if (cardNumber === '4000000000000002') {
        return { invalidCard: true }; // Error demo card
      }
      
      // Luhn algorithm for real card validation
      let sum = 0;
      let isEven = false;
      
      for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber.charAt(i));
        
        if (isEven) {
          digit *= 2;
          if (digit > 9) {
            digit -= 9;
          }
        }
        
        sum += digit;
        isEven = !isEven;
      }
      
      return sum % 10 === 0 ? null : { invalidCard: true };
    };
  }

  // Custom validator for expiry date
  expiryDateValidator() {
    return (control: any) => {
      if (!control.value) return null;
      
      const [month, year] = control.value.split('/');
      const currentDate = new Date();
      const currentYear = currentDate.getFullYear() % 100;
      const currentMonth = currentDate.getMonth() + 1;
      
      const expMonth = parseInt(month);
      const expYear = parseInt(year);
      
      if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
        return { invalidExpiry: true };
      }
      
      return null;
    };
  }

  processPayment() {
    if (this.paymentForm.valid && this.bookingDetails) {
      this.isLoading = true;
      
      const paymentRequest = {
        bookingId: this.bookingDetails.bookingId,
        amount: this.bookingDetails.totalAmount,
        cardNumber: this.paymentForm.get('cardNumber')?.value,
        cardholderName: this.paymentForm.get('cardholderName')?.value,
        expiryDate: this.paymentForm.get('expiryDate')?.value,
        cvv: this.paymentForm.get('cvv')?.value,
        billingAddress: this.paymentForm.get('billingAddress')?.value
      };

      // Check if it's an error demo card
      if (paymentRequest.cardNumber === '4000000000000002') {
        setTimeout(() => {
          this.isLoading = false;
          this.snackBar.open('Payment failed: Insufficient funds', 'Close', { duration: 3000 });
        }, 2000);
        return;
      }

      // Always use the real backend API for all payments
      this.paymentService.processPayment(paymentRequest).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.snackBar.open('Payment processed successfully!', 'Close', { duration: 3000 });
            
            // Add a small delay to ensure payment is saved before navigating
            setTimeout(() => {
              this.router.navigate(['/officer/payment-success'], {
                queryParams: { 
                  bookingId: this.bookingDetails.bookingId,
                  amount: this.bookingDetails.totalAmount,
                  paymentId: response.payment?.paymentId,
                  transactionId: response.payment?.transactionId
                }
              });
            }, 1000); // 1 second delay
          } else {
            this.snackBar.open(response.message || 'Payment failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Payment error:', error);
          this.snackBar.open('Payment failed. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }
} 