import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';

/* ================= TYPES ================= */
type Page = 'login' | 'register' | 'dashboard' | 'portfolio';

interface User {
  username: string;
  email: string;
  password: string;
  role: string;
  contact: string;
  address: string;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class Users {

  private fb = inject(FormBuilder);

  /* ================= USERS ================= */
  users: User[] = [
    {
      username: 'admin',
      email: 'admin@gmail.com',
      password: '1234',
      role: 'Admin',
      contact: '09123456789',
      address: 'Cebu'
    }
  ];

  message: string = '';
  submitted: boolean = false;

  /* ================= LOGIN ================= */
  loginUsername: string = '';
  loginPassword: string = '';
  loginError: string = '';

  /* ================= NAVIGATION ================= */
  currentPage: Page = 'login';

  /* ================= PORTFOLIO STATE (IMPORTANT FIX) ================= */
  isLoggedIn: boolean = false;
  activeUsers: number = 0;
newUsers: number = 0;

  /* ================= FORM ================= */
  loginForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    contact: ['', [Validators.required, Validators.pattern('^[0-9]{10,11}$')]],
    address: ['', Validators.required],
    role: ['Student', Validators.required]
  });

  /* ================= REGISTER ================= */
  register() {
    this.submitted = true;

    if (this.loginForm.invalid) {
      this.message = 'Please fill in all required fields.';
      return;
    }

    const formValue = this.loginForm.value;

    const newUser: User = {
      username: formValue.username ?? '',
      email: formValue.email ?? '',
      password: formValue.password ?? '',
      role: formValue.role ?? 'Student',
      contact: formValue.contact ?? '',
      address: formValue.address ?? ''
    };

    this.users.push(newUser);

    this.message = 'Registration successful!';
    this.loginForm.reset({ role: 'Student' });

    this.submitted = false;
  }

  /* ================= LOGIN ================= */
  login() {
    const foundUser = this.users.find(
      u => u.username === this.loginUsername && u.password === this.loginPassword
    );

    if (foundUser) {
      this.loginError = '';
      this.isLoggedIn = true;
      this.currentPage = 'dashboard';
    } else {
      this.loginError = 'Invalid username or password';
    }
  }

  /* ================= NAVIGATION ================= */
  goDashboard() {
    this.currentPage = 'dashboard';
  }

  goPortfolio() {
    this.currentPage = 'portfolio';
  }

  goRegister() {
    this.currentPage = 'register';
  }

  goLogin() {
    this.currentPage = 'login';
  }

  /* ================= LOGOUT ================= */
  logout() {
    this.currentPage = 'login';
    this.isLoggedIn = false;

    this.loginUsername = '';
    this.loginPassword = '';
    this.loginError = '';
  }
}