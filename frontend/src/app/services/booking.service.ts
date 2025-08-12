import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booking, BookingResponse, BookingPage } from '../models/booking.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private baseUrl = 'http://localhost:8080/api/bookings';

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

  private getOfficerHeaders(): HttpHeaders {
    const officerToken = localStorage.getItem('officer_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${officerToken}`
    });
  }

  createBooking(bookingData: any): Observable<BookingResponse> {
    return this.http.post<BookingResponse>(`${this.baseUrl}`, bookingData, {
      headers: this.getAuthHeaders()
    });
  }

  createOfficerBooking(bookingData: any): Observable<BookingResponse> {
    return this.http.post<BookingResponse>(`${this.baseUrl}/officer`, bookingData, {
      headers: this.getOfficerHeaders()
    });
  }

  getCustomerBookings(page: number, size: number): Observable<BookingPage> {
    const url = `${this.baseUrl}/customer?page=${page}&size=${size}`;
    return this.http.get<BookingPage>(url, { headers: this.getAuthHeaders() });
  }

  getAllBookings(page: number, size: number): Observable<BookingPage> {
    const url = `${this.baseUrl}/officer?page=${page}&size=${size}`;
    return this.http.get<BookingPage>(url, { headers: this.getAuthHeaders() });
  }

  getBookingById(bookingId: string): Observable<Booking> {
    return this.http.get<Booking>(`${this.baseUrl}/${bookingId}`, { headers: this.getAuthHeaders() });
  }

  updateBooking(booking: Booking): Observable<Booking> {
    return this.http.put<Booking>(`${this.baseUrl}/${booking.id}`, booking, { headers: this.getAuthHeaders() });
  }
} 