import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../services/auth.service';
import { SidebarService } from '../../services/sidebar.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatSidenavModule,
    MatListModule,
    MatDividerModule
  ],
  template: `
    <!-- Landing page navigation (top) -->
    <ng-container *ngIf="type === 'landing'">
      <mat-toolbar [class]="'navbar ' + theme" class="navbar">
        <div class="navbar-brand">
          <mat-icon class="brand-icon">local_shipping</mat-icon>
          <span class="brand-text">{{ brandText }}</span>
        </div>
        
        <span class="spacer"></span>
        
        <div class="navbar-links">
          <button mat-button (click)="navigateToHome()">Home</button>
          <button mat-button (click)="navigateToLogin()" class="login-btn">Login</button>
          <button mat-raised-button color="accent" (click)="navigateToRegister()" class="register-btn">Register</button>
        </div>
      </mat-toolbar>
    </ng-container>

    <!-- Customer and Officer navigation (left side) -->
    <ng-container *ngIf="type === 'customer' || type === 'officer'">
      <div class="left-nav-container">
        <!-- Left Navigation Sidebar -->
        <div class="left-nav-sidebar" [class]="'left-nav-sidebar ' + theme" [class.sidebar-closed]="!isSidebarOpen">
          <div class="sidebar-header">
            <button mat-icon-button (click)="toggleSidebar()" class="sidebar-toggle-btn">
              <mat-icon>{{ isSidebarOpen ? 'keyboard_arrow_left' : 'menu' }}</mat-icon>
            </button>
            <span class="brand-text" *ngIf="isSidebarOpen">{{ brandText }}</span>
          </div>
          
          <mat-divider></mat-divider>
          
          <nav class="sidebar-nav">
            <!-- Customer Navigation -->
            <ng-container *ngIf="type === 'customer'">
              <a mat-list-item routerLink="/customer/dashboard" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>dashboard</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Dashboard</span>
              </a>
              
              <a mat-list-item routerLink="/customer/booking" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>add_shopping_cart</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">New Booking</span>
              </a>
              
              <a mat-list-item routerLink="/customer/tracking" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>track_changes</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Track Package</span>
              </a>
              
              <a mat-list-item routerLink="/customer/previous-bookings" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>history</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">My Bookings</span>
              </a>
              
              <a mat-list-item routerLink="/customer/cancel-booking" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>cancel</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Cancel Booking</span>
              </a>
              
              <a mat-list-item routerLink="/customer/feedback" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>feedback</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Feedback</span>
              </a>
              
              <a mat-list-item routerLink="/customer/contact-support" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>support</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Support</span>
              </a>
              
              <a mat-list-item routerLink="/customer/profile" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>person</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Profile</span>
              </a>
            </ng-container>

            <!-- Officer Navigation -->
            <ng-container *ngIf="type === 'officer'">
              <a mat-list-item routerLink="/officer/dashboard" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>dashboard</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Dashboard</span>
              </a>
              
              <a mat-list-item routerLink="/officer/booking" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>add_shopping_cart</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Create Booking</span>
              </a>
              
              <a mat-list-item routerLink="/officer/all-bookings" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>list</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">All Bookings</span>
              </a>
              
              <a mat-list-item routerLink="/officer/tracking" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>track_changes</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Track Package</span>
              </a>
              
              <a mat-list-item routerLink="/officer/pickup-scheduling" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>schedule</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Schedule Pickup</span>
              </a>
              
              <a mat-list-item routerLink="/officer/delivery-status" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>update</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Update Status</span>
              </a>
              
              <a mat-list-item routerLink="/officer/cancel-booking" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>cancel</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Cancel Booking</span>
              </a>
              
              <a mat-list-item routerLink="/officer/feedback" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>feedback</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Feedback</span>
              </a>
              
              <a mat-list-item routerLink="/officer/profile" routerLinkActive="active" class="nav-item" 
                 [class.disabled]="!isSidebarOpen" 
                 (click)="onNavItemClick()">
                <mat-icon matListItemIcon>person</mat-icon>
                <span matListItemTitle *ngIf="isSidebarOpen">Profile</span>
              </a>
            </ng-container>
          </nav>
          
          <mat-divider></mat-divider>
          
          <!-- Logout Section -->
          <div class="logout-section">
            <button mat-button (click)="logout()" 
                    class="logout-btn" 
                    [class.disabled]="!isSidebarOpen">
              <mat-icon>logout</mat-icon>
              <span *ngIf="isSidebarOpen">Logout</span>
            </button>
          </div>
        </div>

        <!-- Top Toolbar for User Info -->
        <div class="top-toolbar" [class]="'top-toolbar ' + theme">
          <div class="user-info">
            <mat-icon>account_circle</mat-icon>
            <span>{{ type === 'officer' ? (currentUser?.officerName || 'Officer') : (currentUser?.customerName || 'Customer') }}</span>
          </div>
        </div>
      </div>
    </ng-container>
  `,
  styles: [`
    /* Landing page navbar styles (top) */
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

    /* Left navigation styles for customer and officer */
    .left-nav-container {
      position: fixed;
      top: 0;
      left: 0;
      height: 100vh;
      z-index: 1000;
      display: flex;
      flex-direction: column;
    }

    .left-nav-sidebar {
      width: 280px;
      height: 100%;
      background: linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 100%);
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      transition: all 0.3s ease;
    }

    /* Customer theme sidebar border */
    .left-nav-sidebar.customer {
      border-right: 2px solid #00bcd4;
    }

    /* Officer theme sidebar border */
    .left-nav-sidebar.officer {
      border-right: 2px solid #ff6b35;
    }

    .left-nav-sidebar.sidebar-closed {
      width: 64px;
    }

    .left-nav-sidebar .sidebar-header {
      padding: 24px;
      text-align: center;
      background: rgba(255, 255, 255, 0.05);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      transition: all 0.3s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      position: relative;
    }

    /* Customer theme sidebar header */
    .left-nav-sidebar.customer .sidebar-header {
      background: rgba(0, 188, 212, 0.1);
      border-bottom: 1px solid rgba(0, 188, 212, 0.2);
    }

    /* Officer theme sidebar header */
    .left-nav-sidebar.officer .sidebar-header {
      background: rgba(255, 107, 53, 0.1);
      border-bottom: 1px solid rgba(255, 107, 53, 0.2);
    }

    .left-nav-sidebar.sidebar-closed .sidebar-header {
      padding: 16px 8px;
    }

    .left-nav-sidebar .sidebar-header::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 80%;
      height: 1px;
      background: rgba(255, 255, 255, 0.1);
    }

    .left-nav-sidebar .sidebar-header .sidebar-toggle-btn {
      color: #fff;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      transition: all 0.3s ease;
      margin-bottom: 8px;
      cursor: pointer;
      user-select: none;
      border: 1px solid rgba(255, 255, 255, 0.2);
      min-width: 40px;
      min-height: 40px;
    }

    .left-nav-sidebar .sidebar-header .sidebar-toggle-btn:hover {
      background: rgba(255, 255, 255, 0.2);
      transform: scale(1.05);
      border-color: rgba(255, 255, 255, 0.4);
    }

    .left-nav-sidebar .sidebar-header .sidebar-toggle-btn:active {
      transform: scale(0.95);
      background: rgba(255, 255, 255, 0.15);
    }

    .left-nav-sidebar .sidebar-header .sidebar-toggle-btn:focus {
      outline: 2px solid rgba(255, 255, 255, 0.5);
      outline-offset: 2px;
    }

    .left-nav-sidebar .sidebar-header .sidebar-toggle-btn:focus:not(:focus-visible) {
      outline: none;
    }

    .left-nav-sidebar .sidebar-header .sidebar-toggle-btn mat-icon {
      pointer-events: none;
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    .left-nav-sidebar.sidebar-closed .sidebar-header .sidebar-toggle-btn {
      margin-bottom: 0;
      background: rgba(0, 188, 212, 0.2) !important;
      border-color: rgba(0, 188, 212, 0.4) !important;
      box-shadow: 0 2px 8px rgba(0, 188, 212, 0.2);
    }

    .left-nav-sidebar.sidebar-closed .sidebar-header .sidebar-toggle-btn:hover {
      background: rgba(0, 188, 212, 0.3) !important;
      border-color: rgba(0, 188, 212, 0.6) !important;
      box-shadow: 0 4px 12px rgba(0, 188, 212, 0.3);
    }

    /* Customer theme toggle button when closed */
    .left-nav-sidebar.customer.sidebar-closed .sidebar-header .sidebar-toggle-btn {
      background: rgba(0, 188, 212, 0.2) !important;
      border-color: rgba(0, 188, 212, 0.4) !important;
      box-shadow: 0 2px 8px rgba(0, 188, 212, 0.2);
    }

    .left-nav-sidebar.customer.sidebar-closed .sidebar-header .sidebar-toggle-btn:hover {
      background: rgba(0, 188, 212, 0.3) !important;
      border-color: rgba(0, 188, 212, 0.6) !important;
      box-shadow: 0 4px 12px rgba(0, 188, 212, 0.3);
    }

    /* Officer theme toggle button when closed */
    .left-nav-sidebar.officer.sidebar-closed .sidebar-header .sidebar-toggle-btn {
      background: rgba(255, 107, 53, 0.2) !important;
      border-color: rgba(255, 107, 53, 0.4) !important;
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.2);
    }

    app-officer .left-nav-sidebar.sidebar-closed .sidebar-header .sidebar-toggle-btn:hover {
      background: rgba(255, 107, 53, 0.3) !important;
      border-color: rgba(255, 107, 53, 0.6) !important;
      box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
    }

    .left-nav-sidebar .sidebar-header .brand-text {
      font-size: 18px;
      font-weight: 600;
      color: #fff;
      letter-spacing: 0.5px;
      transition: all 0.3s ease;
    }

    .sidebar-nav {
      flex: 1;
      padding: 16px 0;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
      margin-top: 8px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      padding: 16px 24px;
      color: #b0b0b0;
      text-decoration: none;
      transition: all 0.3s ease;
      border-left: 3px solid transparent;
      margin: 4px 0;
      cursor: pointer;
      user-select: none;
    }

    .left-nav-sidebar.sidebar-closed .nav-item {
      padding: 16px 8px;
      justify-content: center;
    }

    .nav-item:hover {
      background: rgba(255, 255, 255, 0.05);
      color: #fff;
      border-left-color: rgba(255, 255, 255, 0.3);
    }

    .nav-item.active {
      background: rgba(255, 255, 255, 0.1);
      color: #fff;
      border-left-color: #00bcd4;
    }

    .nav-item.active[routerLink*="officer"] {
      border-left-color: #ff6b35;
    }

    .nav-item:active {
      transform: scale(0.98);
    }

    .nav-item:focus {
      outline: 2px solid rgba(255, 255, 255, 0.3);
      outline-offset: -2px;
    }

    .nav-item:focus:not(:focus-visible) {
      outline: none;
    }

    .nav-item mat-icon {
      margin-right: 16px;
      font-size: 20px;
      width: 20px;
      height: 20px;
      transition: all 0.3s ease;
      pointer-events: none;
    }

    .left-nav-sidebar.sidebar-closed .nav-item mat-icon {
      margin-right: 0;
    }

    .nav-item span {
      font-weight: 500;
      font-size: 0.95rem;
      transition: all 0.3s ease;
      pointer-events: none;
    }

    .nav-item.disabled {
      color: #888 !important;
      opacity: 0.8 !important;
      background: rgba(255, 255, 255, 0.02) !important;
    }

    .nav-item.disabled:hover {
      background: rgba(255, 255, 255, 0.05) !important;
      color: #aaa !important;
      border-left-color: rgba(255, 255, 255, 0.1) !important;
    }

    .nav-item.disabled mat-icon {
      color: #888 !important;
    }

    .nav-item.disabled:hover mat-icon {
      color: #aaa !important;
    }

    .logout-section {
      padding: 16px 24px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      transition: all 0.3s ease;
    }

    .left-nav-sidebar.sidebar-closed .logout-section {
      padding: 16px 8px;
    }

    .logout-btn {
      width: 100%;
      color: #ff0000;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px;
      border-radius: 8px;
      transition: all 0.3s ease;
    }

    .left-nav-sidebar.sidebar-closed .logout-btn {
      justify-content: center;
    }

    .logout-btn:hover {
      background: rgba(255, 107, 107, 0.1);
      color: #ff8a8a;
    }

    .logout-btn.disabled {
      color: #888 !important;
      opacity: 0.8 !important;
      background: rgba(255, 255, 255, 0.02) !important;
    }

    .logout-btn.disabled:hover {
      background: rgba(255, 255, 255, 0.05) !important;
      color: #aaa !important;
    }

    .logout-btn mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    /* Top toolbar for user info */
    .top-toolbar {
      position: fixed;
      top: 0;
      left: 280px;
      right: 0;
      height: 64px;
      backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(0, 0, 0, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 24px;
      z-index: 999;
      transition: all 0.3s ease;
    }

    /* Customer theme top toolbar */
    .top-toolbar.customer {
      background: rgba(0, 188, 212, 0.95);
      border-bottom: 2px solid #00bcd4;
    }

    /* Officer theme top toolbar */
    .top-toolbar.officer {
      background: rgba(255, 107, 53, 0.95);
      border-bottom: 2px solid #ff6b35;
    }

    .left-nav-sidebar.sidebar-closed + .top-toolbar {
      left: 64px;
    }



    .user-info {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #ffffff;
      font-weight: 600;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    }

    .user-info mat-icon {
      font-size: 24px;
      width: 24px;
      height: 24px;
      color: #ffffff;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
    }

    /* Responsive design */
    @media (max-width: 768px) {
      .left-nav-sidebar {
        width: 100%;
        position: fixed;
        top: 0;
        left: 0;
        z-index: 1001;
      }

      .left-nav-sidebar.sidebar-closed {
        transform: translateX(-100%);
        width: 100%;
      }

      .top-toolbar {
        left: 0;
        right: 0;
      }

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

    @media (max-width: 480px) {
      .left-nav-sidebar .sidebar-header {
        padding: 16px;
      }

      .left-nav-sidebar .sidebar-header .sidebar-toggle-btn {
        font-size: 20px;
        width: 40px;
        height: 40px;
      }

      .left-nav-sidebar .sidebar-header .brand-text {
        font-size: 16px;
      }

      .nav-item {
        padding: 12px 16px;
      }

      .nav-item span {
        font-size: 0.9rem;
      }
    }

    /* CSS Custom Properties for sidebar state */
    :root {
      --sidebar-width: 280px;
      --sidebar-collapsed-width: 64px;
      --sidebar-transition: 0.3s ease;
    }

    /* Global styles for main content sliding effect */
    :global(body.sidebar-open) {
      margin-left: var(--sidebar-width);
      transition: margin-left var(--sidebar-transition);
    }

    :global(body.sidebar-closed) {
      margin-left: var(--sidebar-collapsed-width);
      transition: margin-left var(--sidebar-transition);
    }

    /* Ensure smooth transitions for all main content containers */
    :global(.main-content-container) {
      transition: margin-left var(--sidebar-transition);
    }

    :global(.main-content-container.sidebar-open) {
      margin-left: var(--sidebar-width);
    }

    :global(.main-content-container.sidebar-closed) {
      margin-left: var(--sidebar-collapsed-width);
    }

    /* Additional utility classes for components that need sidebar-aware positioning */
    :global(.sidebar-aware) {
      transition: margin-left var(--sidebar-transition);
    }

    :global(.sidebar-aware.sidebar-open) {
      margin-left: var(--sidebar-width);
    }

    :global(.sidebar-aware.sidebar-closed) {
      margin-left: var(--sidebar-collapsed-width);
    }
  `]
})
export class NavbarComponent implements OnInit {
  @Input() type: 'landing' | 'customer' | 'officer' = 'landing';
  @Input() theme: 'landing' | 'customer' | 'officer' = 'landing';
  
  currentUser: any;
  isSidebarOpen: boolean = true;

  constructor(
    private router: Router,
    private authService: AuthService,
    private sidebarService: SidebarService
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    
    this.sidebarService.sidebarState$.subscribe(state => {
      this.isSidebarOpen = state.isOpen;
    });
  }

  toggleSidebar() {
    this.sidebarService.toggleSidebar();
  }

  onNavItemClick() {
    return true;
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
      this.authService.logout();
    }
    this.router.navigate(['/']);
  }
} 