import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { RouterModule } from '@angular/router';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../apiservice/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
  ],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
})
export class ResetPasswordComponent implements OnInit {
  resetForm: FormGroup;
  hidePassword = true;
  hideConfirm = true;

  token = '';
  errorMsg = '';
  successMsg = '';
  message = '';
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private auth: AuthService,
    private router: Router
  ) {
    this.resetForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    });
  }
  
  ngOnInit() {
    this.token = this.route.snapshot.paramMap.get('token') || '';
    console.log("Token: ", this.token);
  }

  onSubmit() {
    if(this.resetForm.invalid) {
      this.resetForm.markAllAsTouched();
      return;
    }

    const { password, confirmPassword } = this.resetForm.value;

    if(password !== confirmPassword) {
      this.errorMsg = "Passwords do not match";
      return;
    }

    this.isLoading = true;

    this.auth.resetPassword(this.token, this.resetForm.value).subscribe({
      next: (res: any) => {
        this.successMsg = "Password reset successful!";
        this.errorMsg = '';
        this.isLoading = false;

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (err: any) => {
        this.errorMsg = err.error?.message || "Reset failed";
        this.successMsg = '';
        this.isLoading = false;
      }
    });
  }
}
