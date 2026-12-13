import { Component } from '@angular/core';
import { SideNav } from '../side-nav/side-nav';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ThemeService } from '../../core/services/theme';
import { MatBadgeModule } from '@angular/material/badge';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [SideNav, MatInput, MatInputModule, MatIcon, MatIconModule, MatSlideToggleModule, MatBadgeModule, RouterOutlet],
  selector: 'app-main-layout',
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export class MainLayout {
  public notificationCount:number = 2;
  public notificationCountHidden:boolean = false;
  constructor(
    public themeService: ThemeService
  ){
    this.themeService.setTheme('light');
  }

  public toggleTheme(){
    this.themeService.toggleTheme();
  }
}
