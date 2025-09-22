// src/app/pages/dashboard/dashboard.component.ts

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { User } from '../../shared/models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule // Required for *ngIf
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  // Property to hold the current user's data
  currentUser: User | null = null;

  constructor(private auth: AuthService, private router: Router) {}

  // ngOnInit is a lifecycle hook that runs when the component is first initialized
  ngOnInit(): void {
    this.currentUser = this.auth.getCurrentUser();

    // In a real app with tokens, you'd also verify the user is still valid
    if (!this.currentUser) {
        // If for some reason there is no user, redirect to login
        this.router.navigate(['/login']);
    }
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}