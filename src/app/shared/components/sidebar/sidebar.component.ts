import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  template: `
    <nav>
      <a routerLink="/dashboard">Dashboard</a> |
      <a routerLink="/employees">Employees</a> |
      <a routerLink="/login">Login</a>
    </nav>
  `,
})
export class SidebarComponent {}
