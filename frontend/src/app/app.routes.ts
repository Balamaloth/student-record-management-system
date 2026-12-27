import { Routes } from '@angular/router';
import { App } from './app';
import { Login } from './components/login/login';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: '', component: App, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];