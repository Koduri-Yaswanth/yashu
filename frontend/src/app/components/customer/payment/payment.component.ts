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
  selector: 'app-payment',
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
    <app-navbar type="customer" theme="customer"></app-navbar>

    <div class="payment-container">
      <div class="payment-content">
        <div class="payment-header">
          <h1 class="payment-title">Payment Details</h1>
          <p class="payment-subtitle">Complete your booking payment</p>
        </div>

        <mat-card class="payment-card">
          <mat-card-header>
            <mat-card-title>Payment Details</mat-card-title>
            <mat-card-subtitle>Complete your booking payment</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
            <div class="booking-summary" *ngIf="bookingDetails">
              <h3>Booking Summary</h3>
              <div class="summary-grid">
                <div class="summary-item">
                  <strong>Booking ID:</strong> <span>{{ bookingDetails.bookingId }}</span>
                </div>
                <div class="summary-item">
                  <strong>Amount:</strong> <span>₹{{ bookingDetails.totalAmount }}</span>
                </div>
                <div class="summary-item">
                  <strong>Delivery Type:</strong> <span>{{ bookingDetails.deliveryType }}</span>
                </div>
                <div class="summary-item">
                  <strong>Parcel Weight:</strong> <span>{{ bookingDetails.parcelWeight }}</span>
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
                  <div class="form-field-container">
                    <label class="field-label">Card Number</label>
                    <mat-form-field appearance="outline" class="full-width" [class.mat-form-field-invalid]="hasFieldError('cardNumber')">
                      <input matInput formControlName="cardNumber" placeholder="1234 5678 9012 3456"
                             maxlength="19" (input)="formatCardNumber($event)" (blur)="onFieldBlur('cardNumber')">
                      <mat-error *ngIf="hasFieldError('cardNumber')">{{ getFieldErrorMessage('cardNumber') }}</mat-error>
                    </mat-form-field>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Expiry Date</label>
                    <mat-form-field appearance="outline" class="half-width" [class.mat-form-field-invalid]="hasFieldError('expiryDate')">
                      <input matInput formControlName="expiryDate" placeholder="MM/YY" maxlength="5" (blur)="onFieldBlur('expiryDate')">
                      <mat-error *ngIf="hasFieldError('expiryDate')">{{ getFieldErrorMessage('expiryDate') }}</mat-error>
                    </mat-form-field>
                  </div>

                  <div class="form-field-container">
                    <label class="field-label">CVV</label>
                    <mat-form-field appearance="outline" class="half-width" [class.mat-form-field-invalid]="hasFieldError('cvv')">
                      <input matInput [type]="showCVV ? 'text' : 'password'" formControlName="cvv" 
                             placeholder="123" maxlength="4" (blur)="onFieldBlur('cvv')">
                      <button mat-icon-button matSuffix (click)="toggleCVVVisibility()" 
                              [attr.aria-label]="'Hide CVV'" [attr.aria-pressed]="showCVV">
                        <mat-icon>{{ showCVV ? 'visibility_off' : 'visibility' }}</mat-icon>
                      </button>
                      <mat-error *ngIf="hasFieldError('cvv')">{{ getFieldErrorMessage('cvv') }}</mat-error>
                    </mat-form-field>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Cardholder Name</label>
                    <mat-form-field appearance="outline" class="full-width" [class.mat-form-field-invalid]="hasFieldError('cardholderName')">
                      <input matInput formControlName="cardholderName" placeholder="Enter cardholder name" (blur)="onFieldBlur('cardholderName')">
                      <mat-error *ngIf="hasFieldError('cardholderName')">{{ getFieldErrorMessage('cardholderName') }}</mat-error>
                    </mat-form-field>
                  </div>
                </div>
              </div>

              <div class="form-section">
                <h3>Billing Address</h3>
                <div class="form-row">
                  <div class="form-field-container">
                    <label class="field-label">Billing Address</label>
                    <mat-form-field appearance="outline" class="full-width" [class.mat-form-field-invalid]="hasFieldError('billingAddress')">
                      <textarea matInput formControlName="billingAddress" rows="3" 
                               placeholder="Enter billing address" (blur)="onFieldBlur('billingAddress')"></textarea>
                      <mat-error *ngIf="hasFieldError('billingAddress')">{{ getFieldErrorMessage('billingAddress') }}</mat-error>
                    </mat-form-field>
                  </div>
                </div>
              </div>

              <div class="payment-actions">
                <button mat-raised-button type="submit" 
                        [disabled]="paymentForm.invalid || isLoading"
                        class="pay-button">
                  <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                  <span *ngIf="!isLoading">Pay ₹{{ bookingDetails?.totalAmount || 0 }}</span>
                </button>
              </div>
            </form>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .payment-container {
      min-height: 100vh;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      background: #000;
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
      background: radial-gradient(circle at 30% 20%, rgba(0, 188, 212, 0.05) 0%, transparent 50%),
                  radial-gradient(circle at 70% 80%, rgba(255, 107, 53, 0.05) 0%, transparent 50%);
      pointer-events: none;
    }

    .payment-content {
      width: 100%;
      max-width: 1000px;
      position: relative;
      z-index: 2;
    }

    .payment-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .payment-title {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .payment-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .payment-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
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
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 30px;
    }

    .booking-summary h3 {
      color: #00bcd4;
      margin-bottom: 16px;
      font-size: 1.3rem;
      font-weight: 700;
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

    .summary-item strong {
      color: #00bcd4;
      font-size: 0.9rem;
    }

    .summary-item span {
      color: #ffffff;
      font-weight: 600;
    }

    /* Demo Cards Section */
    .demo-cards-section {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 30px;
    }

    .demo-cards-section h3 {
      color: #00bcd4;
      margin-bottom: 20px;
      font-size: 1.3rem;
      font-weight: 700;
    }

    .demo-cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
    }

    .demo-card {
      background: rgba(255, 255, 255, 0.08);
      border: 2px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      padding: 20px;
      cursor: pointer;
      transition: all 0.3s ease;
      backdrop-filter: blur(10px);
    }

    .demo-card:hover {
      border-color: rgba(0, 188, 212, 0.5);
      background: rgba(255, 255, 255, 0.12);
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
    }

    .demo-card-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
    }

    .demo-card-header mat-icon {
      color: #00bcd4;
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    .demo-card-header span {
      color: #ffffff;
      font-weight: 600;
      font-size: 1rem;
    }

    .demo-card-number {
      color: #ffffff;
      font-weight: 700;
      font-size: 1.1rem;
      margin-bottom: 8px;
      font-family: 'Courier New', monospace;
    }

    .demo-card-details {
      display: flex;
      justify-content: space-between;
      color: #a0a0a0;
      font-size: 0.9rem;
    }

    .payment-form {
      margin-top: 32px;
    }

    .form-section {
      margin-bottom: 32px;
    }

    .form-section h3 {
      color: #00bcd4;
      margin-bottom: 20px;
      font-size: 1.3rem;
      font-weight: 700;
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
      color: #ffffff !important;
      font-weight: 600;
      font-size: 1rem;
    }

    .full-width ::ng-deep .mat-mdc-input-element:focus,
    .half-width ::ng-deep .mat-mdc-input-element:focus {
      color: #ffffff !important;
    }

    .full-width ::ng-deep .mat-mdc-input-element:not(:placeholder-shown),
    .half-width ::ng-deep .mat-mdc-input-element:not(:placeholder-shown) {
      color: #ffffff !important;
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

    .full-width ::ng-deep .mat-mdc-form-field-error,
    .half-width ::ng-deep .mat-mdc-form-field-error {
      color: #ff6b6b;
      font-size: 0.85rem;
      margin-top: 8px;
      font-weight: 500;
    }

    .payment-actions {
      display: flex;
      justify-content: center;
      margin-top: 24px;
    }

    .payment-actions ::ng-deep .mat-mdc-raised-button {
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

    .payment-actions ::ng-deep .mat-mdc-raised-button:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(0, 188, 212, 0.4);
    }

    .payment-actions ::ng-deep .mat-mdc-raised-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    @media (max-width: 768px) {
      .payment-container {
        padding: 60px 20px 20px;
      }

      .payment-card {
        padding: 30px 20px;
      }

      .payment-title {
        font-size: 2rem;
      }

      .form-row {
        flex-direction: column;
        gap: 0;
      }

      .half-width {
        flex: none;
      }

      .demo-cards-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 480px) {
      .payment-title {
        font-size: 1.8rem;
      }

      .payment-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class PaymentComponent implements OnInit {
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
      cardNumber: ['', [Validators.required, this.cardNumberValidator()]],
      expiryDate: ['', [Validators.required, this.expiryDateValidator()]],
      cvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]],
      cardholderName: ['', [Validators.required, Validators.minLength(2)]],
      billingAddress: ['', [Validators.required, Validators.minLength(10)]]
    });

    // Add real-time validation
    this.paymentForm.valueChanges.subscribe(() => {
      this.triggerValidation();
    });
  }

  ngOnInit() {
    // Log current URL for debugging
    console.log('Current URL:', window.location.href);
    console.log('Current route:', this.route.snapshot.url);
    
    this.route.queryParams.subscribe(params => {
      console.log('Received query parameters:', params);
      
      const bookingId = params['bookingId'];
      const amount = params['amount'];
      const deliveryType = params['deliveryType'];
      const parcelWeight = params['parcelWeight'];
      
      // Check if we have essential parameters
      if (!bookingId && !amount) {
        console.error('Missing essential parameters: bookingId and amount');
        this.snackBar.open('Missing booking information. Please return to booking page.', 'Close', { duration: 5000 });
        return;
      }
      
      // Validate booking ID
      if (!bookingId || bookingId === 'N/A' || bookingId === '') {
        console.error('Invalid or missing booking ID:', bookingId);
        this.snackBar.open('Invalid booking ID. Please return to booking page.', 'Close', { duration: 5000 });
        return;
      }
      
      this.bookingDetails = {
        bookingId: bookingId,
        totalAmount: amount ? parseFloat(amount) : 250,
        receiverName: params['receiverName'] || 'Customer',
        receiverAddress: params['receiverAddress'] || 'Customer Address',
        receiverPin: params['receiverPin'] || '123456',
        receiverMobile: params['receiverMobile'] || '9876543210',
        parcelWeight: parcelWeight ? `${parcelWeight}g` : 'N/A',
        parcelContents: params['parcelContentsDescription'] || 'Package Contents',
        deliveryType: deliveryType || 'STANDARD',
        packingPreference: params['parcelPackingPreference'] || 'BASIC',
        pickupDate: params['pickupDate'] || '',
        pickupTime: params['pickupTime'] || '',
        dropoffDate: params['dropoffDate'] || '',
        dropoffTime: params['dropoffTime'] || ''
      };
      
      console.log('Booking details processed:', this.bookingDetails);
      console.log('Booking ID being used:', this.bookingDetails.bookingId);
    });
  }

  onPaymentTypeChange() {
    // Reset form when payment type changes
    this.paymentForm.patchValue({
      cardNumber: '',
      cardholderName: '',
      expiryDate: '',
      cvv: '',
      billingAddress: '' // Reset billing address as well
    });
  }

  formatCardNumber(event: any) {
    let cardNumber = event.target.value.replace(/\s/g, '');
    if (cardNumber.length > 16) {
      cardNumber = cardNumber.slice(0, 16);
    }
    
    // Add spaces for better readability (every 4 digits)
    const formattedCardNumber = cardNumber.replace(/(\d{4})(?=\d)/g, '$1 ');
    this.paymentForm.patchValue({ cardNumber: formattedCardNumber });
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
    if (this.paymentForm.valid) {
      this.isLoading = true;
      const paymentData = this.paymentForm.value;

      // Remove spaces from card number before sending to backend
      if (paymentData.cardNumber) {
        paymentData.cardNumber = paymentData.cardNumber.replace(/\s/g, '');
      }

      // Handle demo cards
      if (paymentData.cardNumber === '4000000000000002') {
        setTimeout(() => {
          this.isLoading = false;
          this.snackBar.open('Payment failed. Please try a different card.', 'Close', { duration: 3000 });
        }, 1000);
        return;
      }

            if (paymentData.cardNumber === '4242424242424242') {
        // For demo success card, still process through backend to update booking status
        // but show success message immediately for better UX
        this.snackBar.open('Processing demo payment...', 'Close', { duration: 2000 });
        
        // Continue with backend processing instead of returning early
        // This ensures the booking status gets updated to BOOKED
      }

      // Validate booking details before proceeding
      if (!this.bookingDetails?.bookingId || this.bookingDetails.bookingId === 'N/A') {
        this.snackBar.open('Invalid booking ID. Please return to booking page.', 'Close', { duration: 5000 });
        this.isLoading = false;
        return;
      }

      // Add booking details to payment data
      paymentData.bookingId = this.bookingDetails.bookingId;
      paymentData.amount = this.bookingDetails?.totalAmount;

      console.log('Processing payment with booking ID:', paymentData.bookingId);
      console.log('Full payment data:', paymentData);

      this.paymentService.processPayment(paymentData).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          if (response.success) {
            this.snackBar.open('Payment processed successfully!', 'Close', { duration: 3000 });
                        // Redirect to payment success page
            this.router.navigate(['/customer/payment-success'], {
              queryParams: { 
                bookingId: this.bookingDetails?.bookingId !== 'N/A' ? this.bookingDetails?.bookingId : '',
                paymentId: response.paymentId,
                amount: this.bookingDetails?.totalAmount,
                receiverName: this.bookingDetails?.receiverName,
                receiverAddress: this.bookingDetails?.receiverAddress,
                receiverPin: this.bookingDetails?.receiverPin,
                receiverMobile: this.bookingDetails?.receiverMobile,
                parcelWeight: this.bookingDetails?.parcelWeight,
                parcelContentsDescription: this.bookingDetails?.parcelContents,
                deliveryType: this.bookingDetails?.deliveryType,
                packingPreference: this.bookingDetails?.packingPreference,
                pickupDate: this.bookingDetails?.pickupDate,
                pickupTime: this.bookingDetails?.pickupTime,
                dropoffDate: this.bookingDetails?.dropoffDate,
                dropoffTime: this.bookingDetails?.dropoffTime
              }
            });
          } else {
            this.snackBar.open(response.message || 'Payment failed', 'Close', { duration: 3000 });
          }
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Payment error:', error);
          
          // Handle backend validation errors
          if (error.error && error.error.errors) {
            this.handleBackendValidationErrors(error.error.errors);
          } else {
            let errorMessage = 'Payment failed. Please try again.';
            if (error.error && error.error.message) {
              errorMessage = error.error.message;
            }
            
            this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
          }
        }
      });
    } else {
      this.markFormGroupTouched(this.paymentForm);
    }
  }

  private handleBackendValidationErrors(errors: any) {
    // Clear any existing errors first
    Object.keys(this.paymentForm.controls).forEach(key => {
      const control = this.paymentForm.get(key);
      if (control) {
        control.setErrors(null);
      }
    });

    // Set backend validation errors on form controls
    Object.keys(errors).forEach(fieldName => {
      const control = this.paymentForm.get(fieldName);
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
      if (control) {
        control.markAsTouched();
      }
    });
  }

  private triggerValidation() {
    Object.keys(this.paymentForm.controls).forEach(key => {
      const control = this.paymentForm.get(key);
      if (control) {
        control.updateValueAndValidity({ onlySelf: false, emitEvent: false });
      }
    });
  }

  hasFieldError(fieldName: string): boolean {
    const field = this.paymentForm.get(fieldName);
    if (!field) return false;
    
    // Show errors when field is invalid AND (touched OR form is submitted)
    return field.invalid && (field.touched || field.dirty);
  }

  getFieldErrorMessage(fieldName: string): string {
    const field = this.paymentForm.get(fieldName);
    if (!field || !field.errors) return '';
    
    // Check for all possible error types
    if (field.errors['required']) {
      return `${this.getFieldDisplayName(fieldName)} is required`;
    }
    if (field.errors['minlength']) {
      const minLength = field.errors['minlength'].requiredLength;
      return `${this.getFieldDisplayName(fieldName)} must be at least ${minLength} characters`;
    }
    if (field.errors['pattern']) {
      if (fieldName === 'cvv') {
        return 'CVV must be 3-4 digits';
      }
    }
    if (field.errors['invalidCard']) {
      return 'Please enter a valid card number';
    }
    if (field.errors['invalidExpiry']) {
      return 'Please enter a valid expiry date (MM/YY)';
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
      cardNumber: 'Card number',
      expiryDate: 'Expiry date',
      cvv: 'CVV',
      cardholderName: 'Cardholder name',
      billingAddress: 'Billing address'
    };
    return displayNames[fieldName] || fieldName;
  }

  onFieldBlur(fieldName: string) {
    const field = this.paymentForm.get(fieldName);
    if (field) {
      field.markAsTouched();
      field.updateValueAndValidity({ onlySelf: false, emitEvent: false });
    }
  }
} 