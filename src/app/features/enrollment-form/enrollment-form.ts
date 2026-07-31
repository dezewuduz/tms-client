import { Component, inject, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import {
  FormBuilder,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from "@angular/forms";

@Component({
  selector: "app-enrollment-form",
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: "./enrollment-form.html",
  styleUrl: "./enrollment-form.scss",
})
export class EnrollmentForm {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  submitted = signal(false);
  submitError = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    studentId: [
      "",
      [Validators.required, Validators.pattern("^STU-[0-9]{4}$")],
    ],
    courseId: ["", Validators.required],
    term: ["Fall 2026", Validators.required],
    notes: [""],
    backupCourses: this.fb.array<FormControl<string>>([]),
  });

  get backups() {
    return this.form.controls.backupCourses;
  }

  addBackup() {
    this.backups.push(
      this.fb.control("", {
        nonNullable: true,
        validators: Validators.required,
      }),
    );
  }

  removeBackup(index: number) {
    this.backups.removeAt(index);
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();

    // "STU-1234" -> 1234 (backend expects StudentId as an integer)
    const studentIdNumber = Number(raw.studentId.replace("STU-", ""));
    const courseIdNumber = Number(raw.courseId);

    this.submitError.set(null);

    this.http
      .post(`/api/courses/${courseIdNumber}/enrollments`, {
        studentId: studentIdNumber,
      })
      .subscribe({
        next: () => this.submitted.set(true),
        error: (err) => {
          console.error("Enrollment failed:", err);
          this.submitError.set(
            "Enrollment failed. Please check the details and try again.",
          );
        },
      });
  }
}