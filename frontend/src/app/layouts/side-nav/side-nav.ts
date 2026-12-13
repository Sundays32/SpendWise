import { Component, inject, Input } from '@angular/core';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { AppStateService } from '../../core/services/appState.service';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { NavigationList } from '../../entities/NavigationList';
import { RoutingService } from '../../core/services/routing.service';

@Component({
  imports: [MatSidenavModule, MatIcon, MatIconModule, MatDividerModule],
  selector: 'app-side-nav',
  styleUrl: './side-nav.scss',
  templateUrl: './side-nav.html',
})
export class SideNav {
  public routingService = inject(RoutingService);
  constructor(
    public appStateService: AppStateService) {

  }

  public updateActivetab(id: number) {
    this.appStateService.updateActiveTab(id);
    this.routingService.navigate(id)
  }
}
