import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'tms-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  errorMessage = signal('');
  showPassword = signal(false);
  submitting = signal(false);

  form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  async onSubmit() {
  if (this.form.invalid) return;
  this.errorMessage.set('');
  this.submitting.set(true);

  try {
    await this.auth.login(this.form.getRawValue());
    if (this.auth.hasRole('Instructor') || this.auth.hasRole('Admin')) {
      this.router.navigate(['/instructor-dashboard']);
    } else {
      this.router.navigate(['/dashboard']);
    }
  } catch (err: any) {
    this.errorMessage.set(err?.error?.detail ?? 'Login failed.');
  } finally {
    this.submitting.set(false);
  }
}
}