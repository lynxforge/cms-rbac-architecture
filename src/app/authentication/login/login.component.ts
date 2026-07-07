import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Router, RouterModule } from '@angular/router';
import { AuthService, LoginResponse } from '../../apiservice/auth.service';
import { PermissionService } from '../../core/permissions/permission.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatCheckboxModule,
    RouterModule,
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  errorMsg = '';
  successMsg = '';
  isLoading = false;
  hide = true;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private permService: PermissionService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    if (this.auth.isLoggedIn()) {
      return;
    }

    const landingRoute = this.permService.getLandingRoute();

    this.router.navigate([landingRoute], {
      replaceUrl: true
    });
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    this.auth.login(this.loginForm.value).subscribe({
      next: (res: LoginResponse) => {
        this.successMsg = "Login successful";
        this.errorMsg = '';
        this.isLoading = false;

        this.auth.setSession(res.token, res.admin);

        const landingRoute = this.permService.getLandingRoute();

        setTimeout(() => {
          this.router.navigate([landingRoute], { replaceUrl: true });
        }, 500);
      },
      error: (err: HttpErrorResponse) => {
        const message = err.error?.message;

        if (message === "Invalid email or password") {
          this.errorMsg = "Invalid email or password";
        } else if (message === "Account is deactivated") {
          this.errorMsg = "Account is deactivated";
        } else {
          this.errorMsg = message || "Login failed";
        }

        this.successMsg = '';
        this.isLoading = false;
      }
    });
  }
}