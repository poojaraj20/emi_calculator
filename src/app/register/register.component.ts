import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  name: string = '';
  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  register() {
    if (!this.name || !this.email || !this.password) {
      alert('Please fill all fields');
      return;
    }

    let users = JSON.parse(localStorage.getItem('users') || '[]');

    const userExists = users.some((u: any) => u.email === this.email);
    if (userExists) {
      alert('User already exists');
      return;
    }

    users.push({ name: this.name, email: this.email, password: this.password });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful');

    this.router.navigate(['/login']);
  }
}
