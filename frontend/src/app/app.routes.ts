
import { Routes } from '@angular/router';

import { Dashboard } from './features/dashboard/dashboard';
import { Expenses } from './features/expenses/expenses';
import { Reports } from './features/reports/reports';
import { Categories } from './features/categories/categories';

import { Login } from './layouts/login/login';
import { MainLayout } from './layouts/main-layout/main-layout';

import { SignIn } from './layouts/login/sign-in/sign-in';
import { Register } from './layouts/login/register/register';
import { Forgotpw } from './layouts/login/forgotpw/forgotpw';

export const routes: Routes = [
  // Authentication layout
  {
    path: '',
    component: Login,
    children: [
      { path: 'login', component: SignIn },
      { path: 'register', component: Register },
      { path: 'forgotpw', component: Forgotpw },
      { path: '', component: SignIn }

    ]
  },

  // Main application layout
  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'expenses', component: Expenses },
      { path: 'categories', component: Categories },
      { path: 'reports', component: Reports }

      // Add Settings here when its component is ready.
    ]
  },

  // Default route
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Unknown routes
  { path: '**', redirectTo: 'login' }
];
