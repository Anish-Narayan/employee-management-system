import { Injectable } from '@angular/core';
import { Employee } from '../../shared/models/employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private employees: Employee[] = [
    { id: 1, name: 'Alice', role: 'Developer' },
    { id: 2, name: 'Bob', role: 'Designer' }
  ];

  getEmployees() {
    return this.employees;
  }

  getEmployee(id: number) {
    return this.employees.find(e => e.id === id);
  }

  addEmployee(emp: Employee) {
    this.employees.push(emp);
  }
}
