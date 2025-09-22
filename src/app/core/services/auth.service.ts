// src/app/core/services/auth.service.ts

import { Injectable } from '@angular/core';
import { Observable, of, throwError, timer } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
    logout() {
        throw new Error('Method not implemented.');
    }
    getCurrentUser(): import("../../shared/models/user.model").User | null {
        throw new Error('Method not implemented.');
    }
  // A mock "database" of users
  private existingUsers = ['admin', 'testuser'];
    isAuthenticated: any;

  constructor() {}

  /**
   * The register method now correctly returns an Observable.
   * In a real app, this would return an HttpClient request, which is also an Observable.
   */
  register(username: string, password: string): Observable<{ success: boolean }> {
    // We use `timer(1000)` to simulate a 1-second network delay
    return timer(1000).pipe(
      switchMap(() => {
        // Check if the username is already taken
        if (this.existingUsers.includes(username.toLowerCase())) {
          // If so, return an Observable that emits an error.
          // This will trigger the `error` callback in the component's .subscribe()
          return throwError(() => 'Username already exists. Please choose another one.');
        } else {
          // If registration is successful, add the user and return an
          // Observable that emits a success object. This will trigger the `next` callback.
          this.existingUsers.push(username.toLowerCase());
          console.log('Registered Users:', this.existingUsers);
          return of({ success: true });
        }
      })
    );
  }

  // Your other methods like login would go here
  login(username: string, password: string): boolean {
    if (username === 'admin' && password === 'password') {
      return true;
    }
    return false;
  }
}