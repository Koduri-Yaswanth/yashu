import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface SidebarState {
  isOpen: boolean;
  width: number;
  collapsedWidth: number;
}

@Injectable({
  providedIn: 'root'
})
export class SidebarService {
  private sidebarStateSubject = new BehaviorSubject<SidebarState>({
    isOpen: true,
    width: 280,
    collapsedWidth: 64
  });

  public sidebarState$: Observable<SidebarState> = this.sidebarStateSubject.asObservable();

  constructor() {
    this.sidebarState$.subscribe(state => {
      if (state.isOpen) {
        document.body.classList.add('sidebar-open');
        document.body.classList.remove('sidebar-closed');
      } else {
        document.body.classList.add('sidebar-closed');
        document.body.classList.remove('sidebar-open');
      }
    });
  }

  toggleSidebar(): void {
    const currentState = this.sidebarStateSubject.value;
    const newState = { ...currentState, isOpen: !currentState.isOpen };
    this.sidebarStateSubject.next(newState);
    this.updateBodyClass(newState.isOpen);
  }

  openSidebar(): void {
    const currentState = this.sidebarStateSubject.value;
    if (!currentState.isOpen) {
      const newState = { ...currentState, isOpen: true };
      this.sidebarStateSubject.next(newState);
      this.updateBodyClass(true);
    }
  }

  closeSidebar(): void {
    const currentState = this.sidebarStateSubject.value;
    if (currentState.isOpen) {
      const newState = { ...currentState, isOpen: false };
      this.sidebarStateSubject.next(newState);
      this.updateBodyClass(false);
    }
  }

  getCurrentState(): SidebarState {
    return this.sidebarStateSubject.value;
  }

  private updateBodyClass(isOpen: boolean): void {
    if (isOpen) {
      document.body.classList.remove('sidebar-closed');
      document.body.classList.add('sidebar-open');
    } else {
      document.body.classList.remove('sidebar-open');
      document.body.classList.add('sidebar-closed');
    }
  }
}

