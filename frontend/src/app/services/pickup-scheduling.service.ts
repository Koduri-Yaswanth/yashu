import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booking } from '../models/booking.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PickupSchedulingService {
  private baseUrl = 'http://localhost:8080/api/pickup-scheduling';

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

  updateSchedule(bookingId: string, pickupDateTime: string, dropDateTime: string): Observable<Booking> {
    return this.http.put<Booking>(`${this.baseUrl}/${bookingId}`, 
      { pickupDateTime, dropDateTime }, 
      { headers: this.getAuthHeaders() }
    );
  }

  getBookingById(bookingId: string): Observable<Booking> {
    return this.http.get<Booking>(`${this.baseUrl}/${bookingId}`, 
      { headers: this.getAuthHeaders() }
    );
  }
}