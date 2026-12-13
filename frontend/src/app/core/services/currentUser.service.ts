
import { Injectable, signal } from '@angular/core';
import { User } from '../../entities/User';

@Injectable({
    providedIn: 'root'
})
export class CurrentUserService {
    private currentUserSignal = signal<User>(
        {
            id: 0,
            name: 'Sandesh',
            role: 'admin'
        }
    );
    public currentUser = this.currentUserSignal.asReadonly();
    constructor() { }

}
