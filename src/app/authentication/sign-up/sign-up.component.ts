import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RouterModule } from '@angular/router';

import { AuthService } from '../../apiservice/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatCheckboxModule,
  ],
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
})
export class SignUpComponent {
  signupForm: FormGroup;
  hidePassword = true;
  hideConfirmPassword = true;

  errorMsg = '';
  successMsg = '';
  isLoading = false;

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const form = control as FormGroup;

    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value ? null : { mismatch: true };

    return password === confirmPassword ? null : { mismatch: true };
  }

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    });
    this.signupForm.setValidators(this.passwordMatchValidator.bind(this));
  }

  onSignup() {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    if (this.signupForm.errors?.['mismatch']) {
      this.errorMsg = "Passwords do not match";
      return;
    }

    this.isLoading = true;

    this.auth.signup(this.signupForm.value).subscribe({
      next: (res: any) => {
        this.successMsg = "Signup successful!";
        this.errorMsg = '';
        this.isLoading = false;

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (err: any) => {
        const message = err.error?.message;

        if(message === "Admin already exists") {
          this.errorMsg = "Account already exists. Please login.";
        } else {
          this.errorMsg = message || "Signup failed";
        }
        this.successMsg = '';
        this.isLoading = false;
      }
    });
  }
}
