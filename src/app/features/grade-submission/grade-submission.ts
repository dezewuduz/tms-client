import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subject } from 'rxjs';
import { exhaustMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { GradeService, GradePayload } from '../../services/grade';

@Component({
  selector: 'tms-grade-submission',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatCardModule, MatProgressSpinnerModule,
  ],
  templateUrl: './grade-submission.html',
})
export class GradeSubmissionComponent {
  private api = inject(GradeService);
  private fb = inject(FormBuilder);

  gradeForm = this.fb.nonNullable.group({
    studentId: [101, [Validators.required, Validators.min(1)]],
    courseId: [302, [Validators.required, Validators.min(1)]],
    score: [88, [Validators.required, Validators.min(0), Validators.max(100)]],
  });

  isSubmitting = signal(false);
  submissionStatus = signal('');

  // Subject = a manual event stream. Template clicks push payloads into
  // it; exhaustMap below decides which ones actually reach the server.
  private submitClick$ = new Subject<GradePayload>();

  constructor() {
    this.submitClick$.pipe(
      // exhaustMap: while the inner HTTP call is in flight, every new
      // emission from submitClick$ is silently dropped. Rage-clicking
      // Submit 50 times still fires exactly one POST.
      exhaustMap((payload) => {
        this.isSubmitting.set(true);
        this.submissionStatus.set('Submitting grade to server...');
        return this.api.postGrade(payload);
      }),
      // takeUntilDestroyed: auto-unsubscribes when this component is
      // destroyed, so no dangling subscription leaks memory. Must be
      // called here in the constructor to pick up the injection context.
      takeUntilDestroyed()
    ).subscribe({
      next: (result) => {
        this.isSubmitting.set(false);
        this.submissionStatus.set(`Grade saved successfully! Record ID: ${result.id}`);
      },
      error: (err) => {
        this.isSubmitting.set(false);
        this.submissionStatus.set(`Submission failed: ${err.message || 'Server error'}`);
      },
    });
  }

  onSubmit() {
    if (this.gradeForm.invalid) return;
    const raw = this.gradeForm.getRawValue();
    this.submitClick$.next({
      studentId: Number(raw.studentId),
      courseId: Number(raw.courseId),
      score: Number(raw.score),
    });
  }
}