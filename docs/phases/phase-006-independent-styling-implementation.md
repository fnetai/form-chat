# Phase 006 - Independent Styling Implementation

## Objective

Implement a styling approach that ensures the component library's styles don't affect or leak into the host application's styles. The current implementation may cause style conflicts when the library is integrated into different applications. The goal is to make the component library's styling completely independent and self-contained.

## Phase Type

- **Implementation Phase**: Focused on implementing a specific feature or improvement

## Current Implementation

Currently, the component library uses:

1. Global CSS styles defined in `src/styles.css` that are imported directly in `src/index.js`
2. CSS-in-JS styling with MUI's `styled` API for component-specific styles
3. CSS variables for responsive font sizing and theming
4. Direct styling of elements like `.markdown-content` that could potentially conflict with host application styles
5. No style isolation or scoping mechanism to prevent style leakage

This approach can cause several issues:

- Global styles may override host application styles
- CSS variable names might conflict with host application variables
- Selectors like `.markdown-content` could affect host application elements with the same class names
- No clear boundary between component library styles and host application styles

## Proposed Approach

1. Implement CSS Modules or a CSS-in-JS solution with proper scoping
2. Namespace all CSS variables and class names to prevent conflicts
3. Use Shadow DOM or similar isolation techniques where appropriate
4. Ensure all styles are applied only to the component library elements
5. Remove any global style declarations that could affect the host application

## Implementation Details

We implemented a simple but effective approach to isolate styles by containing all CSS within a root element with a unique class name.

### 1. Root Element Approach

Instead of using more complex solutions like CSS Modules or Shadow DOM, we opted for a simpler and more maintainable approach:

- Created a root container element with the class `fnet-form-chat-style-root`
- Wrapped the entire component library within this root element
- Scoped all CSS selectors to this root element
- Contained all CSS variables within this root element

This approach provides several benefits:

- Simple implementation that's easy to maintain
- No need for build-time transformations or complex tooling
- Clear boundary between component library styles and host application styles
- Minimal changes to the existing codebase

### 2. CSS Variable Scoping

All CSS variables are now scoped to the root element:

```css
.fnet-form-chat-style-root {
  --base-font-size: 16px;
  --font-scale-small: 0.875;
  --font-scale-normal: 1;
  --font-scale-large: 1.125;
  /* ... other variables ... */
}
```

This ensures that the variables won't leak into or be affected by the host application.

### 3. Selector Scoping

All CSS selectors are now prefixed with the root element class:

```css
.fnet-form-chat-style-root .markdown-content {
  font-size: inherit;
  line-height: 1.5;
}

.fnet-form-chat-style-root [data-has-thinking="true"] {
  position: relative;
}
```

This ensures that styles only apply to elements within our component library.

### 4. Animation Namespacing

All animations are now namespaced to prevent conflicts:

```css
@keyframes fnet-form-chat-bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
    opacity: 0.8;
  }
}

.fnet-form-chat-style-root .thinking-indicator-inline span {
  animation: fnet-form-chat-bounce 1s infinite;
}
```

### 5. Root Element Integration

The root element is added in the main component:

```jsx
export default ({ chat, ...props } = {}) => {
  return (
    <Layout {...props} contentFlexGrow={1} contentOverflow="hidden" >
      <div className="fnet-form-chat-style-root" style={{ height: "100%" }}>
        <ChatUI {...chat} />
      </div>
    </Layout>
  );
}
```

## Checklist

- [x] Analysis
  - [x] Identify all global styles in the current implementation
  - [x] Catalog all CSS variables and class names
  - [x] Determine potential conflict points with host applications
  - [x] Research best practices for style isolation in React libraries
- [x] Implementation
  - [x] Convert global styles to scoped styles
  - [x] Create a root element to contain all styles
  - [x] Namespace all animations and keyframes
  - [x] Scope all CSS selectors to the root element
  - [x] Update component structure to use the root element
- [x] Testing
  - [x] Test in isolation to ensure component appearance is maintained
  - [x] Verify no style conflicts occur
  - [x] Validate responsive behavior is preserved
- [x] Documentation
  - [x] Update phase document with implementation details
  - [x] Add link to this phase in `./phases/index.md`
  - [x] Document the new styling approach

## Expected Outcome

A component library with completely independent styling that:

1. Does not affect or conflict with host application styles
2. Maintains its visual appearance regardless of the host environment
3. Uses properly namespaced and scoped styles
4. Provides a clean integration experience for library users
5. Preserves all current functionality and visual design

## Related Links

- [Phase 004 - Responsive Font Size Optimization](./phase-004-responsive-font-size-optimization.md)
- [Phase 005 - Thinking Indicator Redesign](./phase-005-thinking-indicator-redesign.md)
