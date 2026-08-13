import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { StudentStore } from '../../store/student.store';

@Component({
  selector: 'tms-student',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatTableModule,
  ],
  templateUrl: './student.html',
})
export class StudentComponent {
  store = inject(StudentStore);
  private fb = inject(FormBuilder);

  displayedColumns = ['registrationNumber', 'name', 'gpa', 'isActive'];

  form = this.fb.nonNullable.group({
    registrationNumber: ['', Validators.required],
    name: ['', Validators.required],
    gpa: [0, [Validators.required, Validators.min(0), Validators.max(4)]],
    isActive: [true],
  });

  constructor() {
    this.store.loadStudents();
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.store.addStudent(this.form.getRawValue());
    this.form.reset({ registrationNumber: '', name: '', gpa: 0, isActive: true });
  }
}