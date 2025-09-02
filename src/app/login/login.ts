import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FormBuilder,FormGroup,Validator, } from '@angular/forms';
import { MatCard } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { ButtonSoundDirective } from '../directives/button-sound';
import { MaterialModule } from "../material.module";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, MatCard, MatInputModule, ButtonSoundDirective, MaterialModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

   loginForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      

      
      if (email === 'admin@example.com' && password === '123456') {
        localStorage.setItem('token', 'my-secret-token');
        this.router.navigate(['/dashboard']);
      } else {
        alert('Invalid Credentials');
      }
    }
  }
}



