# Debugging @fnet/form-chat with Puppet-Page CLI Tool

This guide explains how to use the puppet-page CLI tool for debugging and testing your @fnet/form-chat application. The @fnet/form-chat project has been specifically designed with puppet-page integration in mind, making it easy to test and debug.

## Overview

The puppet-page tool allows you to:

- Monitor browser console messages and network requests in real-time
- Interact with chat components using data-puppet-* attributes
- Test user and AI message rendering
- Debug thinking state and loading indicators
- Simulate user input and interactions
- Take screenshots for visual verification
- Execute JavaScript in the browser context
- And much more

## Step-by-Step Guide

### 1. Start the Project in Watch Mode

Start your project in watch mode using the `fnode watch` command:

```bash
fnode watch
```

This command will automatically watch for file changes and rebuild your project as needed.

### 2. Find a Free Port

You'll need a free port to use for the puppet-page server. Your development environment may have tools or methods for finding available ports.

### 3. Learn About Puppet-Page (Optional)

If you're new to puppet-page or need a refresher, you can access the documentation:

```bash
puppet-page --docs
```

This will display comprehensive documentation about all available commands and features.

### 4. Start Puppet-Page with Your Application

Start puppet-page and point it to your application:

```bash
puppet-page --url http://localhost:<fnode-port> --port <free-port>
```

For example:

```bash
puppet-page --url http://localhost:3000 --port 56350
```

This will:

- Open your application in a Puppeteer-controlled browser
- Start an API server on the specified port
- Log all browser console messages to the terminal
- Log all network requests to the terminal

### 5. Interact with @fnet/form-chat via Puppet-Page API

Now you can send requests to the puppet-page API to interact with your @fnet/form-chat application. Here are some examples specific to the chat interface:

```bash
# Get all chat elements with data-puppet-id
curl -X GET http://localhost:56350/api/puppet-elements

# Get specific message elements
curl -X GET http://localhost:56350/api/puppet-elements/by-tag/message

# Send a message in the chat
curl -X POST http://localhost:56350/api/input/chat-input \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello, how can you help me?"}'

# Click the send button
curl -X POST http://localhost:56350/api/click/send-button

# Check if thinking indicator is visible
curl -X GET http://localhost:56350/api/is-visible/thinking-indicator

# Toggle debug mode (if enabled)
curl -X POST http://localhost:56350/api/click/thinking-toggle

# Take a screenshot of the chat
curl -X GET http://localhost:56350/api/screenshot --output chat-screenshot.png
```

### 6. Monitor Console and Network Activity

While interacting with your application, monitor the terminal where puppet-page is running:

- All browser console messages are prefixed with `[BROWSER]`
- All network requests are logged with details about method, URL, status, etc.

You can also access this information programmatically:

```bash
# Get all console messages
curl -X GET http://localhost:56350/api/console

# Get all network requests
curl -X GET http://localhost:56350/api/network
```

### 7. Debug Common @fnet/form-chat Issues

#### Messages Not Appearing

If messages aren't appearing after sending:

1. Check if the message was properly sent:

   ```bash
   # Check if chat input is empty after sending
   curl -X GET http://localhost:56350/api/text/chat-input
   ```

2. Check if the AI is in thinking state:

   ```bash
   # Check if thinking indicator is visible
   curl -X GET http://localhost:56350/api/is-visible/thinking-indicator
   ```

3. Check for any JavaScript errors in the console:

   ```bash
   curl -X GET http://localhost:56350/api/console
   ```

#### AI Response Issues

If AI responses aren't rendering correctly:

1. Check if there are any errors in the message processing:

   ```bash
   # Look for console errors related to message processing
   curl -X GET http://localhost:56350/api/console | grep -i "message"
   ```

2. Check the network requests to see if the AI API is responding:

   ```bash
   # Get all network requests to the AI API
   curl -X GET "http://localhost:56350/api/network?url=api/chat"
   ```

3. Try toggling debug mode to see the raw thinking content:

   ```bash
   # Toggle debug mode
   curl -X POST http://localhost:56350/api/click/thinking-toggle
   ```

#### UI Rendering Issues

If the chat UI isn't rendering correctly:

1. Take a screenshot to see the current state:

   ```bash
   curl -X GET http://localhost:56350/api/screenshot --output debug.png
   ```

2. Check the structure of the rendered elements:

   ```bash
   # Get the structure of the chat container
   curl -X POST http://localhost:56350/api/execute \
     -H "Content-Type: application/json" \
     -d '{"script": "document.querySelector(\"[data-puppet-id=chat-container]\").innerHTML"}'
   ```

3. Check if messages are being added to the DOM:

   ```bash
   # Count the number of message elements
   curl -X POST http://localhost:56350/api/execute \
     -H "Content-Type: application/json" \
     -d '{"script": "document.querySelectorAll(\"[data-puppet-tags*=message]\").length"}'
   ```

## Common Puppet-Page Commands

### Navigation

```bash
# Navigate to a URL
curl -X POST http://localhost:56350/api/navigate \
  -H "Content-Type: application/json" \
  -d '{"url": "http://localhost:3000/some-path"}'

# Reload the page
curl -X POST http://localhost:56350/api/page/reload
```

### Element Interaction

```bash
# Click an element with data-puppet-id
curl -X POST http://localhost:56350/api/click/button-id

# Input text into an element with data-puppet-id
curl -X POST http://localhost:56350/api/input/input-id \
  -H "Content-Type: application/json" \
  -d '{"text": "Some text"}'

# Check if an element is visible
curl -X GET http://localhost:56350/api/is-visible/element-id
```

### Debugging

```bash
# Take a screenshot
curl -X GET http://localhost:56350/api/screenshot --output debug.png

# Execute JavaScript
curl -X POST http://localhost:56350/api/execute \
  -H "Content-Type: application/json" \
  -d '{"script": "document.title"}'

# Get console messages
curl -X GET http://localhost:56350/api/console
```

## Best Practices

1. **Add data-puppet-* attributes to important elements**:
   - `data-puppet-id`: Unique identifier for the element
   - `data-puppet-tags`: Space-separated list of tags for categorization
   - `data-puppet-selector`: CSS selector to find a child element

2. **Monitor the CLI console output** for browser errors and network issues

3. **Use descriptive puppet IDs** that reflect the element's purpose

4. **Create reusable scripts** for common testing scenarios

5. **Take screenshots** at key points in your testing flow for visual verification

## Conclusion

The puppet-page CLI tool provides powerful capabilities for debugging and testing your @fnet/form-chat application. By following this guide, you should be able to effectively use puppet-page to identify and fix issues in your application.

For more detailed information about specific puppet-page features, refer to the documentation by running `puppet-page --docs`.
