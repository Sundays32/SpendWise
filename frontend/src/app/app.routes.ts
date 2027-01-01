
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/login/login').then(m => m.Login),
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./layouts/login/sign-in/sign-in').then(m => m.SignIn)
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./layouts/login/register/register').then(m => m.Register)
      },
      {
        path: 'forgotpw',
        loadComponent: () =>
          import('./layouts/login/forgotpw/forgotpw').then(m => m.Forgotpw)
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout/main-layout').then(m => m.MainLayout),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard').then(m => m.Dashboard)
      },
      {
        path: 'expenses',
        loadComponent: () =>
          import('./features/expenses/expenses').then(m => m.Expenses)
      },
      {
        path: 'categories',
        loadComponent: () =>
          import('./features/categories/categories').then(m => m.Categories)
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./features/reports/reports').then(m => m.Reports)
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
