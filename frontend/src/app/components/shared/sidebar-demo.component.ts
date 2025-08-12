import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarAwareDirective } from '../../directives/sidebar-aware.directive';

@Component({
  selector: 'app-sidebar-demo',
  standalone: true,
  imports: [CommonModule, SidebarAwareDirective],
  template: `
    <div class="demo-container" appSidebarAware>
      <h2>Sidebar Demo Component</h2>
      <p>This component demonstrates the sidebar-aware directive.</p>
      <p>The content will automatically slide with the sidebar when it opens/closes.</p>
      
      <div class="demo-box">
        <h3>How it works:</h3>
        <ul>
          <li>Add <code>appSidebarAware</code> directive to any element</li>
          <li>The element automatically gets <code>sidebar-aware</code> class</li>
          <li>When sidebar opens: <code>sidebar-open</code> class is added</code></li>
          <li>When sidebar closes: <code>sidebar-closed</code> class is added</code></li>
        </ul>
      </div>
      
      <div class="demo-box">
        <h3>CSS Classes Applied:</h3>
        <div class="class-indicator sidebar-aware">
          <span class="class-name">.sidebar-aware</span>
          <span class="class-status">Always applied</span>
        </div>
        <div class="class-indicator sidebar-open">
          <span class="class-name">.sidebar-open</span>
          <span class="class-status">When sidebar is open</span>
        </div>
        <div class="class-indicator sidebar-closed">
          <span class="class-name">.sidebar-closed</span>
          <span class="class-status">When sidebar is closed</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .demo-container {
      padding: 20px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
      margin: 20px;
      max-width: 800px;
    }

    .demo-container h2 {
      color: #333;
      margin-bottom: 16px;
      border-bottom: 2px solid #00bcd4;
      padding-bottom: 8px;
    }

    .demo-container p {
      color: #666;
      line-height: 1.6;
      margin-bottom: 16px;
    }

    .demo-box {
      background: #f8f9fa;
      border: 1px solid #e9ecef;
      border-radius: 8px;
      padding: 16px;
      margin: 16px 0;
    }

    .demo-box h3 {
      color: #495057;
      margin-bottom: 12px;
      font-size: 1.1rem;
    }

    .demo-box ul {
      margin: 0;
      padding-left: 20px;
    }

    .demo-box li {
      color: #6c757d;
      margin-bottom: 8px;
      line-height: 1.5;
    }

    .demo-box code {
      background: #e9ecef;
      padding: 2px 6px;
      border-radius: 4px;
      font-family: 'Courier New', monospace;
      color: #495057;
    }

    .class-indicator {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      margin: 8px 0;
      border-radius: 6px;
      background: white;
      border: 1px solid #dee2e6;
    }

    .class-name {
      font-family: 'Courier New', monospace;
      font-weight: bold;
      color: #495057;
    }

    .class-status {
      color: #6c757d;
      font-size: 0.9rem;
    }

    .sidebar-aware {
      border-left: 4px solid #6c757d;
    }

    .sidebar-open {
      border-left: 4px solid #28a745;
      background: #f8fff9;
    }

    .sidebar-closed {
      border-left: 4px solid #ffc107;
      background: #fffdf8;
    }
  `]
})
export class SidebarDemoComponent {}

