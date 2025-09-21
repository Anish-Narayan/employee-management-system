import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';   // Needed for *ngIf
import { EmployeeService } from '../../../core/services/employee.service';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule],   // 👈 Register it here
  template: `
    <h3>Employee Detail</h3>
    <div *ngIf="employee">
      <p>ID: {{ employee.id }}</p>
      <p>Name: {{ employee.name }}</p>
      <p>Role: {{ employee.role }}</p>
    </div>
  `,
})
export class EmployeeDetailComponent {
  employee: any;

  constructor(
    private route: ActivatedRoute,
    private employeeService: EmployeeService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.employee = this.employeeService.getEmployee(id);
  }
}
