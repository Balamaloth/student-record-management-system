
import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface LoginResponse {
  token: string;
  email: string;
  role: 'USER';
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly apiUrl =
    'https://student-record-management-system-2ug5.onrender.com/api/auth';

  readonly isAuthenticated = signal(
    !!sessionStorage.getItem('sms_token')
  );

  readonly email = signal(
    sessionStorage.getItem('sms_email') ?? ''
  );

  readonly role = signal(
    sessionStorage.getItem('sms_role') ?? ''
  );

  constructor(private http: HttpClient) {}

  get token(): string | null {
    return sessionStorage.getItem('sms_token');
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/login`,
      { email, password }
    ).pipe(
      tap(response => {
        sessionStorage.setItem('sms_token', response.token);
        sessionStorage.setItem('sms_email', response.email);
        sessionStorage.setItem('sms_role', response.role);

        this.email.set(response.email);
        this.role.set(response.role);
        this.isAuthenticated.set(true);
      })
    );
  }

  logout(): void {
    sessionStorage.removeItem('sms_token');
    sessionStorage.removeItem('sms_email');
    sessionStorage.removeItem('sms_role');

    this.email.set('');
    this.role.set('');
    this.isAuthenticated.set(false);
  }
}
