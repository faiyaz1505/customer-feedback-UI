import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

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

  getAllFeedback(adminId: number): Observable<ApiResponse<FeedbackPayload[]>> {
  return this.http.get<ApiResponse<FeedbackPayload[]>>(`${this.baseUrl}/admin/${adminId}`);
}

updateAdminFeedback(adminId: number, feedback: FeedbackPayload): Observable<ApiResponse<FeedbackPayload>> {
  return this.http.put<ApiResponse<FeedbackPayload>>(`${this.baseUrl}/admin/${adminId}`, feedback);
}

deleteFeedback(adminId: number, feedbackId: number): Observable<ApiResponse<any>> {
  return this.http.delete<ApiResponse<any>>(`${this.baseUrl}/admin/${adminId}/${feedbackId}`);
}

}