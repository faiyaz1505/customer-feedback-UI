import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiResponse, FeedbackPayload, FeedbackService } from './user.feedback.service';
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-user-feedback',
  standalone: true,

  imports: [FormsModule, CommonModule, HeaderComponent],
  templateUrl: './user-feedback.component.html',
  styleUrl: './user-feedback.component.css'
})
export class UserFeedbackComponent implements OnInit  {
  feedbackMsg = '';
  hasFeedback = false;
  userId!: number;
  message = '';
  messageClass = '';
  currentFeedback!: FeedbackPayload;
  

  constructor(private route: ActivatedRoute, private feedbackService: FeedbackService,private router: Router) {}

  ngOnInit() {
  this.userId = Number(this.route.snapshot.paramMap.get('id'));
  console.log(this.userId);
  

  this.feedbackService.getUserFeedback(this.userId).subscribe({
    next: (res: ApiResponse<FeedbackPayload>) => {   
      console.log(res);
      
      if (res.status!="Failure") {
        this.hasFeedback = true;
        this.currentFeedback = res.payload;

        this.feedbackMsg = res.payload.feedbackMsg;
      } else {
        this.hasFeedback = false;
      }
    },
    error: () => {
      this.hasFeedback = false;
    }
  });
}

  onSubmit() {
    console.log(this.hasFeedback);
    
  if (this.hasFeedback) {
    // Update existing feedback
    const updated: FeedbackPayload = {
        ...this.currentFeedback,
        feedbackMsg: this.feedbackMsg   // overwrite message
      };

      this.feedbackService.updateFeedback(this.userId, updated).subscribe({
        next: () => {
          this.message = 'Feedback updated successfully!';
          this.messageClass = 'success';
        },
        error: () => {
          this.message = 'Error updating feedback';
          this.messageClass = 'error';
        }
      });

  } else {
    // Add new feedback
    this.feedbackService.addFeedback(this.userId, { feedbackMsg: this.feedbackMsg }).subscribe({
      next: () => {
        this.message = 'Feedback added successfully!';
        this.messageClass = 'success';
        this.ngOnInit();
      },
      error: () => {
        this.message = 'Error adding feedback';
        this.messageClass = 'error';
      }
    });
    
  }
}

logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }



}
