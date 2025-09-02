
import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Router, NavigationEnd } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dasboard',
  imports: [Header,CommonModule],
  templateUrl: './dasboard.html',
  styleUrl: './dasboard.css'
})
export class Dasboard {
  isLandingPage = false;

  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.isLandingPage = this.router.url === '/dashboard';
      }
    });
  }

  logout() {
    localStorage.removeItem('token');   
    this.router.navigate(['/login']);   
  }
}
