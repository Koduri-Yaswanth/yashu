import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-contact-support',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="customer" theme="customer"></app-navbar>

    <div class="contact-support-container">
      <mat-card class="contact-card">
        <mat-card-header>
          <mat-card-title>
            <mat-icon class="support-icon">support_agent</mat-icon>
            Contact Support
          </mat-card-title>
          <mat-card-subtitle>Get help and support for your courier services</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="support-info">
            <h3>How can we help you?</h3>
            <p>Our support team is available 24/7 to assist you with any questions or concerns about your courier services.</p>
            
            <div class="contact-methods">
              <div class="contact-method">
                <mat-icon>phone</mat-icon>
                <div>
                  <strong>Phone Support:</strong>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div class="contact-method">
                <mat-icon>email</mat-icon>
                <div>
                  <strong>Email Support:</strong>
                  <p>support&#64;courierservice.com</p>
                </div>
              </div>
              
              <div class="contact-method">
                <mat-icon>schedule</mat-icon>
                <div>
                  <strong>Support Hours:</strong>
                  <p>24/7 Available</p>
                </div>
              </div>
            </div>

            <div class="additional-info">
              <h4>Common Support Topics:</h4>
              <ul>
                <li>Booking assistance and modifications</li>
                <li>Package tracking and delivery status</li>
                <li>Payment and billing inquiries</li>
                <li>Technical support for the application</li>
                <li>General courier service information</li>
              </ul>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .contact-support-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .contact-support-container::before {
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

    .contact-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      backdrop-filter: blur(20px);
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      width: 100%;
      max-width: 800px;
      position: relative;
      z-index: 2;
    }

    .contact-card ::ng-deep .mat-mdc-card-header {
      margin-bottom: 30px;
    }

    .contact-card ::ng-deep .mat-mdc-card-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .contact-card ::ng-deep .mat-mdc-card-subtitle {
      font-size: 1.1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .support-icon {
      margin-right: 10px;
      vertical-align: middle;
      color: #00bcd4;
      font-size: 2rem;
      width: 2rem;
      height: 2rem;
    }

    .support-info {
      margin-bottom: 30px;
    }

    .support-info h3 {
      color: #00bcd4;
      margin-bottom: 15px;
      font-size: 1.5rem;
      font-weight: 700;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }

    .support-info p {
      color: #e0e0e0;
      line-height: 1.6;
      margin-bottom: 20px;
      font-size: 1rem;
    }

    .contact-methods {
      display: grid;
      gap: 20px;
      margin-bottom: 30px;
    }

    .contact-method {
      display: flex;
      align-items: center;
      padding: 20px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-left: 4px solid #00bcd4;
      transition: all 0.3s ease;
    }

    .contact-method:hover {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(0, 188, 212, 0.3);
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(0, 188, 212, 0.2);
    }

    .contact-method mat-icon {
      margin-right: 20px;
      color: #00bcd4;
      font-size: 2rem;
      width: 2rem;
      height: 2rem;
    }

    .contact-method strong {
      display: block;
      color: #fff;
      margin-bottom: 8px;
      font-size: 1.1rem;
      font-weight: 600;
    }

    .contact-method p {
      margin: 0;
      color: #a0a0a0;
      font-size: 1rem;
    }

    .additional-info {
      margin-top: 30px;
      padding: 25px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-left: 4px solid #4caf50;
    }

    .additional-info h4 {
      color: #4caf50;
      margin-bottom: 15px;
      font-size: 1.3rem;
      font-weight: 700;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }

    .additional-info ul {
      margin: 0;
      padding-left: 20px;
    }

    .additional-info li {
      color: #e0e0e0;
      line-height: 1.8;
      margin-bottom: 12px;
      font-size: 1rem;
      position: relative;
    }

    .additional-info li::before {
      content: '•';
      color: #4caf50;
      font-weight: bold;
      position: absolute;
      left: -20px;
    }

    @media (max-width: 768px) {
      .contact-support-container {
        padding: 60px 20px 20px;
      }

      .contact-card {
        padding: 30px 20px;
      }

      .contact-card ::ng-deep .mat-mdc-card-title {
        font-size: 2rem;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }

      .support-icon {
        font-size: 1.5rem;
        width: 1.5rem;
        height: 1.5rem;
      }

      .contact-methods {
        gap: 15px;
      }

      .contact-method {
        padding: 15px;
      }

      .contact-method mat-icon {
        font-size: 1.5rem;
        width: 1.5rem;
        height: 1.5rem;
        margin-right: 15px;
      }
    }

    @media (max-width: 480px) {
      .contact-card ::ng-deep .mat-mdc-card-title {
        font-size: 1.8rem;
      }

      .contact-card {
        padding: 20px 15px;
      }

      .support-info h3 {
        font-size: 1.3rem;
      }

      .additional-info h4 {
        font-size: 1.1rem;
      }
    }
  `]
})
export class ContactSupportComponent {
  constructor() {}
} 