import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { CancelResponse } from '../models/cancel-booking.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CancelBookingService {
  private baseUrl = 'http://localhost:8080/api/cancel-booking';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  private getOfficerHeaders(): HttpHeaders {
    const officerToken = this.authService.getCurrentTokenByRole('OFFICER');
    return new HttpHeaders().set('Authorization', `Bearer ${officerToken}`);
  }

  private getCustomerHeaders(): HttpHeaders {
    const customerToken = this.authService.getCurrentTokenByRole('CUSTOMER');
    return new HttpHeaders().set('Authorization', `Bearer ${customerToken}`);
  }

  private getAuthHeaders(): HttpHeaders {
    const currentRoute = window.location.pathname;
    if (currentRoute.startsWith('/officer')) {
      return this.getOfficerHeaders();
    } else {
      return this.getCustomerHeaders();
    }
  }

  cancelCustomerBooking(bookingId: string): Observable<CancelResponse> {
    try {
      console.log('Cancel booking service - cancelling customer booking:', bookingId);
      console.log('Current route:', window.location.pathname);
      console.log('Available tokens:', {
        customer_token: localStorage.getItem('customer_token') ? 'EXISTS' : 'NOT_EXISTS',
        officer_token: localStorage.getItem('officer_token') ? 'EXISTS' : 'NOT_EXISTS'
      });
      
      const headers = this.getCustomerHeaders();
      console.log('Customer headers:', headers);
      
      return this.http.post<CancelResponse>(`${this.baseUrl}/customer?bookingId=${bookingId}`, {}, { headers });
    } catch (error) {
      console.error('Cancel booking service error:', error);
      return throwError(() => error);
    }
  }

  cancelOfficerBooking(bookingId: string): Observable<CancelResponse> {
    try {
      console.log('=== Cancel Officer Booking Service Debug ===');
      console.log('Booking ID:', bookingId);
      console.log('Current route:', window.location.pathname);
      console.log('Available tokens:', {
        customer_token: localStorage.getItem('customer_token') ? 'EXISTS' : 'NOT_EXISTS',
        officer_token: localStorage.getItem('officer_token') ? 'EXISTS' : 'NOT_EXISTS'
      });
      
      const headers = this.getOfficerHeaders();
      console.log('Officer headers:', headers);
      console.log('Full URL being called:', `${this.baseUrl}/officer?bookingId=${bookingId}`);
      console.log('Request body:', {});
      console.log('Request method: POST');
      
      const url = `${this.baseUrl}/officer?bookingId=${bookingId}`;
      console.log('Final URL:', url);
      
      return this.http.post<CancelResponse>(url, {}, { headers });
    } catch (error) {
      console.error('Cancel officer booking service error:', error);
      return throwError(() => error);
    }
  }

  testAuthentication(): Observable<any> {
    return this.http.get(`${this.baseUrl}/test`, { headers: this.getAuthHeaders() });
  }
} 