import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  
})
export class App {

  username: string = '';
  password: string = '';
  errorMessage: string = '';

  currentPage: string = 'login'; 

  login() {
    if (this.username === 'admin' && this.password === '1234') {
      this.errorMessage = '';
      this.currentPage = 'dashboard';
    } else {
      this.errorMessage = 'Invalid username or password';
    }
  }

  logout() {
    this.currentPage = 'login';
    this.username = '';
    this.password = '';
  }

}
