import { Injectable, inject, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { firstValueFrom } from "rxjs";
import { environment } from "../../environments/environment";

export interface TmsUser {
  email: string;
  displayName: string;
  role: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}

@Injectable({ providedIn: "root" })
export class AuthService {
  private http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/v1/auth`;

  private accessToken = signal<string | null>(null);
  currentUser = signal<TmsUser | null>(null);

  getAccessToken(): string | null {
    return this.accessToken();
  }

  hasRole(role: string): boolean {
    const user = this.currentUser();
    return user?.role === role || user?.role === "Admin";
  }

  async login(credentials: LoginRequest): Promise<void> {
    const res = await firstValueFrom(
      this.http.post<AuthResponse>(`${this.base}/login`, credentials)
    );

    this.accessToken.set(res.accessToken);

    // Decode claims directly from the JWT payload
    const payload = JSON.parse(atob(res.accessToken.split(".")[1]));

    this.currentUser.set({
      email: payload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"] || payload.email,
      displayName: payload.FirstName || payload.email || "User",
      role: payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] || payload.role || "Student"
    });
  }

  logout(): void {
    this.accessToken.set(null);
    this.currentUser.set(null);
  }
}