
import { Injectable, signal } from '@angular/core';
import { RoutingService } from './routing.service';

@Injectable({
  providedIn: 'root'
})
export class AppStateService {
  private activeTabSignal = signal<number>(0);
  public activeTabIndex = this.activeTabSignal.asReadonly();
  constructor(
    public routingService: RoutingService
  ) {
    this.routingService.navigate(this.activeTabIndex())
  }

  public updateActiveTab(id:number){
    this.activeTabSignal.set(id);
  }

}
