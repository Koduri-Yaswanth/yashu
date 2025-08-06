import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { FeedbackService } from '../../../services/feedback.service';
import { FeedbackResponse } from '../../../models/feedback.model';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-feedback',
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
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="customer" theme="customer"></app-navbar>

    <div class="feedback-container">
      <mat-card class="feedback-card">
        <mat-card-header>
          <mat-card-title>Add Feedback</mat-card-title>
          <mat-card-subtitle>Share your experience with our service</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="feedbackForm" (ngSubmit)="submitFeedback()">
            <div class="form-field-container">
              <label class="field-label">Booking ID</label>
              <mat-form-field appearance="outline" class="full-width">
                <input matInput formControlName="bookingId">
                <mat-error *ngIf="feedbackForm.get('bookingId')?.hasError('required')">
                  Booking ID is required
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-field-container">
              <label class="field-label">Feedback Description</label>
              <mat-form-field appearance="outline" class="full-width">
                <textarea matInput formControlName="description" 
                          rows="4"></textarea>
                <mat-error *ngIf="feedbackForm.get('description')?.hasError('required')">
                  Feedback description is required
                </mat-error>
                <mat-error *ngIf="feedbackForm.get('description')?.hasError('minlength')">
                  Feedback description must be at least 10 characters
                </mat-error>
                <mat-error *ngIf="feedbackForm.get('description')?.hasError('maxlength')">
                  Feedback description cannot exceed 500 characters
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-field-container">
              <label class="field-label">Rating</label>
              <mat-form-field appearance="outline" class="full-width">
                <mat-select formControlName="rating">
                  <mat-option value="1">1 Star</mat-option>
                  <mat-option value="2">2 Stars</mat-option>
                  <mat-option value="3">3 Stars</mat-option>
                  <mat-option value="4">4 Stars</mat-option>
                  <mat-option value="5">5 Stars</mat-option>
                </mat-select>
                <mat-error *ngIf="feedbackForm.get('rating')?.hasError('required')">
                  Rating is required
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="feedbackForm.invalid || isLoading">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Submit Feedback</span>
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .feedback-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .feedback-container::before {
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

    .feedback-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      width: 100%;
      max-width: 600px;
      position: relative;
      z-index: 2;
    }

    .feedback-card ::ng-deep .mat-mdc-card-header {
      margin-bottom: 30px;
    }

    .feedback-card ::ng-deep .mat-mdc-card-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .feedback-card ::ng-deep .mat-mdc-card-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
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
      background: rgba(255, 255, 255, 0.15);
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .full-width ::ng-deep .mat-mdc-text-field-wrapper:hover {
      border-color: rgba(0, 188, 212, 0.7);
      background: rgba(255, 255, 255, 0.2);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    .full-width ::ng-deep .mat-mdc-text-field-wrapper.mdc-text-field--focused {
      border-color: #00bcd4;
      background: rgba(255, 255, 255, 0.25);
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

    .full-width ::ng-deep .mat-mdc-form-field-subscript-wrapper {
      display: none;
    }

    /* Enhanced select field styling */
    .full-width ::ng-deep .mat-mdc-select {
      color: #ffffff;
      font-weight: 600;
      font-size: 1rem;
    }

    .full-width ::ng-deep .mat-mdc-select-value {
      color: #ffffff;
      font-weight: 600;
      font-size: 1rem;
    }

    .full-width ::ng-deep .mat-mdc-select-arrow {
      color: #00bcd4;
    }

    .full-width ::ng-deep .mat-mdc-select-trigger {
      background: rgba(255, 255, 255, 0.15);
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 12px;
      padding: 8px 12px;
    }

    .full-width ::ng-deep .mat-mdc-select-trigger:hover {
      border-color: rgba(0, 188, 212, 0.7);
      background: rgba(255, 255, 255, 0.2);
    }

    .full-width ::ng-deep .mat-mdc-select-trigger.mat-mdc-select-focused {
      border-color: #00bcd4;
      background: rgba(255, 255, 255, 0.25);
      box-shadow: 0 0 0 3px rgba(0, 188, 212, 0.2);
    }

    /* Additional form field enhancements */
    .full-width ::ng-deep .mat-mdc-form-field-infix {
      padding: 12px 0;
    }

    .full-width ::ng-deep .mat-mdc-form-field-outline {
      color: rgba(255, 255, 255, 0.2);
    }

    .full-width ::ng-deep .mat-mdc-form-field-outline-thick {
      color: #00bcd4;
    }

    /* Enhanced focus states */
    .full-width ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-outline-thick {
      color: #00bcd4;
    }

    .full-width ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-label {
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
      margin-top: 30px;
    }

    .form-actions button {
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

    .form-actions button:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(0, 188, 212, 0.4);
    }

    .form-actions button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    @media (max-width: 768px) {
      .feedback-container {
        padding: 60px 20px 20px;
      }

      .feedback-card {
        padding: 30px 20px;
      }

      .feedback-card ::ng-deep .mat-mdc-card-title {
        font-size: 2rem;
      }
    }

    @media (max-width: 480px) {
      .feedback-card ::ng-deep .mat-mdc-card-title {
        font-size: 1.8rem;
      }

      .feedback-card {
        padding: 20px 15px;
      }
    }
  `]
})
export class FeedbackComponent {
  feedbackForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private feedbackService: FeedbackService,
    private snackBar: MatSnackBar
  ) {
    this.feedbackForm = this.fb.group({
      bookingId: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      rating: ['', Validators.required]
    });
  }

  submitFeedback() {
    if (this.feedbackForm.valid) {
      this.isLoading = true;
      const feedbackData = this.feedbackForm.value;

      console.log('Submitting feedback:', feedbackData);

      this.feedbackService.addFeedback(feedbackData).subscribe({
        next: (response: FeedbackResponse) => {
          this.isLoading = false;
          if (response.success) {
            this.snackBar.open(response.message || 'Feedback submitted successfully', 'Close', { duration: 3000 });
            this.feedbackForm.reset();
          } else {
            this.snackBar.open(response.message || 'Feedback submission failed', 'Close', { duration: 3000 });
          }
          console.log('Feedback response:', response);
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Error submitting feedback:', error);
          
          let errorMessage = 'Failed to submit feedback. Please try again.';
          
          // Handle validation errors from backend
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          } else if (error.status === 400) {
            errorMessage = 'Please check your input and try again.';
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }
}