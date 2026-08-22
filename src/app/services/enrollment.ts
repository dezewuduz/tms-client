import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Enrollment } from '../models/enrollment.model';
import { environment } from '../../environments/environment';
@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private http = inject(HttpClient);
private baseUrl = `${environment.apiUrl}/v2/enrollments`;
  getAll(): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(this.baseUrl);
  }

  approve(id: string): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${id}/approve`, {});
  }

  create(enrollment: Omit<Enrollment, 'id'>): Observable<Enrollment> {
    return this.http.post<Enrollment>(this.baseUrl, enrollment);
  }

  update(id: string, changes: Partial<Enrollment>): Observable<Enrollment> {
    return this.http.put<Enrollment>(`${this.baseUrl}/${id}`, changes);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}