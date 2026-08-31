import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { CourseCard } from './course-card';
import { Course } from '../../models/course.model';

describe('CourseCard', () => {
  let component: CourseCard;
  let fixture: ComponentFixture<CourseCard>;

  const testCourse: Course = {
    id: 1,
    code: 'CSE-101',
    title: 'Advanced Web Dev',
    maxCapacity: 30,
    enrollmentCount: 12,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseCard],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseCard);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.componentRef.setInput('course', testCourse);
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should display the course title', async () => {
    fixture.componentRef.setInput('course', testCourse);
    await fixture.whenStable();
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Advanced Web Dev');
  });

  it('should emit enrollClicked event when button is clicked', async () => {
    fixture.componentRef.setInput('course', testCourse);
    await fixture.whenStable();
    fixture.detectChanges();

    let emittedCourse: Course | null = null;
    component.enrollClicked.subscribe((c: Course) => (emittedCourse = c));

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();
    await fixture.whenStable();

    expect(emittedCourse).toBeTruthy();
    expect(emittedCourse!.title).toBe('Advanced Web Dev');
  });
});
