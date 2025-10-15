import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {
  private apiUrl:string = `http://localhost:8080/favorite`;
  constructor() { }
}
