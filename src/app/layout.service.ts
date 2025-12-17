import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LayoutService {

  private sidenavExpandedSubject = new BehaviorSubject<boolean>(false);
  sidenavExpanded$ = this.sidenavExpandedSubject.asObservable();

  setSidenavExpanded(expanded: boolean): void {
    this.sidenavExpandedSubject.next(expanded);
  }

  getSidenavExpanded(): boolean {
    return this.sidenavExpandedSubject.value;
  }
}
