import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoginService } from './login.service';
import { Router, RouterLink } from '@angular/router';
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, HeaderComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  username: string = '';
  password: string = '';
  message: string = '';

  constructor(private loginService: LoginService,private router: Router) {}


  onSubmit() {
    this.loginService.login(this.username, this.password).subscribe({
      next: (res) => {
        if (res.status=="Success") {
          this.message = res.statusMsg; 
          const user = res.payload;
          localStorage.setItem('role', JSON.stringify(res.payload));
          if (user.role === 'User') {
            this.router.navigate(['/user-feedback', user.id]);
          } else if (user.role === 'Admin') {
            this.router.navigate(['/admin-dashboard', user.id]);
          }


          // ✅ You can redirect to dashboard here
        } else {
          this.message = 'Invalid credentials';
        }
      },
      error: (err) => {
        this.message = 'Login failed: ' + err.message;
      }
    });
  }



}
