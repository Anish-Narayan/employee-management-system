// src/app/login/login.component.ts

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule // Required for ngModel
  ],
  templateUrl: './login.component.html',   // 👈 Link to the HTML file
  styleUrls: ['./login.component.css']      // 👈 Link to the CSS file
})
export class LoginComponent {
  username = '';
  password = '';

  // AuthService and Router are injected via the constructor
  constructor(private auth: AuthService, private router: Router) {}

  login(): void {
    if (this.auth.login(this.username, this.password)) {
      // On successful login, navigate to the dashboard
      this.router.navigate(['/dashboard']);
    } else {
      alert('Invalid credentials');
    }
  }
}