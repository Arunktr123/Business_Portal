import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TagService {
  private apiUrl:string = `http://localhost:8080/tag`;

  constructor() { }
}
