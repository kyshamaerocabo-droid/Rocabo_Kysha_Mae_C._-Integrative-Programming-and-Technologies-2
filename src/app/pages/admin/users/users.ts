import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';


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

  
  searchText: string = '';
  editIndex: number | null = null;

  
  loginUsername: string = '';
  loginPassword: string = '';
  loginError: string = '';

  
  currentPage: Page = 'login';

  
  isLoggedIn: boolean = false;
  activeUsers: number = 0;
  newUsers: number = 0;

  
  loginForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    contact: ['', [Validators.required, Validators.pattern('^[0-9]{10,11}$')]],
    address: ['', Validators.required],
    role: ['Student', Validators.required]
  });

  
  filteredUsers() {
    if (!this.searchText) return this.users;

    return this.users.filter(u =>
      u.username.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  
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

    if (this.editIndex !== null) {
      
      this.users[this.editIndex] = newUser;
      this.editIndex = null;
      this.message = 'User updated!';
    } else {
      
      this.users.push(newUser);
      this.message = 'Registration successful!';
    }

    this.loginForm.reset({ role: 'Student' });
    this.submitted = false;
  }

  
  editUser(index: number) {
    const user = this.users[index];

    this.loginForm.patchValue({
      username: user.username,
      email: user.email,
      password: user.password,
      contact: user.contact,
      address: user.address,
      role: user.role
    });

    this.editIndex = index;
  }

  
  deleteUser(index: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.users.splice(index, 1);
    }
  }

  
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

  
  logout() {
    this.currentPage = 'login';
    this.isLoggedIn = false;

    this.loginUsername = '';
    this.loginPassword = '';
    this.loginError = '';
  }
}