
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, map } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  AuthUser,
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  CurrentUserResponse
} from '../../entities/Auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private router = inject(Router);

  private readonly apiUrl = `${environment.apiUrl}/auth`;

  // Current authenticated user
  private readonly _currentUser = signal<AuthUser | null>(null);

  readonly currentUser = this._currentUser.asReadonly();

  // Retrieve JWT token
  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  // Store JWT token
  private setAccessToken(token: string): void {
    localStorage.setItem('accessToken', token);
  }

  // Check authentication status
  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }

  // Register
  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/register`,
      data
    ).pipe(
      tap(response => {
        this.setAccessToken(response.data.token);
        this._currentUser.set(response.data.user);
      })
    );
  }

  // Login
  login(data: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      data
    ).pipe(
      tap(response => {
        this.setAccessToken(response.data.token);
        this._currentUser.set(response.data.user);
      })
    );
  }

  // Get current authenticated user
  getCurrentUser(): Observable<AuthUser> {
    return this.http.get<CurrentUserResponse>(
      `${this.apiUrl}/me`
    ).pipe(
      map(response => response.data.user),
      tap(user => this._currentUser.set(user))
    );
  }

  // Logout
  logout(): void {
    localStorage.removeItem('accessToken');
    this._currentUser.set(null);

    this.router.navigate(['/auth/login']);
  }
}
