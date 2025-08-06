import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule
  ],
  template: `
    <mat-toolbar [class]="'navbar ' + theme" class="navbar">
      <div class="navbar-brand">
        <mat-icon class="brand-icon">local_shipping</mat-icon>
        <span class="brand-text">{{ brandText }}</span>
      </div>
      
      <span class="spacer"></span>
      
      <div class="navbar-links">
        <ng-container *ngIf="type === 'landing'">
          <button mat-button (click)="navigateToHome()">Home</button>
          <button mat-button (click)="navigateToLogin()" class="login-btn">Login</button>
          <button mat-raised-button color="accent" (click)="navigateToRegister()" class="register-btn">Register</button>
        </ng-container>

        <ng-container *ngIf="type === 'customer'">
          <button mat-button routerLink="/customer/dashboard">Dashboard</button>
          <button mat-button routerLink="/customer/booking">New Booking</button>
          <button mat-button routerLink="/customer/tracking">Track Package</button>
          <button mat-button routerLink="/customer/previous-bookings">My Bookings</button>
          <button mat-button [matMenuTriggerFor]="profileMenu" class="profile-btn">
            <mat-icon>account_circle</mat-icon>
            {{ currentUser?.customerName || 'Profile' }}
          </button>
          <mat-menu #profileMenu="matMenu">
            <button mat-menu-item routerLink="/customer/profile">
              <mat-icon>person</mat-icon>
              <span>Profile</span>
            </button>
            <button mat-menu-item routerLink="/customer/feedback">
              <mat-icon>feedback</mat-icon>
              <span>Feedback</span>
            </button>
            <button mat-menu-item routerLink="/customer/contact-support">
              <mat-icon>support</mat-icon>
              <span>Support</span>
            </button>
            <button mat-menu-item (click)="logout()">
              <mat-icon>logout</mat-icon>
              <span>Logout</span>
            </button>
          </mat-menu>
        </ng-container>

        <ng-container *ngIf="type === 'officer'">
          <button mat-button routerLink="/officer/dashboard">Dashboard</button>
          <button mat-button routerLink="/officer/booking">Create Booking</button>
          <button mat-button routerLink="/officer/all-bookings">All Bookings</button>
          <button mat-button routerLink="/officer/tracking">Track Package</button>
          <button mat-button routerLink="/officer/pickup-scheduling">Schedule Pickup</button>
          <button mat-button routerLink="/officer/delivery-status">Update Status</button>
          <button mat-button [matMenuTriggerFor]="profileMenu" class="profile-btn">
            <mat-icon>account_circle</mat-icon>
            {{ currentUser?.customerName || 'Profile' }}
          </button>
          <mat-menu #profileMenu="matMenu">
            <button mat-menu-item routerLink="/officer/profile">
              <mat-icon>person</mat-icon>
              <span>Profile</span>
            </button>
            <button mat-menu-item routerLink="/officer/feedback">
              <mat-icon>feedback</mat-icon>
              <span>Feedback</span>
            </button>
            <button mat-menu-item (click)="logout()">
              <mat-icon>logout</mat-icon>
              <span>Logout</span>
            </button>
          </mat-menu>
        </ng-container>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      transition: all 0.3s ease;
    }

    .navbar.landing {
      background: rgba(0, 0, 0, 0.95);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .navbar.customer {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
      border-bottom: 2px solid #00bcd4;
    }

    .navbar.officer {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
      border-bottom: 2px solid #ff6b35;
    }

    .navbar-brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-icon {
      font-size: 28px;
      width: 28px;
      height: 28px;
      color: #fff;
    }

    .brand-text {
      font-size: 20px;
      font-weight: 600;
      color: #fff;
      letter-spacing: 0.5px;
    }

    .spacer {
      flex: 1;
    }

    .navbar-links {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .navbar-links button {
      color: #fff;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .navbar-links button:hover {
      background: rgba(255, 255, 255, 0.1);
      transform: translateY(-1px);
    }

    .login-btn {
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 20px;
      padding: 8px 20px;
    }

    .register-btn {
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      border-radius: 20px;
      padding: 8px 20px;
      font-weight: 600;
    }

    .profile-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      padding: 8px 16px;
    }

    .profile-btn mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    @media (max-width: 768px) {
      .navbar-links {
        gap: 4px;
      }
      
      .navbar-links button {
        font-size: 12px;
        padding: 6px 12px;
      }
      
      .brand-text {
        font-size: 16px;
      }
    }
  `]
})
export class NavbarComponent implements OnInit {
  @Input() type: 'landing' | 'customer' | 'officer' = 'landing';
  @Input() theme: 'landing' | 'customer' | 'officer' = 'landing';
  
  currentUser: any;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
  }

  get brandText(): string {
    switch (this.type) {
      case 'customer':
        return 'Customer Portal';
      case 'officer':
        return 'Officer Portal';
      default:
        return 'Courier Service';
    }
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }

  navigateToRegister() {
    this.router.navigate(['/register']);
  }

  navigateToHome() {
    this.router.navigate(['/landing']);
  }

  scrollToFeatures() {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToServices() {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToContact() {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  logout() {
    if (this.type === 'customer') {
      this.authService.logoutByRole('CUSTOMER');
    } else if (this.type === 'officer') {
      this.authService.logoutByRole('OFFICER');
    } else {
      // For landing or unknown type, logout both
      this.authService.logout();
    }
    this.router.navigate(['/']);
  }
} 