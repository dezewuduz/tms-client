import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EnrollmentListComponent } from './features/enrollment-list/enrollment-list';
import { DashboardSummary } from './features/dashboard-summary/dashboard-summary';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, EnrollmentListComponent, DashboardSummary],
  templateUrl: './app.html'
})
export class App {}