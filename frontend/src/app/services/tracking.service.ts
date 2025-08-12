import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TrackingResponse } from '../models/tracking.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class TrackingService {
  private baseUrl = 'http://localhost:8080/api/tracking';

  constructor(private http: HttpClient, private authService: AuthService) { }

  private getAuthHeaders(): HttpHeaders {
    const customerToken = this.authService.getCustomerToken();
    const officerToken = this.authService.getOfficerToken();
    
    if (customerToken) {
      return new HttpHeaders().set('Authorization', `Bearer ${customerToken}`);
    } else if (officerToken) {
      return new HttpHeaders().set('Authorization', `Bearer ${officerToken}`);
    }
    
    return new HttpHeaders();
  }

  trackCustomerBooking(bookingId: string): Observable<TrackingResponse> {
    console.log('Tracking service - tracking customer booking:', bookingId);
    console.log('Headers:', this.getAuthHeaders());
    return this.http.get<TrackingResponse>(`${this.baseUrl}/customer/${bookingId}`, { headers: this.getAuthHeaders() });
  }

  trackOfficerBooking(bookingId: string): Observable<TrackingResponse> {
    return this.http.get<TrackingResponse>(`${this.baseUrl}/officer/${bookingId}`, { headers: this.getAuthHeaders() });
  }
} 