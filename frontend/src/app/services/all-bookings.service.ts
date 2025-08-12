import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BookingPage } from '../models/booking.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AllBookingsService {
  private baseUrl = 'http://localhost:8080/api/bookings/officer';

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

  getAllBookings(page: number, size: number): Observable<BookingPage> {
    const url = `${this.baseUrl}?page=${page}&size=${size}`;
    return this.http.get<BookingPage>(url, { headers: this.getAuthHeaders() });
  }
}