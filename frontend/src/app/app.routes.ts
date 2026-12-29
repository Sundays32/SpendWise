import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { Expenses } from './features/expenses/expenses';
import { Reports } from './features/reports/reports';
import { Categories } from './features/categories/categories';

export const routes: Routes = [
    { path: 'dashboard', component: Dashboard },
    { path: 'expenses', component: Expenses },
    { path: 'categories', component: Categories },
    { path: 'reports', component: Reports },
    { path: 'settings', component: Expenses },
    { path: '**', component: Dashboard },
];
