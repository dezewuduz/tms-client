import { Component, inject, signal } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from "@angular/forms";

@Component({
  selector: "app-enrollment-form",
  standalone: true,
  imports: [ReactiveFormsModule], // Required — without this, Angular doesn't recognize form directives
  templateUrl: "./enrollment-form.html",
})
export class EnrollmentForm {
  // inject(FormBuilder) requests Angular's FormBuilder service.
  // Similar to constructor injection in .NET (like injecting ILogger in a C# class).
  private fb = inject(FormBuilder);

  // Tracks whether the form was submitted (to show a success message)
  submitted = signal(false);

  // fb.nonNullable.group({...}) creates a form object.
  // "nonNullable" ensures all values are typed as 'string' instead of 'string | null',
  // saving you from writing null-checks everywhere.
  //
  // Each field is defined as: [defaultValue, validators]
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

  // Shortcut so you can write "this.backups" instead of "this.form.controls.backupCourses"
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
    if (this.form.valid) {
      // getRawValue() gives the full form data, including any disabled fields.
      // .value would silently drop disabled fields — always use getRawValue() here.
      const payload = this.form.getRawValue();
      console.log("Enrollment payload:", payload);
      this.submitted.set(true);
    } else {
      // Forces Angular to show validation errors on every field,
      // not just ones the user has already clicked into.
      this.form.markAllAsTouched();
    }
  }
}