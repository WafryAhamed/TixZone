import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register implements OnInit {
  registerForm!: FormGroup;
  loading = false;

  constructor(
    public formBuilder: FormBuilder,
    public router: Router,
    public authService: AuthService,
    public snackBar: MatSnackBar
  ) {
    if (this.authService.userValue) {
      this.router.navigate(['/']);
    }
  }

  ngOnInit() {
    this.registerForm = this.formBuilder.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['user', Validators.required]
    });
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      return;
    }

    this.loading = true;
    const { name, email, password, role } = this.registerForm.value;
    this.authService.register(name, email, password, role)
      .subscribe({
        next: () => {
          this.router.navigate(['/']);
          this.snackBar.open('Registration Successful!', 'Close', { duration: 3000 });
        },
        error: error => {
          this.snackBar.open(error.error.message || 'Registration Failed', 'Close', { duration: 3000 });
          this.loading = false;
        }
      });
  }
}

