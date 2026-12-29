import { Component, inject } from '@angular/core';
import { User } from '../../entities/User';
import { CurrentUserService } from '../../core/services/currentUser.service';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  public currentUserService = inject(CurrentUserService);
  public user: User = this.currentUserService.currentUser();
}
