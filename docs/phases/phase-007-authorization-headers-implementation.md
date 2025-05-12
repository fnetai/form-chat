# Phase 007 - Authorization Headers Implementation

## Objective

Implement support for authorization headers in the @fnet/form-chat component to enable secure API communication with authenticated backend services.

## Phase Type

- **Implementation Phase**: Adding new functionality to the existing codebase

## Approach

1. Research the authorization headers support in the `@ai-sdk/react` package
2. Update the schema in `fnet/input.yaml` to include the headers property
3. Modify the `ChatUI` component to pass headers to the `useChat` hook
4. Update the `handleSendMessage` function to include headers in the `append` call
5. Document the implementation and usage

## Checklist

- [x] Research Preparation
  - [x] Check `@ai-sdk/react` documentation for headers support
  - [x] Review current implementation in `src/chatui.js`
- [x] Implementation
  - [x] Add `headers` property to the schema in `fnet/input.yaml`
  - [x] Modify `ChatUI` component to pass headers to the `useChat` hook
  - [x] Update `handleSendMessage` function to include headers in the `append` call
- [x] Documentation
  - [x] Create research document about authorization headers
  - [x] Update research index
  - [x] Create phase document
  - [x] Update phase index

## Summary

This phase implemented support for authorization headers in the @fnet/form-chat component. The implementation allows users to pass custom headers to the API endpoint, which is particularly useful for adding authorization tokens to secure API endpoints.

The changes were minimal and focused on:

1. Adding the `headers` property to the schema in `fnet/input.yaml`
2. Passing the headers to the `useChat` hook in `src/chatui.js`
3. Including headers in the `append` call in the `handleSendMessage` function

These changes ensure that headers are consistently applied to both initial and subsequent requests, providing a secure way to communicate with authenticated backend services.

Link to detailed research document: [Research 003 - Authorization Headers](../research/research-003-authorization-headers.md)

## Usage Examples

### Basic Usage

```jsx
<Chat
  chat={{
    api: "https://api.example.com/chat",
    headers: {
      "Authorization": "Bearer your-token-here"
    }
  }}
/>
```

### With Multiple Headers

```jsx
<Chat
  chat={{
    api: "https://api.example.com/chat",
    headers: {
      "Authorization": "Bearer your-token-here",
      "X-API-Key": "your-api-key",
      "Content-Type": "application/json"
    }
  }}
/>
```
