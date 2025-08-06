import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { NavbarComponent } from '../shared/navbar.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    NavbarComponent
  ],
  template: `
    <!-- Navigation -->
    <app-navbar type="landing" theme="landing"></app-navbar>

    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title">
            <span class="gradient-text">Modern</span> Courier<br>
            <span class="accent-text">Management</span>
          </h1>
          <p class="hero-subtitle">
            Experience seamless parcel delivery with our state-of-the-art courier management system. 
            Track packages in real-time and enjoy hassle-free shipping.
          </p>
          <div class="hero-actions">
            <button mat-raised-button class="primary-btn" (click)="navigateToRegister()">
              <mat-icon>rocket_launch</mat-icon>
              Get Started
            </button>
            <button mat-stroked-button class="secondary-btn" (click)="scrollToFeatures()">
              <mat-icon>info</mat-icon>
              Learn More
            </button>
          </div>
        </div>
        <div class="hero-visual">
          <div class="floating-card">
            <mat-icon class="card-icon">local_shipping</mat-icon>
            <div class="card-content">
              <h3>Fast Delivery</h3>
              <p>24/7 tracking</p>
            </div>
          </div>
          <div class="floating-card">
            <mat-icon class="card-icon">security</mat-icon>
            <div class="card-content">
              <h3>Secure</h3>
              <p>100% safe</p>
            </div>
          </div>
          <div class="floating-card">
            <mat-icon class="card-icon">schedule</mat-icon>
            <div class="card-content">
              <h3>Flexible</h3>
              <p>Any time</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features" id="features">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Why Choose Our Service?</h2>
          <p class="section-subtitle">Experience the future of courier management</p>
        </div>
        
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">
              <mat-icon>track_changes</mat-icon>
            </div>
            <h3>Real-time Tracking</h3>
            <p>Track your parcels in real-time with our advanced GPS tracking system. Know exactly where your package is at every moment.</p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <mat-icon>security</mat-icon>
            </div>
            <h3>Secure Delivery</h3>
            <p>Your packages are handled with utmost care and security. We ensure safe delivery with insurance coverage.</p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <mat-icon>schedule</mat-icon>
            </div>
            <h3>Flexible Scheduling</h3>
            <p>Choose your preferred pickup and delivery times. We work around your schedule, not the other way around.</p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <mat-icon>support_agent</mat-icon>
            </div>
            <h3>24/7 Support</h3>
            <p>Our dedicated customer support team is available 24/7 to assist you with any queries or concerns.</p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <mat-icon>payments</mat-icon>
            </div>
            <h3>Easy Payments</h3>
            <p>Multiple payment options available. Pay securely online or choose cash on delivery.</p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <mat-icon>speed</mat-icon>
            </div>
            <h3>Fast Delivery</h3>
            <p>Express delivery options available. Get your packages delivered within hours, not days.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="services" id="services">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Our Services</h2>
          <p class="section-subtitle">Comprehensive courier solutions for all your needs</p>
        </div>
        
        <div class="services-grid">
          <div class="service-card">
            <div class="service-icon">
              <mat-icon>local_shipping</mat-icon>
            </div>
            <h3>Standard Delivery</h3>
            <p>Reliable delivery within 3-5 business days. Perfect for non-urgent shipments.</p>
            <ul>
              <li>Track your package</li>
              <li>Insurance included</li>
              <li>Email notifications</li>
            </ul>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <mat-icon>flash_on</mat-icon>
            </div>
            <h3>Express Delivery</h3>
            <p>Same-day or next-day delivery for urgent shipments. Time-sensitive packages handled with care.</p>
            <ul>
              <li>Priority handling</li>
              <li>Real-time tracking</li>
              <li>Guaranteed delivery</li>
            </ul>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <mat-icon>inventory_2</mat-icon>
            </div>
            <h3>Bulk Shipping</h3>
            <p>Specialized services for businesses and bulk shipments. Volume discounts available.</p>
            <ul>
              <li>Volume discounts</li>
              <li>Dedicated support</li>
              <li>Custom solutions</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="contact" id="contact">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Get In Touch</h2>
          <p class="section-subtitle">Ready to experience the future of courier services?</p>
        </div>
        
        <div class="contact-content">
          <div class="contact-info">
            <div class="contact-item">
              <mat-icon>email</mat-icon>
              <div>
                <h4>Email</h4>
                <p>{{ supportEmail }}</p>
              </div>
            </div>
            
            <div class="contact-item">
              <mat-icon>phone</mat-icon>
              <div>
                <h4>Phone</h4>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            
            <div class="contact-item">
              <mat-icon>location_on</mat-icon>
              <div>
                <h4>Address</h4>
                <p>123 Courier Street, Delivery City, DC 12345</p>
              </div>
            </div>
          </div>
          
          <div class="contact-actions">
            <button mat-raised-button class="primary-btn" (click)="navigateToRegister()">
              <mat-icon>person_add</mat-icon>
              Start Shipping
            </button>
            <button mat-stroked-button class="secondary-btn" (click)="navigateToLogin()">
              <mat-icon>login</mat-icon>
              Login
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <mat-icon class="brand-icon">local_shipping</mat-icon>
            <span class="brand-text">Courier Service</span>
          </div>
          <div class="footer-links">
            <a href="#features">Features</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
            <a (click)="navigateToLogin()">Login</a>
            <a (click)="navigateToRegister()">Register</a>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 Courier Service. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    /* Global Styles */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #000;
      color: #fff;
      line-height: 1.6;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Hero Section */
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      background: linear-gradient(135deg, #000 0%, #1a1a1a 50%, #000 100%);
      position: relative;
      overflow: hidden;
    }

    .hero::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: radial-gradient(circle at 30% 20%, rgba(0, 188, 212, 0.1) 0%, transparent 50%),
                  radial-gradient(circle at 70% 80%, rgba(255, 107, 53, 0.1) 0%, transparent 50%);
      pointer-events: none;
    }

    .hero-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 80px;
      align-items: center;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      position: relative;
      z-index: 2;
    }

    .hero-text {
      max-width: 600px;
    }

    .hero-title {
      font-size: 4rem;
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 24px;
      letter-spacing: -0.02em;
    }

    .gradient-text {
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .accent-text {
      color: #ff6b35;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      color: #a0a0a0;
      margin-bottom: 40px;
      line-height: 1.6;
    }

    .hero-actions {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }

    .primary-btn {
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      color: #fff;
      border: none;
      padding: 16px 32px;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.3s ease;
      box-shadow: 0 8px 32px rgba(0, 188, 212, 0.3);
    }

    .primary-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(0, 188, 212, 0.4);
    }

    .secondary-btn {
      color: #fff;
      border: 2px solid rgba(255, 255, 255, 0.2);
      padding: 16px 32px;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.3s ease;
      background: transparent;
    }

    .secondary-btn:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.3);
      transform: translateY(-2px);
    }

    /* Hero Visual */
    .hero-visual {
      position: relative;
      height: 500px;
    }

    .floating-card {
      position: absolute;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .floating-card:nth-child(1) {
      top: 20%;
      left: 10%;
    }

    .floating-card:nth-child(2) {
      top: 50%;
      right: 20%;
    }

    .floating-card:nth-child(3) {
      bottom: 20%;
      left: 30%;
    }

    .card-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: #00bcd4;
    }

    .card-content h3 {
      font-size: 1.1rem;
      font-weight: 600;
      margin-bottom: 4px;
    }

    .card-content p {
      font-size: 0.9rem;
      color: #a0a0a0;
    }

    /* Sections */
    .features, .services, .contact {
      padding: 120px 0;
    }

    .section-header {
      text-align: center;
      margin-bottom: 80px;
    }

    .section-title {
      font-size: 3rem;
      font-weight: 700;
      margin-bottom: 16px;
      background: linear-gradient(135deg, #fff 0%, #a0a0a0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .section-subtitle {
      font-size: 1.25rem;
      color: #a0a0a0;
      max-width: 600px;
      margin: 0 auto;
    }

    /* Features Grid */
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 32px;
    }

    .feature-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 32px;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .feature-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      transform: scaleX(0);
      transition: transform 0.3s ease;
    }

    .feature-card:hover {
      transform: translateY(-8px);
      background: rgba(255, 255, 255, 0.05);
      border-color: rgba(0, 188, 212, 0.3);
    }

    .feature-card:hover::before {
      transform: scaleX(1);
    }

    .feature-icon {
      width: 64px;
      height: 64px;
      background: linear-gradient(135deg, #00bcd4 0%, #0097a7 100%);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 24px;
    }

    .feature-icon mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: #fff;
    }

    .feature-card h3 {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 16px;
      color: #fff;
    }

    .feature-card p {
      color: #a0a0a0;
      line-height: 1.6;
    }

    /* Services Grid */
    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 32px;
    }

    .service-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 32px;
      transition: all 0.3s ease;
      position: relative;
    }

    .service-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
      transform: scaleX(0);
      transition: transform 0.3s ease;
    }

    .service-card:hover {
      transform: translateY(-8px);
      background: rgba(255, 255, 255, 0.05);
      border-color: rgba(255, 107, 53, 0.3);
    }

    .service-card:hover::before {
      transform: scaleX(1);
    }

    .service-icon {
      width: 64px;
      height: 64px;
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 24px;
    }

    .service-icon mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: #fff;
    }

    .service-card h3 {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 16px;
      color: #fff;
    }

    .service-card p {
      color: #a0a0a0;
      line-height: 1.6;
      margin-bottom: 24px;
    }

    .service-card ul {
      list-style: none;
      padding: 0;
    }

    .service-card li {
      color: #a0a0a0;
      margin-bottom: 8px;
      padding-left: 20px;
      position: relative;
    }

    .service-card li::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: #00bcd4;
      font-weight: bold;
    }

    /* Contact Section */
    .contact {
      background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
    }

    .contact-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 80px;
      align-items: center;
    }

    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 32px;
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 24px;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      transition: all 0.3s ease;
    }

    .contact-item:hover {
      background: rgba(255, 255, 255, 0.05);
      border-color: rgba(0, 188, 212, 0.3);
      transform: translateX(8px);
    }

    .contact-item mat-icon {
      font-size: 24px;
      width: 24px;
      height: 24px;
      color: #00bcd4;
    }

    .contact-item h4 {
      font-size: 1.1rem;
      font-weight: 600;
      margin-bottom: 4px;
      color: #fff;
    }

    .contact-item p {
      color: #a0a0a0;
    }

    .contact-actions {
      display: flex;
      flex-direction: column;
      gap: 16px;
      align-items: center;
    }

    /* Footer */
    .footer {
      background: #000;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding: 40px 0 20px;
    }

    .footer-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .footer-brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .footer-brand .brand-icon {
      font-size: 24px;
      width: 24px;
      height: 24px;
      color: #00bcd4;
    }

    .footer-brand .brand-text {
      font-size: 1.25rem;
      font-weight: 600;
      color: #fff;
    }

    .footer-links {
      display: flex;
      gap: 24px;
    }

    .footer-links a {
      color: #a0a0a0;
      text-decoration: none;
      transition: color 0.3s ease;
      cursor: pointer;
    }

    .footer-links a:hover {
      color: #00bcd4;
    }

    .footer-bottom {
      text-align: center;
      padding-top: 20px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      color: #666;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .hero-content {
        grid-template-columns: 1fr;
        gap: 40px;
        text-align: center;
      }

      .hero-title {
        font-size: 2.5rem;
      }

      .hero-visual {
        height: 300px;
      }

      .contact-content {
        grid-template-columns: 1fr;
        gap: 40px;
      }

      .footer-content {
        flex-direction: column;
        gap: 20px;
        text-align: center;
      }

      .footer-links {
        flex-wrap: wrap;
        justify-content: center;
      }

      .features-grid,
      .services-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 480px) {
      .hero-actions {
        flex-direction: column;
        align-items: center;
      }

      .section-title {
        font-size: 2rem;
      }
    }
  `]
})
export class LandingComponent {
  supportEmail = 'support@courierservice.com';

  constructor(private router: Router) {}

  navigateToLogin() {
    this.router.navigate(['/login']);
  }

  navigateToRegister() {
    this.router.navigate(['/register']);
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
} 