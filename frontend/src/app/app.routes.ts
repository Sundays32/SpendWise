import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { Expenses } from './features/expenses/expenses';
import { Reports } from './features/reports/reports';
import { Assets } from './features/assets/assets';

export const routes: Routes = [
    {path:'dashboard', component:Dashboard},
    {path:'expenses', component:Expenses},
    {path:'assets', component:Assets},
    {path:'reports', component:Reports},
    {path:'settings', component:Expenses},
    {path:'**', component:Dashboard},
];
