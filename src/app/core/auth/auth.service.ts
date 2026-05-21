import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { tap } from 'rxjs';

import {
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
  User,
} from '../models';

const TOKEN_KEY = 'ecommerce_token';
const USER_KEY = 'ecommerce_user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly apiUrl = 'http://localhost:3000/api/v1/auth';
  private readonly tokenSignal = signal<string | null>(this.getStoredToken());
  private readonly userSignal = signal<User | null>(this.getStoredUser());

  readonly token = this.tokenSignal.asReadonly();
  readonly user = this.userSignal.asReadonly();
  readonly isLoggedIn = computed(() => Boolean(this.tokenSignal()));
  readonly isAdmin = computed(() => this.userSignal()?.role === 'admin');

  constructor(private readonly http: HttpClient) {}

  login(payload: LoginPayload) {
    return this.http
      .post<LoginResponse>(`${this.apiUrl}/login`, {
        ...payload,
        phone: payload.phone.trim(),
      })
      .pipe(
        tap((response) => {
          this.setSession(response.data, response.user);
        }),
      );
  }

  register(payload: RegisterPayload) {
    const cleanedPayload = Object.fromEntries(
      Object.entries(payload)
        .map(([key, value]) => [
          key,
          typeof value === 'string' ? value.trim() : value,
        ])
        .filter(([, value]) => value !== ''),
    ) as RegisterPayload;

    return this.http
      .post<RegisterResponse>(`${this.apiUrl}/register`, cleanedPayload)
      .pipe(
        tap((response) => {
          this.setSession(response.token, response.newUser);
        }),
      );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.tokenSignal.set(null);
    this.userSignal.set(null);
  }

  private setSession(token: string, user?: User) {
    localStorage.setItem(TOKEN_KEY, token);
    this.tokenSignal.set(token);

    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      this.userSignal.set(user);
    }
  }

  private getStoredToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  private getStoredUser() {
    const storedUser = localStorage.getItem(USER_KEY);

    if (!storedUser) {
      return null;
    }

    try {
      return JSON.parse(storedUser) as User;
    } catch {
      localStorage.removeItem(USER_KEY);
      return null;
    }
  }
}
