import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentRequest, PaymentResponse, InvoiceResponse } from '../models/payment.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private baseUrl = 'http://localhost:8080/api/payments';

  constructor(private http: HttpClient, private authService: AuthService) { }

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

  processPayment(paymentRequest: PaymentRequest): Observable<PaymentResponse> {
    return this.http.post<PaymentResponse>(this.baseUrl, paymentRequest, { headers: this.getAuthHeaders() });
  }

  generateInvoice(bookingId: string): Observable<InvoiceResponse> {
    const url = `${this.baseUrl}/${bookingId}/invoice`;
    return this.http.get<InvoiceResponse>(url, { headers: this.getAuthHeaders() });
  }

  getInvoiceDetails(bookingId: string): Observable<InvoiceResponse> {
    const url = `${this.baseUrl}/${bookingId}/invoice`;
    return this.http.get<InvoiceResponse>(url, { headers: this.getAuthHeaders() });
  }

  downloadInvoicePdf(bookingId: string): Observable<Blob> {
    const url = `${this.baseUrl}/invoice/${bookingId}/download`;
    return this.http.get(url, { 
      headers: this.getAuthHeaders(),
      responseType: 'blob'
    });
  }
} 