import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Router } from '@angular/router';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dasboard',
  imports: [Header,],
  templateUrl: './dasboard.html',
  styleUrl: './dasboard.css'
})
export class Dasboard {
 constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('token');   // ✅ clear token
    this.router.navigate(['/login']);   // redirect to login
  }
}
