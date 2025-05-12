# Research 001 - Puppet-Page Integration

## Overview

This research explores the puppet-page CLI tool and its potential integration with @fnet/form-chat. Puppet-page is a Puppeteer-based tool that provides an HTTP API for browser automation and testing. Integrating puppet-page considerations early in the development of @fnet/form-chat can significantly improve testability and enable more efficient automation.

## Details

### What is puppet-page?

Puppet-page is a Puppeteer-based tool that provides a simple HTTP API for monitoring browser console messages and controlling the browser. It allows developers and AI agents to:

- Monitor browser console messages
- Take screenshots
- Execute JavaScript in the browser context
- Interact with elements using CSS selectors
- Interact with elements using special `data-puppet-*` attributes
- Navigate to different URLs
- Simulate keyboard input

### Key Features

1. **Browser Console Monitoring**: Automatically relays all browser console messages to the CLI console with [BROWSER] tags.
2. **Network Request Logging**: Logs all network requests and responses made by the browser.
3. **HTTP API**: Provides a comprehensive HTTP API for browser automation.
4. **data-puppet-* Attributes**: Supports special attributes for stable element selection.
5. **Screenshot Capabilities**: Can take screenshots of the current page.
6. **JavaScript Execution**: Can execute JavaScript in the browser context.
7. **Element Interaction**: Can click, input text, and check element states.
8. **Form Automation**: Can fill and submit forms.
9. **Batch Operations**: Can perform multiple operations in a single request.

### Benefits of Early Integration

Integrating puppet-page considerations early in the development of @fnet/form-chat offers several advantages:

1. **Improved Testability**: By adding data-puppet-* attributes from the start, the application becomes more testable.
2. **Stable Selectors**: data-puppet-* attributes provide stable selectors that don't change when CSS classes or IDs are modified.
3. **Separation of Concerns**: Keeps automation-specific attributes separate from styling and functional attributes.
4. **Clarity**: Makes it clear which elements are intended to be interacted with by automation tools.
5. **Flexibility**: The combination of data-puppet-id and data-puppet-selector allows for precise targeting of elements.
6. **Easier Debugging**: The browser console monitoring and network request logging features make debugging easier.

### data-puppet-* Attributes

Puppet-page provides special support for HTML elements with `data-puppet-*` attributes:

1. **data-puppet-id**: Uniquely identifies elements on the page.

   ```html
   <button data-puppet-id="submit-button" class="btn btn-primary">Submit</button>
   ```

2. **data-puppet-selector**: Specifies a CSS selector to find a child element within the element that has the data-puppet-id attribute.

   ```html
   <div data-puppet-id="user-card" data-puppet-selector=".user-name">
     <span class="user-name">John Doe</span>
     <span class="user-email">john@example.com</span>
   </div>
   ```

3. **data-puppet-tags**: Assigns multiple tags to an element for categorization.

   ```html
   <button data-puppet-id="save-button" data-puppet-tags="button primary form-action">Save</button>
   ```

### Recommended Tag Categories

While you can use any tags that make sense for your application, here are some common categories to consider:

1. **Element Type**: `button`, `input`, `select`, `table`, `link`, etc.
2. **Variant/Style**: `primary`, `secondary`, `success`, `danger`, etc.
3. **State**: `required`, `optional`, `disabled`, `active`, etc.
4. **Functionality**: `form-action`, `navigation`, `filter`, `search`, etc.
5. **Context**: `login-form`, `user-profile`, `product-list`, etc.
6. **Data Type**: `email`, `phone`, `date`, `currency`, etc.

### Integration with React

For React applications like @fnet/form-chat, you can add these attributes to your components:

```jsx
// Simple component with data-puppet-id
function SubmitButton() {
  return (
    <button
      data-puppet-id="submit-button"
      data-puppet-tags="button primary form-action"
      className="btn btn-primary"
      onClick={handleSubmit}
    >
      Submit
    </button>
  );
}

// Complex component with data-puppet-id and data-puppet-selector
function UserCard({ user }) {
  return (
    <div
      data-puppet-id="user-card"
      data-puppet-selector=".user-name"
      data-puppet-tags="card user-info profile-section"
      className="card"
    >
      <img src={user.avatar} className="user-avatar" />
      <span className="user-name">{user.name}</span>
      <span className="user-email">{user.email}</span>
    </div>
  );
}
```

### Usage Examples Relevant to @fnet/form-chat

#### 1. Starting puppet-page with @fnet/form-chat

```bash
# Find a free port
puppet-page --url http://localhost:3000 --port 8080
```

#### 2. Interacting with Chat Messages

```bash
# Get all message elements
curl -X GET http://localhost:8080/api/puppet-elements/by-tag/message

# Get user messages
curl -X GET http://localhost:8080/api/puppet-elements/by-tag/user

# Get AI messages
curl -X GET http://localhost:8080/api/puppet-elements/by-tag/assistant

# Get text from a specific message
curl -X GET http://localhost:8080/api/text/message-item?selector=".message-content"
```

#### 3. Sending a Message

```bash
# Input text into the chat input
curl -X POST http://localhost:8080/api/input/chat-input \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello, how can you help me?"}'

# Click the send button
curl -X POST http://localhost:8080/api/click/send-button
```

#### 4. Checking Thinking State

```bash
# Check if thinking indicator is visible
curl -X GET http://localhost:8080/api/is-visible/thinking-indicator

# Wait for thinking to complete
curl -X POST http://localhost:8080/api/wait-for \
  -H "Content-Type: application/json" \
  -d '{
    "condition": "element-hidden",
    "puppetId": "thinking-indicator",
    "timeout": 10000
  }'
```

#### 5. Toggling Debug Mode

```bash
# Click the debug toggle
curl -X POST http://localhost:8080/api/click/debug-toggle

# Check if thinking content is shown
curl -X GET http://localhost:8080/api/text/message-item?selector=".thinking-content"
```

### Recommended Implementation Approach for @fnet/form-chat

1. **Add data-puppet-id to Key Components**:
   - Chat input field
   - Send button
   - Message containers
   - Thinking indicator
   - Debug toggle
   - Each message item

2. **Use Consistent data-puppet-tags**:
   - Element type: `button`, `input`, `container`, etc.
   - Message type: `user`, `assistant`, `system`
   - State: `thinking`, `error`, `loading`
   - Context: `chat`, `debug`, `settings`

3. **Implement data-puppet-selector for Complex Components**:
   - Message containers with multiple child elements
   - Nested UI components

4. **Create Helper Functions for Testing**:
   - Send a message
   - Check message history
   - Toggle debug mode
   - Wait for AI response

## Related Links

- [Phase 001 - Puppet-Page Integration Research](../phases/phase-001-puppet-page-integration-research.md)
