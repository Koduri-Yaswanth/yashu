import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Feedback, FeedbackResponse, FeedbackPage } from '../models/feedback.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private baseUrl = 'http://localhost:8080/api/feedback';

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

  getAllFeedbacks(page: number, size: number): Observable<Feedback[]> {
    const url = `${this.baseUrl}/officer/all?page=${page}&size=${size}`;
    console.log('Calling feedback service with URL:', url);
    console.log('Headers:', this.getAuthHeaders());
    
    return this.http.get<Feedback[]>(url, { headers: this.getAuthHeaders() });
  }

  addFeedback(feedbackRequest: any): Observable<FeedbackResponse> {
    return this.http.post<FeedbackResponse>(`${this.baseUrl}/add`, feedbackRequest, { headers: this.getAuthHeaders() });
  }
} 