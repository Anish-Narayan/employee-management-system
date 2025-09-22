// src/app/pages/register/register.component.ts

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  username = '';
  password = '';
  confirmPassword = '';
  errorMessage = '';
  isLoading = false;

  constructor(private auth: AuthService, private router: Router) {}

  register(): void {
    this.errorMessage = '';
    if (!this.username || !this.password) {
      this.errorMessage = 'Username and password are required.';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    this.isLoading = true;

    // Now this will work because auth.register() returns an Observable
    this.auth.register(this.username, this.password).subscribe({
      // This function runs on a successful response from the Observable
      next: (response) => {
        this.isLoading = false;
        alert('Registration successful! Please log in.');
        this.router.navigate(['/login']);
      },
      // This function runs when the Observable emits an error
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err; // The error message comes directly from the service
      }
    });
  }
}