# Research 003 - Authorization Headers in @ai-sdk/react

## Overview

This research explores the authorization headers support in the `@ai-sdk/react` package and its implementation in the @fnet/form-chat component. Adding authorization headers is essential for secure API communication, especially when integrating with authenticated backend services.

## Details

### Authorization Headers in @ai-sdk/react

The `@ai-sdk/react` package provides built-in support for adding custom headers to API requests through its hooks like `useChat`. This feature is particularly useful for adding authorization tokens to secure API endpoints.

#### Key Features

1. **Static Headers**: Headers can be defined when initializing the hook
2. **Dynamic Headers**: Headers can be passed with each request
3. **Flexible Authentication**: Supports various authentication schemes (Bearer tokens, API keys, etc.)

### Implementation in @fnet/form-chat

The @fnet/form-chat component now supports passing authorization headers to the underlying `@ai-sdk/react` hooks in two ways:

#### 1. Initial Configuration

Headers can be provided in the initial configuration:

```jsx
<Chat
  chat={{
    api: "https://api.example.com/chat",
    headers: {
      "Authorization": "Bearer your-token-here",
      "X-API-Key": "your-api-key"
    }
  }}
/>
```

#### 2. Per-Request Headers

The component also passes headers to individual requests when sending messages, ensuring that even if the token changes during the session, the latest headers are used.

### Usage Examples

#### Basic Authentication

```jsx
<Chat
  chat={{
    api: "https://api.example.com/chat",
    headers: {
      "Authorization": "Basic " + btoa("username:password")
    }
  }}
/>
```

#### Bearer Token Authentication

```jsx
<Chat
  chat={{
    api: "https://api.example.com/chat",
    headers: {
      "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
  }}
/>
```

#### API Key Authentication

```jsx
<Chat
  chat={{
    api: "https://api.example.com/chat",
    headers: {
      "X-API-Key": "your-api-key-here"
    }
  }}
/>
```

### Security Considerations

When implementing authorization headers, consider the following security best practices:

1. **Never hardcode sensitive tokens** in client-side code
2. **Use environment variables** for storing sensitive information
3. **Implement token refresh mechanisms** for short-lived tokens
4. **Use HTTPS** for all API communications
5. **Consider using a backend proxy** to avoid exposing tokens in the frontend

### Implementation Details

The implementation in @fnet/form-chat:

1. Added `headers` property to the schema in `fnet/input.yaml`
2. Modified `ChatUI` component to pass headers to the `useChat` hook
3. Updated `handleSendMessage` function to include headers in the `append` call

This ensures that headers are consistently applied to both initial and subsequent requests.

## Related Links

- [Research 002 - @ai-sdk/react](./research-002-ai-sdk-react.md)
- [Vercel AI SDK Documentation](https://sdk.vercel.ai/docs)
- [useChat API Reference](https://sdk.vercel.ai/docs/reference/ai-sdk-ui/use-chat)
