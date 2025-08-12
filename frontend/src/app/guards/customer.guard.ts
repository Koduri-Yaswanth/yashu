import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const CustomerGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  console.log('=== CustomerGuard Debug ===');
  console.log('Checking customer authentication...');
  
  const customerToken = localStorage.getItem('customer_token');
  const officerToken = localStorage.getItem('officer_token');
  
  console.log('Customer token exists:', !!customerToken);
  console.log('Officer token exists:', !!officerToken);
  
  if (customerToken) {
    console.log('Customer token found, allowing access');
    return true;
  } else {
    console.log('No customer token found, redirecting to login');
    router.navigate(['/login']);
    return false;
  }
}; 