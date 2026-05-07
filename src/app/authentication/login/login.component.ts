import { Inject, PLATFORM_ID, Component, OnInit } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Router, RouterModule } from '@angular/router';

import { AuthService } from '../../apiservice/auth.service';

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
export class LoginComponent {
  loginForm: FormGroup;
  errorMsg = '';
  successMsg = '';
  isLoading = false;
  hide = true;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      if (sessionStorage.getItem('token')) {
        this.router.navigate(['/dashboard']);
      }
    }
  }

  onLogin() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    this.auth.login(this.loginForm.value).subscribe({
      next: (res: any) => {
        this.successMsg = "Login successful";
        this.errorMsg = '';
        this.isLoading = false;

        sessionStorage.setItem('token', res.token);
        sessionStorage.setItem('email', this.loginForm.value.email);
        sessionStorage.setItem('role', res.admin.role);
        sessionStorage.setItem('permissions', JSON.stringify(res.admin.permissions || []));

        this.auth.setLoginState(true);

        setTimeout(() => {
          this.router.navigate(['/dashboard'], { replaceUrl: true });
        }, 1000);
      },
      error: (err: any) => {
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
