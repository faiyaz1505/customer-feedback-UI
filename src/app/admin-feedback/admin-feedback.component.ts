import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiResponse, FeedbackPayload, FeedbackService } from './admin.feedback.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-admin-feedback',
  imports: [FormsModule, CommonModule],
  templateUrl: './admin-feedback.component.html',
  styleUrl: './admin-feedback.component.css'
})
export class AdminFeedbackComponent  implements OnInit {
  feedbacks: FeedbackPayload[] = [];
  adminId!: number;
  message = '';
  messageClass = '';
  editId: number | null = null;
  editMsg = '';

  constructor(private route: ActivatedRoute, private router: Router, private feedbackService: FeedbackService) {}

  ngOnInit() {
    this.adminId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadFeedbacks();
  }

  loadFeedbacks() {
    this.feedbackService.getAllFeedback(this.adminId).subscribe({
      next: (res: ApiResponse<FeedbackPayload[]>) => {
        if (res.status === 'Success') {
          this.feedbacks = res.payload;
        } else {
          this.message = res.statusMsg;
          this.messageClass = 'error';
        }
      },
      error: () => {
        this.message = 'Error fetching feedbacks';
        this.messageClass = 'error';
      }
    });
  }

  startEdit(fb: FeedbackPayload) {
    this.editId = fb.feedbackId;
    this.editMsg = fb.feedbackMsg;
  }

  saveEdit(fb: FeedbackPayload) {
    const updated: FeedbackPayload = { ...fb, feedbackMsg: this.editMsg };

    this.feedbackService.updateAdminFeedback(this.adminId, updated).subscribe({
      next: () => {
        this.message = 'Feedback updated successfully!';
        this.messageClass = 'success';
        this.editId = null;
        this.loadFeedbacks(); // refresh list
      },
      error: () => {
        this.message = 'Error updating feedback';
        this.messageClass = 'error';
      }
    });
  }

  deleteFeedback(feedbackId: number) {
    this.feedbackService.deleteFeedback(this.adminId, feedbackId).subscribe({
      next: () => {
        this.message = 'Feedback deleted successfully!';
        this.messageClass = 'success';
        this.loadFeedbacks();
      },
      error: () => {
        this.message = 'Error deleting feedback';
        this.messageClass = 'error';
      }
    });
  }

  formatDate(dateStr: string): Date {
  const year = +dateStr.substring(0, 4);
  const month = +dateStr.substring(4, 6) - 1; // JS months are 0-based
  const day = +dateStr.substring(6, 8);
  return new Date(year, month, day);
}


  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

}
