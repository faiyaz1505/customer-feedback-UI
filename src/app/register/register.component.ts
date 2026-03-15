import { Component } from '@angular/core';
import { SignupService } from './register.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule,RouterLink,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  username = '';
  email = '';
  password = '';
  confirmPassword = '';
  role = 'User'; 
  message = '';
  messageClass = '';

  constructor(private signupService: SignupService) {}

  onSubmit() {
    if (this.password !== this.confirmPassword) {
      this.message = 'Passwords do not match!';
      this.messageClass = 'error';
      return;
    }

    const payload = {
      username: this.username,
      password: this.password,
      email: this.email,
      role: this.role
    };

    this.signupService.register(payload).subscribe({
      next: (res) => {
        if (res.status === 'Success') {
          this.message = res.statusMsg; 
        } else {
          this.message = 'Registration failed';
          this.messageClass = 'error';
        }
      },
      error: (err) => {
        this.message = 'Error: ' + err.message;
      }
    });
  }


}
