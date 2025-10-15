import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private apiUrl:string = `http://localhost:8080/location`;
  constructor() { }
}
