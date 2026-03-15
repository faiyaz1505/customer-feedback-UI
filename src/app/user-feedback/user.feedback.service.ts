import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface FeedbackPayload {
  feedbackDate: string;
  feedbackId: number;
  feedbackMsg: string;
  userId: string;
}

export interface ApiResponse<T> {
  status: string;
  statusMsg: string;
  errors: any;
  payload: T;
}





@Injectable({ providedIn: 'root' })
export class FeedbackService {
  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getUserFeedback(userId: number): Observable<ApiResponse<FeedbackPayload>> {
  return this.http.get<ApiResponse<FeedbackPayload>>(`${this.baseUrl}/user/${userId}`);
}

addFeedback(userId: number, feedback: { feedbackMsg: string }): Observable<ApiResponse<FeedbackPayload>> {
  return this.http.post<ApiResponse<FeedbackPayload>>(`${this.baseUrl}/user/${userId}`, feedback);
}

updateFeedback(userId: number, feedback: FeedbackPayload): Observable<ApiResponse<FeedbackPayload>> {
  return this.http.put<ApiResponse<FeedbackPayload>>(`${this.baseUrl}/user/${userId}`, feedback);

}
}