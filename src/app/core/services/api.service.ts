import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ApiService {
  getData() {
    return { message: 'API Service Working (hardcoded)' };
  }
}
