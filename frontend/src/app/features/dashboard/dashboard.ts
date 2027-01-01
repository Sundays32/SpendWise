import { Component, inject } from '@angular/core';
import { User } from '../../entities/User';
import { CurrentUserService } from '../../core/services/currentUser.service';
import { AuthService } from '../../core/services/auth.service';
import { AuthUser } from '../../entities/Auth';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private authService = inject(AuthService);
  public user: AuthUser | null = this.authService.currentUser();

  ngOnInit(){
    console.log(this.user)
  }
}
