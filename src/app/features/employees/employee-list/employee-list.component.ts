import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';   // Needed for *ngFor
import { EmployeeService } from '../../../core/services/employee.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],   // 👈 Register it here
  template: `
    <h3>Employee List</h3>
    <ul>
      <li *ngFor="let emp of employees">
        {{ emp.id }} - {{ emp.name }} ({{ emp.role }})
      </li>
    </ul>
  `,
})
export class EmployeeListComponent {
  employees: any[] = [];

  constructor(private employeeService: EmployeeService) {
    this.employees = this.employeeService.getEmployees();
  }
}
