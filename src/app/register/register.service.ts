import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface SignupResponse {
  status: string;
  statusMsg: string;
  errors: any;
  payload: {
    username: string;
    password: string;
    email: string;
    role: string;
    id: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class SignupService {
  private apiUrl = 'http://localhost:8080/auth/register'; 

  constructor(private http: HttpClient) {}

  register(user: { username: string; password: string; email: string; role: string }): Observable<SignupResponse> {
    return this.http.post<SignupResponse>(this.apiUrl, user);
  }
}