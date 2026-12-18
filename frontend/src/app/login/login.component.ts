import { Router } from '@angular/router';
import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  login(): void {
    if (this.loading || !this.username || !this.password) return;
    this.errorMessage = '';
    this.loading = true;
    this.authService.login(this.username, this.password).subscribe({
      next: response => {
        this.authService.setAuthentication(response);
        this.loading = false;
        this.password = '';
        this.router.navigate(['/orders']);
      },
      error: error => {
        this.authService.logout();
        this.loading = false;
        this.password = '';
        this.showLoginError(error);
      }
    });
  }

  private showLoginError(error: { status: number }): void {
    if (error.status === 401) {
      this.errorMessage = 'Incorrect username or password.';
    } else if (error.status === 0) {
      this.errorMessage = 'Could not reach the restaurant API. Check the connection or CORS settings.';
    } else if (error.status === 403) {
      this.errorMessage = 'This account cannot access the restaurant system.';
    } else {
      this.errorMessage = 'Could not determine your permissions. Please try again.';
    }
  }
}
