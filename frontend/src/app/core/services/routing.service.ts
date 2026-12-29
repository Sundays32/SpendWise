
import { inject, Injectable, signal } from '@angular/core';
import { NavigationList } from '../../entities/NavigationList';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class RoutingService {
    public router = inject(Router);

    public navListObject: NavigationList[] = [
        { id: 0, name: 'Dashboard', icon: 'home', path: '/dashboard' },
        { id: 1, name: 'Expenses', icon: 'payment', path: '/expenses' },
        { id: 2, name: 'Categories', icon: 'work_outline', path: '/categories' },
        { id: 3, name: 'Reports', icon: 'bar_chart', path: '/reports' },
        { id: 4, name: 'Settings', icon: 'settings', path: '/settings' },
    ]
    constructor() { }

    public navigate(id: number) {
        const path = this.navListObject.find((item: NavigationList) => item.id === id)?.path;
        this.router.navigate([path])
    }

}
