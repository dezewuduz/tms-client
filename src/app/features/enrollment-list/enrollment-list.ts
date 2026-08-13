import { Component, viewChild, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { EnrollmentStore } from '../../store/enrollment.store';
import { Enrollment } from '../../models/enrollment.model';

@Component({
  selector: 'tms-enrollment-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './enrollment-list.html',
  styleUrl: './enrollment-list.scss',
})
export class EnrollmentListComponent {
  store = inject(EnrollmentStore);
  private fb = inject(FormBuilder);

  displayedColumns = ['studentName', 'courseName', 'status', 'actions'];

  // MatTableDataSource bridges our store data into Material's rendering pipeline
  dataSource = new MatTableDataSource<Enrollment>();

  // viewChild.required() is Angular 22's signal-based replacement for @ViewChild.
  // Unlike the legacy decorator, these are signals — they update reactively when
  // Angular resolves the template queries. No ngAfterViewInit lifecycle hook needed.
  readonly paginator = viewChild.required(MatPaginator);
  readonly sort = viewChild.required(MatSort);

  // null = "add mode", holds an id = "edit mode" — the same form
  // is reused for both, this signal decides which branch onSubmit takes
  editingId = signal<string | null>(null);

  form = this.fb.group({
    studentName: ['', Validators.required],
    courseName: ['', Validators.required],
    status: ['Pending', Validators.required],
  });

  constructor() {
    // Effect 1: Push store entities into the Material data source whenever they change.
    // Every time the store updates (approve, load, rollback, add, update, delete),
    // this effect fires and the table re-renders with fresh data.
    effect(() => {
      this.dataSource.data = this.store.entities();
    });

    // Effect 2: Wire paginator and sort controls once Angular resolves the view queries.
    // Because viewChild returns a signal, this effect re-runs when the paginator
    // or sort directives become available — no manual lifecycle hook needed.
    effect(() => {
      this.dataSource.paginator = this.paginator();
      this.dataSource.sort = this.sort();
    });

    // Load enrollments on component creation
    this.store.loadEnrollments();
  }

  onEdit(row: Enrollment) {
    this.editingId.set(row.id);
    this.form.setValue({
      studentName: row.studentName,
      courseName: row.courseName,
      status: row.status,
    });
  }

  onDelete(id: string) {
    if (confirm('Delete this enrollment?')) {
      this.store.deleteEnrollment(id);
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    const value = this.form.getRawValue();

    const id = this.editingId();
    if (id) {
      this.store.updateEnrollment({ id, changes: value as Partial<Enrollment> });
    } else {
      this.store.addEnrollment({
        ...value,
        studentId: 0,
        courseId: 0,
        enrolledAt: new Date().toISOString(),
      } as Omit<Enrollment, 'id'>);
    }
    this.resetForm();
  }

  resetForm() {
    this.editingId.set(null);
    this.form.reset({ studentName: '', courseName: '', status: 'Pending' });
  }
}