import { Routes } from "@angular/router";
import { roleGuard } from "./guards/role.guard";
export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/login/login').then(
        (m) => m.LoginComponent,
      ),
  },
  {
    path: "dashboard",
    loadComponent: () =>
      import("./features/student-dashboard/student-dashboard.component").then(
        (m) => m.StudentDashboardComponent,
      ),
  },
  {
    path: 'courses',
    loadComponent: () =>
      import('./features/course-list/course-list').then(
        (m) => m.CourseListComponent,
      ),
  },
  {
    path: "courses/:id",
    loadComponent: () =>
      import("./features/course-detail/course-detail").then(
        (m) => m.CourseDetail,
      ),
  },
  {
    path: "instructor-dashboard",
    loadComponent: () =>
      import("./features/instructor-dashboard/instructor-dashboard").then(
        (m) => m.InstructorDashboard,
      ),
  },
  {
    path: 'enroll',
    loadComponent: () => import('./features/enrollment-form/enrollment-form').then(m => m.EnrollmentForm)
  },
  {
    path: 'enrollments',
    loadComponent: () =>
      import('./features/enrollment-list/enrollment-list').then(
        (m) => m.EnrollmentListComponent,
      ),
  },
  {
    path: 'students',
    loadComponent: () =>
      import('./features/student/student')
        .then(m => m.StudentComponent),
  },
  {
    path: 'grade-submission',
    loadComponent: () =>
      import('./features/grade-submission/grade-submission')
        .then(m => m.GradeSubmissionComponent),
  },
  { path: "", redirectTo: "dashboard", pathMatch: "full" },
  {
  path: 'admin/courses',
  loadComponent: () =>
    import('./features/course-list/course-list').then(
      (m) => m.CourseListComponent,
    ),
  canActivate: [roleGuard('Admin')],
},
{
  path: 'unauthorized',
  loadComponent: () =>
    import('./features/unauthorized/unauthorized').then((m) => m.Unauthorized),
},
];