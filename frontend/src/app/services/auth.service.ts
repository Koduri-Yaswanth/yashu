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
    const customerToken = localStorage.getItem('customer_token');
    const officerToken = localStorage.getItem('officer_token');
    
    if (customerToken && !officerToken) {
      const customerUser = localStorage.getItem('customer_user');
      return customerUser ? JSON.parse(customerUser) : null;
    } else if (officerToken && !customerToken) {
      const officerUser = localStorage.getItem('officer_user');
      return officerUser ? JSON.parse(officerUser) : null;
    } else if (customerToken && officerToken) {
      // Both tokens exist - determine user based on current route
      const currentRoute = window.location.pathname;
      if (currentRoute.startsWith('/officer')) {
        const officerUser = localStorage.getItem('officer_user');
        return officerUser ? JSON.parse(officerUser) : null;
      } else if (currentRoute.startsWith('/customer')) {
        const customerUser = localStorage.getItem('customer_user');
        return customerUser ? JSON.parse(customerUser) : null;
      } else {
        // Default to customer if route is ambiguous
        const customerUser = localStorage.getItem('customer_user');
        return customerUser ? JSON.parse(customerUser) : null;
      }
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
    if (route.startsWith('/customer')) {
      return this.getCurrentUserByRole('CUSTOMER');
    } else if (route.startsWith('/officer')) {
      return this.getCurrentUserByRole('OFFICER');
    } else {
      return this.getCurrentUserByRole('CUSTOMER') || this.getCurrentUserByRole('OFFICER');
    }
  }

  getCurrentUserByCurrentRoute(): any {
    const currentRoute = window.location.pathname;
    return this.getCurrentUserByRoute(currentRoute);
  }

  isMultiRoleAuthenticated(): boolean {
    return !!(localStorage.getItem('customer_token') && localStorage.getItem('officer_token'));
  }

  isAuthenticated(): boolean {
    const customerToken = localStorage.getItem('customer_token');
    const officerToken = localStorage.getItem('officer_token');
    
    if (customerToken && officerToken) {
      // Both tokens exist - check if we're on a valid route
      const currentRoute = window.location.pathname;
      if (currentRoute.startsWith('/officer') || currentRoute.startsWith('/customer')) {
        return true;
      }
      // If on ambiguous route, consider authenticated if either token exists
      return true;
    }
    
    return !!(customerToken || officerToken);
  }

  isCustomerAuthenticated(): boolean {
    const customerToken = localStorage.getItem('customer_token');
    if (!customerToken) return false;
    
    // If both tokens exist, check if we're on customer route
    const officerToken = localStorage.getItem('officer_token');
    if (officerToken) {
      const currentRoute = window.location.pathname;
      return currentRoute.startsWith('/customer');
    }
    
    return true;
  }

  isOfficerAuthenticated(): boolean {
    const officerToken = localStorage.getItem('officer_token');
    if (!officerToken) return false;
    
    // If both tokens exist, check if we're on officer route
    const customerToken = localStorage.getItem('customer_token');
    if (customerToken) {
      const currentRoute = window.location.pathname;
      return currentRoute.startsWith('/officer');
    }
    
    return true;
  }

  getCurrentToken(): string | null {
    const customerToken = localStorage.getItem('customer_token');
    const officerToken = localStorage.getItem('officer_token');
    
    if (customerToken && officerToken) {
      // Both tokens exist - determine which one to use based on current route
      const currentRoute = window.location.pathname;
      if (currentRoute.startsWith('/officer')) {
        return officerToken;
      } else if (currentRoute.startsWith('/customer')) {
        return customerToken;
      } else {
        // Default to customer token if route is ambiguous
        return customerToken;
      }
    }
    
    // Only one token exists
    if (customerToken) return customerToken;
    if (officerToken) return officerToken;
    
    return null;
  }

  getCustomerToken(): string | null {
    return localStorage.getItem('customer_token');
  }

  getOfficerToken(): string | null {
    return localStorage.getItem('officer_token');
  }

  getCurrentTokenByRole(role: string): string | null {
    if (role === 'CUSTOMER') {
      return localStorage.getItem('customer_token');
    } else if (role === 'OFFICER') {
      return localStorage.getItem('officer_token');
    }
    return null;
  }

  getTokenForRoute(route: string): string | null {
    if (route.startsWith('/customer')) {
      return this.getCurrentTokenByRole('CUSTOMER');
    } else if (route.startsWith('/officer')) {
      return this.getCurrentTokenByRole('OFFICER');
    }
    return this.getCurrentToken();
  }

  getTokenForCurrentRoute(): string | null {
    const currentRoute = window.location.pathname;
    return this.getTokenForRoute(currentRoute);
  }

  logout(): void {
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
    const customerToken = localStorage.getItem('customer_token');
    const officerToken = localStorage.getItem('officer_token');
    
    if (customerToken && officerToken) {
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