import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private apiUrl:string="http://localhost:8080/category"

  constructor(private http:HttpClient) { }

  addCategory(newCategory:Category):Observable<Category>{
    return this.http.post<Category>(this.apiUrl,newCategory)
  }

  getAllCategory():Observable<Category[]>{
    return this.http.get<Category[]>(this.apiUrl)
  }
}

