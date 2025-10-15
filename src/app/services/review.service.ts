import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Review } from '../models/review.model';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private apiUrl:string = `http://localhost:8080/review`;
  constructor(private http:HttpClient) { }

  createRegister(newReview:Review){

  }
}
