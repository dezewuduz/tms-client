import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { EnrollmentStore } from './enrollment.store';
import { EnrollmentService } from '../services/enrollment';
import { Enrollment } from '../models/enrollment.model';

describe('EnrollmentStore', () => {
  let store: InstanceType<typeof EnrollmentStore>;

  const testEnrollments: Enrollment[] = [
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
    {
      id: '3',
      studentId: 13,
      studentName: 'Tigist',
      courseId: 103,
      courseName: 'Web Development',
      status: 'Pending',
      enrolledAt: '2026-08-12T10:10:00Z',
    },
  ];

  beforeEach(() => {
    const enrollmentServiceMock = {
      getAll: () => of(testEnrollments),
    };

    TestBed.configureTestingModule({
      providers: [
        { provide: EnrollmentService, useValue: enrollmentServiceMock },
      ],
    });

    store = TestBed.inject(EnrollmentStore);
  });

  it('should be created', () => {
    expect(store).toBeTruthy();
  });

  it('entities() reflects seeded data length and first row courseName', () => {
    store.loadEnrollments();

    expect(store.entities().length).toBe(3);
    expect(store.entities()[0].courseName).toBe('Intro to CS');
  });

  it('pendingCount() returns the correct count of Pending enrollments', () => {
    store.loadEnrollments();

    expect(store.pendingCount()).toBe(2);
  });
});
