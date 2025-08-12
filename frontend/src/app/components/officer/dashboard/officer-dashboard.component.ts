import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../../services/auth.service';
import { NavbarComponent } from '../../shared/navbar.component';

@Component({
  selector: 'app-officer-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="officer" theme="officer"></app-navbar>

    <div class="dashboard-container">
      <!-- Header Section -->
      <div class="header-section">
        <div class="welcome-content">
          <h1 class="welcome-title">{{ currentUser?.officerName || currentUser?.name || 'Officer' }}</h1>
          <p class="welcome-subtitle">Officer ID: {{ currentUser?.uniqueId || currentUser?.id || currentUser?.officerId }}</p>
        </div>
      </div>

      <!-- Action Section -->
      <div class="action-section">
        <div class="primary-actions">
          <div class="action-card primary" routerLink="/officer/booking">
            <div class="action-icon">
              <mat-icon>add_shopping_cart</mat-icon>
            </div>
            <div class="action-content">
              <h3>Create Booking</h3>
              <p>Create booking on behalf of customer</p>
            </div>
          </div>

          <div class="action-card primary" routerLink="/officer/tracking">
            <div class="action-icon">
              <mat-icon>track_changes</mat-icon>
            </div>
            <div class="action-content">
              <h3>Track Package</h3>
              <p>Track shipments and packages</p>
            </div>
          </div>
        </div>

        <div class="secondary-actions">
          <div class="action-row">
            <div class="action-item" routerLink="/officer/delivery-status">
              <mat-icon>update</mat-icon>
              <span>Update Status</span>
            </div>
            <div class="action-item" routerLink="/officer/pickup-scheduling">
              <mat-icon>schedule</mat-icon>
              <span>Schedule Pickup</span>
            </div>
          </div>
          
          <div class="action-row">
            <div class="action-item" routerLink="/officer/all-bookings">
              <mat-icon>list</mat-icon>
              <span>All Bookings</span>
            </div>
            <div class="action-item" routerLink="/officer/invoice">
              <mat-icon>receipt</mat-icon>
              <span>View Invoices</span>
            </div>
          </div>
          
          <div class="action-row">
            <div class="action-item" routerLink="/officer/cancel-booking">
              <mat-icon>cancel</mat-icon>
              <span>Cancel Booking</span>
            </div>
          </div>
          
          <div class="action-row">
            <div class="action-item" routerLink="/officer/feedback">
              <mat-icon>feedback</mat-icon>
              <span>Feedback</span>
            </div>
            <div class="action-item" routerLink="/officer/profile">
              <mat-icon>person</mat-icon>
              <span>Profile</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      padding: 80px 20px 20px;
      position: relative;
    }

    .dashboard-container::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: 
        radial-gradient(circle at 20% 30%, rgba(255, 107, 53, 0.05) 0%, transparent 50%),
        radial-gradient(circle at 80% 70%, rgba(255, 107, 53, 0.05) 0%, transparent 50%);
      pointer-events: none;
    }

    .header-section {
      max-width: 1200px;
      margin: 0 auto 60px;
      position: relative;
      z-index: 2;
    }

    .welcome-content {
      text-align: center;
      margin-bottom: 40px;
    }

    .welcome-title {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #ff6b35 0%, #fff 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .welcome-subtitle {
      font-size: 1rem;
      color: #a0a0a0;
      margin: 0;
    }

    .action-section {
      max-width: 1200px;
      margin: 0 auto;
      position: relative;
      z-index: 2;
    }

    .primary-actions {
      display: flex;
      gap: 30px;
      margin-bottom: 40px;
    }

    .action-card.primary {
      flex: 1;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 107, 53, 0.1);
      border-radius: 12px;
      padding: 30px;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .action-card.primary:hover {
      background: rgba(255, 255, 255, 0.05);
      border-color: rgba(255, 107, 53, 0.3);
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
    }

    .action-icon {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .action-icon mat-icon {
      font-size: 28px;
      width: 28px;
      height: 28px;
      color: #fff;
    }

    .action-content h3 {
      font-size: 1.3rem;
      font-weight: 600;
      color: #fff;
      margin: 0 0 8px 0;
    }

    .action-content p {
      color: #a0a0a0;
      margin: 0;
      line-height: 1.5;
    }

    .secondary-actions {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .action-row {
      display: flex;
      gap: 20px;
    }

    .action-item {
      flex: 1;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      padding: 20px;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .action-item:hover {
      background: rgba(255, 255, 255, 0.05);
      border-color: rgba(255, 107, 53, 0.2);
      transform: translateY(-2px);
    }

    .action-item mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
      color: #ff6b35;
    }

    .action-item span {
      color: #fff;
      font-weight: 500;
      font-size: 0.95rem;
    }

    @media (max-width: 768px) {
      .dashboard-container {
        padding: 60px 20px 20px;
      }

      .welcome-title {
        font-size: 2rem;
      }

      .primary-actions {
        flex-direction: column;
        gap: 20px;
      }

      .action-row {
        flex-direction: column;
        gap: 15px;
      }
    }

    @media (max-width: 480px) {
      .welcome-title {
        font-size: 1.8rem;
      }

      .action-card.primary {
        padding: 20px;
      }

      .action-icon {
        width: 50px;
        height: 50px;
      }

      .action-icon mat-icon {
        font-size: 24px;
        width: 24px;
        height: 24px;
      }
    }
  `]
})
export class OfficerDashboardComponent implements OnInit {
  currentUser: any = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    const officerUser = this.authService.getCurrentUser();
    if (!officerUser || officerUser.role !== 'OFFICER') {
      this.router.navigate(['/login']);
      return;
    }
    this.currentUser = officerUser;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}