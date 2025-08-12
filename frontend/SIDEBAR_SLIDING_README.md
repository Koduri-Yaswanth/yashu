# Sidebar Sliding Functionality

This document explains how to implement the sliding sidebar effect that moves the main content area when the sidebar opens/closes.

## Overview

The sliding sidebar functionality provides a smooth animation where the entire main content area (including the top bar) slides to the right when the sidebar opens and slides back to the left when it closes.

## How It Works

### 1. CSS Custom Properties
The system uses CSS custom properties (variables) to manage sidebar dimensions and transitions:

```css
:root {
  --sidebar-width: 280px;
  --sidebar-collapsed-width: 64px;
  --sidebar-transition: 0.3s ease;
}
```

### 2. Global Body Classes
When the sidebar state changes, CSS classes are automatically added to the `<body>` element:

- `sidebar-open`: Applied when sidebar is open (margin-left: 280px)
- `sidebar-closed`: Applied when sidebar is closed (margin-left: 64px)

### 3. Utility Classes
Additional utility classes are available for components that need sidebar-aware positioning:

- `.sidebar-aware`: Base class for sidebar-aware components
- `.sidebar-aware.sidebar-open`: Applied when sidebar is open
- `.sidebar-aware.sidebar-closed`: Applied when sidebar is closed

## Implementation

### Option 1: Automatic (Recommended)
The sliding effect is automatically applied to the entire page via body classes. No additional code is needed.

### Option 2: Component-Level Control
For components that need more control, use the `appSidebarAware` directive:

```typescript
import { SidebarAwareDirective } from '../directives/sidebar-aware.directive';

@Component({
  // ... other component config
  imports: [
    // ... other imports
    SidebarAwareDirective
  ],
  template: `
    <div appSidebarAware class="my-component">
      <!-- Your content here -->
    </div>
  `
})
```

### Option 3: Manual Subscription
For advanced use cases, subscribe to the SidebarService directly:

```typescript
import { SidebarService } from '../services/sidebar.service';

constructor(private sidebarService: SidebarService) {}

ngOnInit() {
  this.sidebarService.sidebarState$.subscribe(state => {
    if (state.isOpen) {
      // Sidebar is open
      this.el.nativeElement.style.marginLeft = '280px';
    } else {
      // Sidebar is closed
      this.el.nativeElement.style.marginLeft = '64px';
    }
  });
}
```

## CSS Classes Available

### Body Classes (Applied Automatically)
- `body.sidebar-open`: Main content slides right (margin-left: 280px)
- `body.sidebar-closed`: Main content slides left (margin-left: 64px)

### Utility Classes
- `.main-content-container`: Base class for main content areas
- `.sidebar-aware`: Base class for sidebar-aware components
- `.sidebar-aware.sidebar-open`: Component positioned for open sidebar
- `.sidebar-aware.sidebar-closed`: Component positioned for closed sidebar

## Transition Properties

All sliding animations use:
- **Duration**: 0.3 seconds
- **Easing**: ease
- **Property**: margin-left

## Browser Support

The sliding effect works in all modern browsers that support:
- CSS transitions
- CSS custom properties (CSS variables)
- Flexbox layout

## Troubleshooting

### Content Not Sliding
1. Ensure the component has the `appSidebarAware` directive if using component-level control
2. Check that the SidebarService is properly injected
3. Verify CSS custom properties are being applied

### Animation Not Smooth
1. Check that CSS transitions are enabled
2. Ensure no conflicting CSS rules are overriding the transition properties
3. Verify the sidebar state is changing correctly

### Layout Issues
1. Ensure the component has proper positioning (relative, absolute, or fixed)
2. Check that margin-left is not being overridden by other CSS rules
3. Verify the component is not using conflicting layout systems

## Example Usage

### Basic Component
```typescript
@Component({
  selector: 'app-example',
  template: `
    <div class="content-container" appSidebarAware>
      <h1>My Content</h1>
      <p>This content will slide with the sidebar</p>
    </div>
  `,
  imports: [SidebarAwareDirective]
})
export class ExampleComponent {}
```

### Styled Component
```scss
.content-container {
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  // The directive will automatically add these classes:
  // .sidebar-aware
  // .sidebar-aware.sidebar-open
  // .sidebar-aware.sidebar-closed
}
```

## Performance Considerations

- The sliding effect uses CSS transforms and transitions for optimal performance
- Body class changes are minimal and efficient
- The SidebarService uses RxJS BehaviorSubject for efficient state management
- Components can unsubscribe from sidebar state changes to prevent memory leaks

## Future Enhancements

Potential improvements could include:
- Configurable transition durations and easing functions
- Support for different sidebar widths
- RTL (right-to-left) language support
- Touch gesture support for mobile devices
- Accessibility improvements for screen readers

