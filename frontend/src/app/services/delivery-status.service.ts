import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booking } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class DeliveryStatusService {
  private baseUrl = 'http://localhost:8080/api/delivery-status';

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const customerToken = localStorage.getItem('customer_token');
    const officerToken = localStorage.getItem('officer_token');
    
    if (customerToken) {
      return new HttpHeaders().set('Authorization', `Bearer ${customerToken}`);
    } else if (officerToken) {
      return new HttpHeaders().set('Authorization', `Bearer ${officerToken}`);
    }
    
    return new HttpHeaders();
  }

  updateDeliveryStatus(bookingId: string, status: string): Observable<Booking> {
    return this.http.put<Booking>(`${this.baseUrl}/${bookingId}`, 
      { status }, 
      { headers: this.getAuthHeaders() }
    );
  }

  getBookingById(bookingId: string): Observable<Booking> {
    return this.http.get<Booking>(`${this.baseUrl}/${bookingId}`, 
      { headers: this.getAuthHeaders() }
    );
  }
} 