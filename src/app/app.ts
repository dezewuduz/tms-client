import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EnrollmentListComponent } from './features/enrollment-list/enrollment-list';
import { DashboardSummary } from './features/dashboard-summary/dashboard-summary';
import { EnrollmentStore } from './store/enrollment.store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, EnrollmentListComponent, DashboardSummary],
  templateUrl: './app.html'
})
export class App implements OnInit {
  private store = inject(EnrollmentStore);

  ngOnInit() {
    this.store.loadEnrollments();
    this.store.listenForLiveUpdates();
  }
}