import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { MenuComponent } from './menu/menu';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'menu', component: MenuComponent },
];
