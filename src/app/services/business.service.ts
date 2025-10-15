import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BusinessService {
  private apiUrl:string = `http://localhost:8080/business`;

  constructor() { }
}
