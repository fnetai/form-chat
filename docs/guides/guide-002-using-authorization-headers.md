# Guide 002 - Using Authorization Headers

A quick guide to using authorization headers with @fnet/form-chat for secure API communication.

## Purpose

This guide helps you implement secure API communication by adding authorization headers to your @fnet/form-chat component.

## Steps

1. Import the Chat component:

   ```jsx
   import Chat from '@fnet/form-chat';
   ```

2. Add authorization headers to your Chat component:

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

3. For dynamic tokens (e.g., from context or state):

   ```jsx
   const MySecureChat = () => {
     const { token } = useAuth(); // Your authentication hook
     
     return (
       <Chat
         chat={{
           api: "https://api.example.com/chat",
           headers: {
             "Authorization": `Bearer ${token}`
           }
         }}
       />
     );
   };
   ```

4. For multiple headers:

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

## Common Authentication Methods

### Bearer Token

```jsx
headers: {
  "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Basic Authentication

```jsx
headers: {
  "Authorization": "Basic " + btoa("username:password")
}
```

### API Key

```jsx
headers: {
  "X-API-Key": "your-api-key-here"
}
```

## Security Best Practices

1. Never hardcode tokens in your client-side code
2. Use environment variables for sensitive information
3. Implement token refresh mechanisms for short-lived tokens
4. Always use HTTPS for API communications
5. Consider using a backend proxy to avoid exposing tokens in the frontend

## Related Links

- [Research 003 - Authorization Headers](../research/research-003-authorization-headers.md)
- [Phase 007 - Authorization Headers Implementation](../phases/phase-007-authorization-headers-implementation.md)
