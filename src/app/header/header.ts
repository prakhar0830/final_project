import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  constructor(private router: Router) {}

  logout() {
    // Clear login/session data
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('products'); // optional: clear products if you want

    // Redirect to login page
    this.router.navigate(['/login']);
  }

}
