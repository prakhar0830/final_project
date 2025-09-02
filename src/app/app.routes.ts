import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Dasboard } from './dasboard/dasboard';
import { ProductList } from './product-list/product-list';
import { ProductForm } from './product-form/product-form';
import { HideProduct } from './hide-product/hide-product';
import { EditProduct } from './edit-product/edit-product';

export const routes: Routes = [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  {path:'dashboard', component: Dasboard,
    children:[
        {path:'products', component:ProductList},
        {path:'products/add', component:ProductForm}, 
        {path:'products/hide', component:HideProduct},
        {path:'products/edit/:id',component:EditProduct}
    ]
  },
  
];
 https://github.com/prakhar0830/final_project