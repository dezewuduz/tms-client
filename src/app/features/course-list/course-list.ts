import { Component, inject } from '@angular/core';
import { CourseStore } from '../../store/course.store';
import { CourseCard } from '../../ui/course-card/course-card';
import { Course } from '../../models/course.model';

@Component({
  selector: 'tms-course-list',
  standalone: true,
  imports: [CourseCard],
  templateUrl: './course-list.html',
  styleUrl: './course-list.scss',
})
export class CourseListComponent {
  store = inject(CourseStore);

  constructor() {
    this.store.loadCourses();
  }

  onEnroll(course: Course) {
    // TODO: build enroll flow later
    console.log('Enroll clicked for', course.title);
  }

  onDelete(course: Course) {
    if (confirm(`Delete "${course.title}"?`)) {
      this.store.deleteCourse(course.id);
    }
  }
}