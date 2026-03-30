import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { Login } from './auth/login/login';
import { Home } from './dashboard/home/home';

export const routes = [
  { path: '', component: Login },
  { path: 'dashboard', component: Home, canActivate: [authGuard] }
];
