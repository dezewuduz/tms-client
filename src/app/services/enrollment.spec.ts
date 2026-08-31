import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { EnrollmentService } from './enrollment';
import { environment } from '../../environments/environment';

describe('EnrollmentService', () => {
  let service: EnrollmentService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(EnrollmentService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getAll() issues GET /api/v2/enrollments and maps the response', async () => {
    const result = firstValueFrom(service.getAll());

    const req = httpMock.expectOne((r) => r.url.endsWith('/v2/enrollments'));
    expect(req.request.method).toBe('GET');

    req.flush([
      {
        id: '1',
        studentId: 11,
        studentName: 'Abeba',
        courseId: 101,
        courseName: 'Intro to CS',
        status: 'Pending',
        enrolledAt: '2026-08-12T10:00:00Z',
      },
      {
        id: '2',
        studentId: 12,
        studentName: 'Kebede',
        courseId: 102,
        courseName: 'Data Structures',
        status: 'Approved',
        enrolledAt: '2026-08-12T10:05:00Z',
      },
    ]);

    const enrollments = await result;
    expect(enrollments).toHaveLength(2);
    expect(enrollments[0].courseName).toBe('Intro to CS');
  });

  it('approve(id) issues POST /api/v2/enrollments/{id}/approve', async () => {
    const result = firstValueFrom(service.approve('42'));

    const req = httpMock.expectOne((r) => r.url.endsWith('/v2/enrollments/42/approve'));
    expect(req.request.method).toBe('POST');

    req.flush(null);

    await result;
    expect(req.request.method).toBe('POST');
  });
});
