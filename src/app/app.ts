import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { Dasboard } from './dasboard/dasboard';
import { ProductList } from './product-list/product-list';
import { ProductForm } from './product-form/product-form';
import { HideProduct } from './hide-product/hide-product';
import { ButtonSoundDirective } from './directives/button-sound';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'final_app';
}
