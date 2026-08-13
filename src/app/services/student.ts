import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student.model';

export interface CreateStudentPayload {
  registrationNumber: string;
  name: string;
  gpa: number;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:5053/api/students';

  getAll(): Observable<Student[]> {
    return this.http.get<Student[]>(this.baseUrl);
  }

  create(student: CreateStudentPayload): Observable<Student> {
    return this.http.post<Student>(this.baseUrl, student);
  }
}