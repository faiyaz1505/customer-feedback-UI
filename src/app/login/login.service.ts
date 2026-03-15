import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginResponse {
  status: string;
  statusMsg: string;
  errors: any;
  payload: User;   // ✅ payload is a User object, not boolean
}


export interface User {
  id: number;
  username: string;
  password: string;
  email: string;
  role: string;
}


@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private apiUrl = 'http://localhost:8080/auth/login'; // ✅ adjust to your backend endpoint

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl, { username, password });
  }
}