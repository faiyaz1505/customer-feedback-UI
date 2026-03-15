import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';

import { UserFeedbackComponent } from './user-feedback/user-feedback.component';
import { AdminFeedbackComponent } from './admin-feedback/admin-feedback.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: RegisterComponent },
    { path: 'user-feedback/:id', component: UserFeedbackComponent },
  { path: 'admin-dashboard/:id', component: AdminFeedbackComponent},

  { path: '', redirectTo: '/login', pathMatch: 'full' }
];

