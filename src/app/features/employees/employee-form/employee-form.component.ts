import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';  // Needed for ngModel
import { EmployeeService } from '../../../core/services/employee.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [FormsModule],   // 👈 Register FormsModule
  template: `
    <h3>Add Employee</h3>
    <form (ngSubmit)="addEmployee()">
      <input [(ngModel)]="name" name="name" placeholder="Name" />
      <input [(ngModel)]="role" name="role" placeholder="Role" />
      <button type="submit">Add</button>
    </form>
  `,
})
export class EmployeeFormComponent {
  name = '';
  role = '';

  constructor(private employeeService: EmployeeService) {}

  addEmployee() {
    const id = Date.now();
    this.employeeService.addEmployee({ id, name: this.name, role: this.role });
    alert('Employee Added!');
    this.name = '';
    this.role = '';
  }
}
