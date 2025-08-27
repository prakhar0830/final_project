// import { Injectable } from '@angular/core';
// import { CanActivate, Router, UrlTree } from '@angular/router';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthGuard implements CanActivate {
//   constructor(private router: Router) {}

//   canActivate(): boolean | UrlTree {
//     const isLoggedIn = localStorage.getItem('isLoggedIn');

//     if (isLoggedIn === 'true') {
//       return true; // allow access
//     } else {
//       // redirect to login page
//       return this.router.parseUrl('/login');
//     }
//   }
// }
