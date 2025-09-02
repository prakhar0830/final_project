import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ButtonSoundDirective } from '../directives/button-sound';
import { Location } from '@angular/common';
@Component({
  selector: 'app-header',
  imports: [RouterModule,ButtonSoundDirective],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  constructor(private router: Router,  private location: Location) {}

  logout() {
    
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('products'); 

    
    this.router.navigate(['/login']);
  }

    goBack() {
    this.location.back();
  }

}
