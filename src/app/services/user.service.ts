import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { User } from "../models/user.model";


@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl:string = `http://localhost:8080/user`;

  constructor(private http:HttpClient) { }
  getUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}`);
  }

  // Create a new user
  createUser(newuser: User): Observable<User> {
    return this.http.post<User>(this.apiUrl + "/register", newuser);
  }

  // Get a user by ID
  getUserById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // Update a user by ID
  updateUser(id: string, user: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, user);
  }

  // Delete a user by ID
  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
