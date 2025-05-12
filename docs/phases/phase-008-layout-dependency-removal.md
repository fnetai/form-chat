# Phase 008 - Layout Dependency Removal

## Objective

Remove the dependency on the `@fnet/react-layout-asya` package and its related parameters from the @fnet/form-chat component to simplify the codebase and reduce external dependencies.

## Phase Type

- **Refactoring Phase**: Removing unnecessary dependencies and simplifying the codebase

## Approach

1. Remove the commented-out import and usage of the Layout component from `src/index.js`
2. Remove the layout-related parameters from the `fnet/input.yaml` schema
3. Update the component's props to no longer spread unused props to the Layout component
4. Document the changes

## Checklist

- [x] Implementation
  - [x] Remove commented-out Layout import and usage from `src/index.js`
  - [x] Remove layout-related parameters from `fnet/input.yaml`
  - [x] Update component props to only accept the `chat` prop
- [x] Documentation
  - [x] Create phase document
  - [x] Update phase index

## Summary

This phase removed the dependency on the `@fnet/react-layout-asya` package and its related parameters from the @fnet/form-chat component. The changes were focused on:

1. Removing the commented-out import and usage of the Layout component from `src/index.js`
2. Removing the layout-related parameters from the `fnet/input.yaml` schema:
   - `title`
   - `description`
   - `progress`
   - `controls`
   - `contentFlexGrow`
   - `contentOverflow`
3. Updating the component's props to only accept the `chat` prop

These changes simplify the codebase and reduce external dependencies, making the component more focused on its core functionality.

## Benefits

1. **Simplified Codebase**: Removing unused code and dependencies makes the codebase cleaner and easier to maintain
2. **Reduced Bundle Size**: Fewer dependencies mean a smaller bundle size
3. **Focused Component**: The component now focuses solely on its core functionality without unnecessary layout-related features
4. **Easier Integration**: With fewer props and dependencies, the component is easier to integrate into different applications
