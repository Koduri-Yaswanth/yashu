import { Directive, ElementRef, OnInit, OnDestroy, Renderer2 } from '@angular/core';
import { SidebarService, SidebarState } from '../services/sidebar.service';
import { Subscription } from 'rxjs';

@Directive({
  selector: '[appSidebarAware]',
  standalone: true
})
export class SidebarAwareDirective implements OnInit, OnDestroy {
  private subscription: Subscription = new Subscription();

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private sidebarService: SidebarService
  ) {}

  ngOnInit(): void {
    this.renderer.addClass(this.el.nativeElement, 'sidebar-aware');
    
    this.subscription = this.sidebarService.sidebarState$.subscribe(state => {
      this.updatePosition(state);
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  private updatePosition(state: SidebarState): void {
    if (state.isOpen) {
      this.renderer.addClass(this.el.nativeElement, 'sidebar-open');
      this.renderer.removeClass(this.el.nativeElement, 'sidebar-closed');
    } else {
      this.renderer.addClass(this.el.nativeElement, 'sidebar-closed');
      this.renderer.removeClass(this.el.nativeElement, 'sidebar-open');
    }
  }
}
