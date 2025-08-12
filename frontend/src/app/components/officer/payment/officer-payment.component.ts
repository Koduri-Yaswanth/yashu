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

          <!-- Demo Cards Section -->
          <div class="demo-cards-section">
            <h3>Demo Cards</h3>
            <div class="demo-cards-grid">
              <div class="demo-card" (click)="fillDemoCard('success')">
                <div class="demo-card-header">
                  <mat-icon>credit_card</mat-icon>
                  <span>Success Card</span>
                </div>
                <div class="demo-card-number">4242 4242 4242 4242</div>
                <div class="demo-card-details">
                  <span>MM/YY: 12/25</span>
                  <span>CVV: 123</span>
                </div>
              </div>
              
              <div class="demo-card" (click)="fillDemoCard('error')">
                <div class="demo-card-header">
                  <mat-icon>error</mat-icon>
                  <span>Error Card</span>
                </div>
                <div class="demo-card-number">4000 0000 0000 0002</div>
                <div class="demo-card-details">
                  <span>MM/YY: 12/25</span>
                  <span>CVV: 123</span>
                </div>
              </div>
            </div>
          </div>

          <form [formGroup]="paymentForm" (ngSubmit)="processPayment()" class="payment-form">
            <div class="form-section">
              <h3>Card Information</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Card Number</mat-label>
                  <input matInput formControlName="cardNumber"
                         maxlength="19" (input)="formatCardNumber($event)">
                  <mat-error *ngIf="paymentForm.get('cardNumber')?.hasError('required')">
                    Card number is required
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('cardNumber')?.hasError('invalidCard')">
                    Please enter a valid card number
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('cardNumber')?.hasError('pattern')">
                    Please enter a valid card number format
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Expiry Date</mat-label>
                  <input matInput formControlName="expiryDate" maxlength="5">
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
                         maxlength="4">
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
                  <input matInput formControlName="cardholderName">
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
                  <textarea matInput formControlName="billingAddress" rows="3"></textarea>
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
              
              <div class="payment-note">
                <p>After successful payment, you'll be redirected to view and download the invoice.</p>
              </div>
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

    .summary-item strong {
      color: #ff6b35;
      font-weight: 600;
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

    .payment-actions h3 {
      color: #ffffff;
      margin-bottom: 16px;
      font-size: 1.2rem;
      font-weight: 600;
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
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.2);
      width: 100%;
      max-width: 300px;
      justify-content: center;
    }

    .pay-button:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
    }

    .pay-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .payment-note {
      margin-top: 20px;
      text-align: center;
      padding: 16px;
      background: rgba(255, 107, 53, 0.1);
      border: 1px solid rgba(255, 107, 53, 0.2);
      border-radius: 8px;
    }

    .payment-note p {
      margin: 0;
      color: #ff6b35;
      font-size: 0.9rem;
      font-weight: 500;
    }

    mat-form-field {
      width: 100%;
    }

    /* Ensure input text color is white */
    mat-form-field ::ng-deep .mat-mdc-input-element {
      color: #ffffff !important;
      -webkit-text-fill-color: #ffffff !important;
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

    /* Ensure textarea text color is white */
    mat-form-field ::ng-deep textarea.mat-mdc-input-element {
      color: #ffffff !important;
      -webkit-text-fill-color: #ffffff !important;
    }

    /* Ensure select dropdown text color is white */
    mat-form-field ::ng-deep .mat-mdc-select-value {
      color: #ffffff !important;
      -webkit-text-fill-color: #ffffff !important;
    }

    mat-form-field ::ng-deep .mat-mdc-form-field-error {
      color: #ff6b6b;
      font-size: 0.85rem;
      margin-top: 8px;
      font-weight: 500;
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

    /* Demo Cards Styles */
    .demo-cards-section {
      margin: 30px 0;
      padding: 20px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .demo-cards-section h3 {
      color: #ffffff;
      margin-bottom: 20px;
      font-size: 1.3rem;
      font-weight: 600;
      text-align: center;
    }

    .demo-cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }

    .demo-card {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: 16px;
      padding: 20px;
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .demo-card:hover {
      transform: translateY(-4px);
      border-color: #ff6b35;
      box-shadow: 0 12px 32px rgba(255, 107, 53, 0.3);
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.08) 100%);
    }

    .demo-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%);
      transform: translateX(-100%);
      transition: transform 0.6s ease;
    }

    .demo-card:hover::before {
      transform: translateX(100%);
    }

    .demo-card-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
      color: #ffffff;
    }

    .demo-card-header mat-icon {
      font-size: 24px;
      width: 24px;
      height: 24px;
      color: #ff6b35;
    }

    .demo-card-header span {
      font-weight: 600;
      font-size: 1.1rem;
    }

    .demo-card-number {
      font-family: 'Courier New', monospace;
      font-size: 1.2rem;
      font-weight: 600;
      color: #ffffff;
      margin-bottom: 12px;
      letter-spacing: 2px;
      text-align: center;
      background: rgba(255, 255, 255, 0.1);
      padding: 8px 12px;
      border-radius: 8px;
    }

    .demo-card-details {
      display: flex;
      justify-content: space-between;
      color: #a0a0a0;
      font-size: 0.9rem;
      font-weight: 500;
    }

    .demo-card-details span {
      background: rgba(255, 255, 255, 0.1);
      padding: 4px 8px;
      border-radius: 6px;
    }

    @media (max-width: 768px) {
      .demo-cards-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class OfficerPaymentComponent implements OnInit {
  paymentForm: FormGroup;
  isLoading = false;
  bookingId: string = '';
  amount: number = 0;
  bookingDetails: any = null;
  showCVV = false;

  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.paymentForm = this.fb.group({
      cardNumber: ['', [Validators.required, this.cardNumberValidator()]],
      cardholderName: ['', [Validators.required, Validators.minLength(2)]],
      expiryDate: ['', [Validators.required, this.expiryDateValidator()]],
      cvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]]
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      console.log('=== Officer Payment Component ===');
      console.log('Received query params:', params);
      console.log('bookingId param:', params['bookingId']);
      console.log('amount param:', params['amount']);
      
      this.bookingId = params['bookingId'];
      this.amount = params['amount'];
      
      console.log('Set bookingId to:', this.bookingId);
      console.log('Set amount to:', this.amount);
      
      this.bookingDetails = {
        bookingId: this.bookingId,
        totalAmount: this.amount,
        customerName: 'Customer'
      };
      
      console.log('Set bookingDetails to:', this.bookingDetails);
    });
  }

  fetchBookingDetails() {
    // This method can be implemented later if needed
    // For now, we use the basic details from query params
  }

  formatCardNumber(event: any) {
    let value = event.target.value.replace(/\s/g, '');
    value = value.replace(/\D/g, '');
    
    const formattedValue = value.replace(/(\d{4})/g, '$1 ').trim();
    event.target.value = formattedValue;
    
    this.paymentForm.patchValue({ cardNumber: formattedValue });
  }

  toggleCVVVisibility() {
    this.showCVV = !this.showCVV;
  }

  fillDemoCard(type: 'success' | 'error') {
    if (type === 'success') {
      this.paymentForm.patchValue({
        cardNumber: '4242 4242 4242 4242',
        cardholderName: 'Demo User',
        expiryDate: '12/25',
        cvv: '123',
        billingAddress: '123 Demo Street, Demo City, 12345'
      });
    } else {
      this.paymentForm.patchValue({
        cardNumber: '4000 0000 0000 0002',
        cardholderName: 'Demo User',
        expiryDate: '12/25',
        cvv: '123',
        billingAddress: '123 Demo Street, Demo City, 12345'
      });
    }
  }

  cardNumberValidator() {
    return (control: any) => {
      const value = control.value?.replace(/\s/g, '') || '';
      
      if (value === '4000000000000002') {
        return { invalidCard: true };
      }
      
      if (value === '4000000000009995') {
        return null;
      }
      
      if (value.length < 13 || value.length > 19) {
        return { invalidLength: true };
      }
      
      let sum = 0;
      let isEven = false;
      
      for (let i = value.length - 1; i >= 0; i--) {
        let digit = parseInt(value[i]);
        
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

  expiryDateValidator() {
    return (control: any) => {
      const value = control.value;
      if (!value) return null;
      
      const [month, year] = value.split('/');
      if (!month || !year) return { invalidFormat: true };
      
      const currentDate = new Date();
      const currentYear = currentDate.getFullYear() % 100;
      const currentMonth = currentDate.getMonth() + 1;
      
      const inputMonth = parseInt(month);
      const inputYear = parseInt(year);
      
      if (inputMonth < 1 || inputMonth > 12) {
        return { invalidMonth: true };
      }
      
      if (inputYear < currentYear || (inputYear === currentYear && inputMonth < currentMonth)) {
        return { expired: true };
      }
      
      return null;
    };
  }

  hasFieldError(fieldName: string): boolean {
    const field = this.paymentForm.get(fieldName);
    if (!field) return false;
    
    // Show errors when field is invalid AND (touched OR form is submitted)
    return field.invalid && (field.touched || field.dirty);
  }

  processPayment() {
    if (this.paymentForm.valid) {
      this.isLoading = true;
      const formData = this.paymentForm.value;
      
      const cardNumber = formData.cardNumber.replace(/\s/g, '');
      
      if (cardNumber === '4000000000000002') {
        setTimeout(() => {
          this.isLoading = false;
          this.snackBar.open('Payment failed. Please try a different card.', 'Close', { duration: 3000 });
        }, 1000);
        return;
      }
      
      if (cardNumber === '4000000000009995') {
        setTimeout(() => {
          this.isLoading = false;
          this.snackBar.open('Payment successful!', 'Close', { duration: 3000 });
          this.router.navigate(['/officer/payment-success'], {
            queryParams: { 
              bookingId: this.bookingId,
              amount: this.amount,
              paymentId: 'DEMO_' + Date.now()
            }
          });
        }, 1000);
        return;
      }
      
      const paymentData = {
        bookingId: this.bookingId,
        amount: this.amount,
        cardNumber: cardNumber,
        cardholderName: formData.cardholderName,
        expiryDate: formData.expiryDate,
        cvv: formData.cvv
      };

      console.log('=== Payment Request Data ===');
      console.log('Sending payment data:', paymentData);
      console.log('bookingId being sent:', this.bookingId);
      console.log('amount being sent:', this.amount);

      this.paymentService.processPayment(paymentData).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.snackBar.open('Payment successful!', 'Close', { duration: 3000 });
            this.router.navigate(['/officer/payment-success'], {
              queryParams: { 
                bookingId: this.bookingId,
                amount: this.amount,
                paymentId: response.payment?.paymentId
              }
            });
          } else {
            this.snackBar.open(response.message || 'Payment failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.snackBar.open('Payment failed. Please try again.', 'Close', { duration: 3000 });
        }
      });
    } else {
      this.markFormGroupTouched(this.paymentForm);
      // Force validation update to ensure errors are displayed
      this.triggerValidation();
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

  private triggerValidation() {
    Object.keys(this.paymentForm.controls).forEach(key => {
      const control = this.paymentForm.get(key);
      if (control) {
        control.updateValueAndValidity();
      }
    });
  }
} 