import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [MatFormFieldModule, ReactiveFormsModule, MatIcon, MatLabel, RouterLink],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private _snackBar = inject(MatSnackBar);
  public registerForm = this.fb.nonNullable.group({
    email: ['', Validators.required],
    name: ['', Validators.required],
    password: ['', Validators.required],
    confirmPassword: ['', Validators.required]
  });
  public hidePassword: boolean = true;
  public hideConfirmPassword: boolean = true;

  public register(): void {
    // console.log('login')
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.authService.register(this.registerForm.getRawValue()).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (error) => {
        this._snackBar.open(error.error?.message, 'Close', {
          duration: 4000,
          horizontalPosition: 'center', // or 'end'
          verticalPosition: 'bottom',
          panelClass: ['auth-snackbar'],
        });
        console.error(error.error?.message);
      }
    });
  }
}
