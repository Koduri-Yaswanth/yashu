import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const OfficerGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  console.log('=== OfficerGuard Debug ===');
  console.log('Checking officer authentication...');
  
  const officerToken = localStorage.getItem('officer_token');
  const customerToken = localStorage.getItem('customer_token');
  
  console.log('Officer token exists:', !!officerToken);
  console.log('Customer token exists:', !!customerToken);
  
  if (officerToken) {
    console.log('Officer token found, allowing access');
    return true;
  } else {
    console.log('No officer token found, redirecting to login');
    router.navigate(['/login']);
    return false;
  }
}; 