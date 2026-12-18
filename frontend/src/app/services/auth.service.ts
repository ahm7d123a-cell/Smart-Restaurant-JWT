import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  username: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private token: string | null = null;
  private role: string | null = null;

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
    this.logout();
    return this.http.post<LoginResponse>('http://localhost:8081/auth/login', {
      username: username,
      password: password
    });
  }

  setAuthentication(response: LoginResponse): void {
    this.token = response.accessToken;
    this.role = response.role;
  }

  getToken(): string | null {
    return this.token;
  }

  isLoggedIn(): boolean {
    return this.token !== null;
  }

  hasAdminAccess(): boolean {
    return this.role === 'ADMIN';
  }

  canViewMenuItems(): boolean {
    return this.role === 'ADMIN' || this.role === 'USER';
  }

  logout(): void {
    this.token = null;
    this.role = null;
  }
}
