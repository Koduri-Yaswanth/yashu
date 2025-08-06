import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequest, RegisterRequest, AuthResponse } from '../models/auth.model';
import { catchError, tap } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json'
    });
  }

  register(registerRequest: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, registerRequest, { headers: this.getHeaders() });
  }

  login(loginRequest: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, loginRequest, { headers: this.getHeaders() });
  }

  officerLogin(loginRequest: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/officer-login`, loginRequest, { headers: this.getHeaders() });
  }

  getCurrentUser(): any {
    // Check which token is available to determine the user type
    const customerToken = localStorage.getItem('customer_token');
    const officerToken = localStorage.getItem('officer_token');
    
    if (customerToken && !officerToken) {
      // Only customer is logged in
      const customerUser = localStorage.getItem('customer_user');
      return customerUser ? JSON.parse(customerUser) : null;
    } else if (officerToken && !customerToken) {
      // Only officer is logged in
      const officerUser = localStorage.getItem('officer_user');
      return officerUser ? JSON.parse(officerUser) : null;
    } else if (customerToken && officerToken) {
      // Both are logged in - return the most recently accessed one
      // For now, prioritize customer if both exist
      const customerUser = localStorage.getItem('customer_user');
      return customerUser ? JSON.parse(customerUser) : null;
    }
    return null;
  }

  getCurrentUserByRole(role: string): any {
    if (role === 'CUSTOMER') {
      const user = localStorage.getItem('customer_user');
      return user ? JSON.parse(user) : null;
    } else if (role === 'OFFICER') {
      const user = localStorage.getItem('officer_user');
      return user ? JSON.parse(user) : null;
    }
    return null;
  }

  getCurrentUserByRoute(route: string): any {
    // Determine which user to return based on the current route
    if (route.startsWith('/customer')) {
      return this.getCurrentUserByRole('CUSTOMER');
    } else if (route.startsWith('/officer')) {
      return this.getCurrentUserByRole('OFFICER');
    } else {
      // Default to customer if route is ambiguous
      return this.getCurrentUserByRole('CUSTOMER') || this.getCurrentUserByRole('OFFICER');
    }
  }

  isAuthenticated(): boolean {
    return !!(localStorage.getItem('customer_token') || localStorage.getItem('officer_token'));
  }

  isCustomerAuthenticated(): boolean {
    return !!localStorage.getItem('customer_token');
  }

  isOfficerAuthenticated(): boolean {
    return !!localStorage.getItem('officer_token');
  }

  logout(): void {
    // Clear both customer and officer sessions
    localStorage.removeItem('customer_token');
    localStorage.removeItem('customer_user');
    localStorage.removeItem('officer_token');
    localStorage.removeItem('officer_user');
  }

  logoutByRole(role: string): void {
    if (role === 'CUSTOMER') {
      localStorage.removeItem('customer_token');
      localStorage.removeItem('customer_user');
    } else if (role === 'OFFICER') {
      localStorage.removeItem('officer_token');
      localStorage.removeItem('officer_user');
    }
  }

  logoutCurrentRole(): void {
    // Determine which role to logout based on current route or context
    const customerToken = localStorage.getItem('customer_token');
    const officerToken = localStorage.getItem('officer_token');
    
    // If both are logged in, logout the one that's not being used
    if (customerToken && officerToken) {
      // This is a simplified approach - in a real app, you might want to use route detection
      // For now, we'll logout both to be safe
      this.logout();
    } else if (customerToken) {
      this.logoutByRole('CUSTOMER');
    } else if (officerToken) {
      this.logoutByRole('OFFICER');
    }
  }

  changePassword(passwordData: any): Observable<any> {
    const customerToken = localStorage.getItem('customer_token');
    const officerToken = localStorage.getItem('officer_token');
    const token = customerToken || officerToken;
    
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<any>(`${this.baseUrl}/change-password`, passwordData, { headers })
      .pipe(
        catchError(error => {
          return throwError(() => error);
        })
      );
  }
} 