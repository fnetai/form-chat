# Form Chat Testing Guide

This document provides guidance on testing the Form Chat component, with a focus on using the `puppet-page` tool for automated browser testing.

## Overview

Testing the Form Chat component involves several aspects:

1. **Unit Testing**: Testing individual functions and components in isolation
2. **Integration Testing**: Testing how components work together
3. **End-to-End Testing**: Testing the complete user flow
4. **Visual Testing**: Ensuring the UI looks and behaves as expected

This guide focuses primarily on end-to-end and visual testing using the `puppet-page` tool.

## Setting Up the Testing Environment

### Prerequisites

- Node.js and npm installed
- Form Chat project cloned and dependencies installed
- `puppet-page` tool installed

### Building and Starting the Development Server

The Form Chat project uses two important commands:

1. **`fnode build`**: Builds the project and automatically generates the `.workspace` directory
   ```bash
   # Build the project
   fnode build
   ```

2. **`fnode watch`**: Builds the project, watches for changes, and starts a development server
   ```bash
   # Start the development server with watch mode
   fnode watch
   ```

Always run `fnode watch` before testing to ensure you're testing the latest code. This will compile the project and start a development server, typically on port 3000.

## Using puppet-page for Testing

`puppet-page` is a powerful tool that allows you to control a browser programmatically, making it ideal for testing web applications.

### Basic Usage

1. Start the puppet-page server:

```bash
puppet-page --url http://localhost:3000/dist/app/esm --port 4000
```

This command:
- Opens a browser and navigates to the specified URL
- Starts an API server on port 4000 that you can use to control the browser

> **Important**: Always use a free port for the `--port` parameter. If port 4000 is already in use, choose another available port (e.g., 4001, 4002, etc.). Using a free port ensures that the puppet-page API server can start without conflicts.

2. Interact with the page using the API:

```bash
# Take a screenshot
curl http://localhost:4000/api/screenshot?save=true&filename=test-screenshot

# Execute JavaScript
curl -X POST http://localhost:4000/api/execute -H "Content-Type: application/json" -d '{
  "script": "document.title"
}'

# Click an element
curl -X POST http://localhost:4000/api/click -H "Content-Type: application/json" -d '{
  "selector": "button"
}'
```

### Available API Endpoints

- `GET /api/url`: Get the current page URL
- `GET /api/console`: Get all console messages
- `GET /api/screenshot`: Take a screenshot
- `POST /api/execute`: Execute JavaScript
- `POST /api/click`: Click an element
- `POST /api/text`: Get text content
- `POST /api/navigate`: Navigate to a new URL

For detailed API documentation, visit `http://localhost:4000/help` when puppet-page is running.

## Testing Strategies

### 1. Using Custom Data Attributes

The Form Chat component includes custom data attributes (e.g., `data-testid`) on key elements to make testing more reliable. Always use these attributes in your selectors instead of relying on class names or DOM structure:

```bash
# Using data-testid attributes for reliable selection
curl -X POST http://localhost:4000/api/execute -H "Content-Type: application/json" -d '{
  "script": "document.querySelector(\"[data-testid=\\\"chat-input\\\"]\").value = \"Hello, AI!\"; document.querySelector(\"[data-testid=\\\"send-button\\\"]\").click();"
}'
```

Common data-testid attributes in the Form Chat component:
- `data-testid="messages-container"`: The container for all messages
- `data-testid="chat-input"`: The input field for typing messages
- `data-testid="send-button"`: The button to send messages
- `data-testid="user-message"`: User message bubbles
- `data-testid="ai-message"`: AI message bubbles
- `data-testid="thinking-indicator"`: The indicator shown during AI thinking

### 2. Simulating User Interactions

You can simulate user interactions like typing and clicking:

```bash
# Type in the input field and send a message
curl -X POST http://localhost:4000/api/execute -H "Content-Type: application/json" -d '{
  "script": "document.querySelector(\"[data-testid=\\\"chat-input\\\"]\").value = \"Hello, AI!\"; document.querySelector(\"[data-testid=\\\"send-button\\\"]\").click();"
}'
```

### 3. Verifying UI State

You can check the UI state by executing JavaScript:

```bash
# Check if a message was added to the chat
curl -X POST http://localhost:4000/api/execute -H "Content-Type: application/json" -d '{
  "script": "document.querySelectorAll(\"[data-testid=\\\"user-message\\\"]\").length + document.querySelectorAll(\"[data-testid=\\\"ai-message\\\"]\").length"
}'
```

### 4. Visual Verification

Take screenshots to verify the visual appearance:

```bash
# Take a screenshot after an action
curl http://localhost:4000/api/screenshot?save=true&filename=after-sending-message
```

### 5. Monitoring Console Output

Check for errors or warnings in the console:

```bash
# Get all console messages
curl http://localhost:4000/api/console
```

## Creating Automated Test Scripts

You can create shell scripts to automate your tests:

```bash
#!/bin/bash
# test-chat-flow.sh

# Build the project first (if not already built)
fnode build

# Start services (run in background)
fnode watch &
FNODE_PID=$!
sleep 5  # Wait for server to start

# Find a free port for puppet-page
FREE_PORT=4000
while netstat -tuln | grep ":$FREE_PORT " > /dev/null; do
  FREE_PORT=$((FREE_PORT+1))
done
echo "Using port $FREE_PORT for puppet-page"

# Start puppet-page with the free port
puppet-page --url http://localhost:3000/dist/app/esm --port $FREE_PORT &
PUPPET_PID=$!
sleep 3  # Wait for browser to load

# Run tests
echo "Testing basic chat flow..."

# Send a message using data-testid attributes
curl -X POST http://localhost:$FREE_PORT/api/execute -H "Content-Type: application/json" -d '{
  "script": "document.querySelector(\"[data-testid=\\\"chat-input\\\"]\").value = \"Hello, AI!\"; document.querySelector(\"[data-testid=\\\"send-button\\\"]\").click();"
}'

sleep 2  # Wait for response

# Take a screenshot
curl http://localhost:$FREE_PORT/api/screenshot?save=true&filename=chat-flow-test

# Verify message count using data-testid attributes
MESSAGE_COUNT=$(curl -s -X POST http://localhost:$FREE_PORT/api/execute -H "Content-Type: application/json" -d '{
  "script": "document.querySelectorAll(\"[data-testid=\\\"user-message\\\"]\").length + document.querySelectorAll(\"[data-testid=\\\"ai-message\\\"]\").length"
}' | jq '.result')

if [ "$MESSAGE_COUNT" -ge 2 ]; then
  echo "Test passed: Found $MESSAGE_COUNT messages"
else
  echo "Test failed: Expected at least 2 messages, found $MESSAGE_COUNT"
fi

# Clean up
kill $PUPPET_PID
kill $FNODE_PID
echo "Tests completed"
```

Make the script executable with `chmod +x test-chat-flow.sh` and run it to automate testing.

## Testing Specific Features

Each feature of the Form Chat component may require specific testing approaches. Refer to the individual phase documentation for feature-specific testing guidance.

## Best Practices

1. **Isolate Tests**: Each test should focus on a specific feature or behavior
2. **Clean State**: Start each test with a clean state
3. **Wait for Async Operations**: Use sleep or polling to wait for async operations to complete
4. **Error Handling**: Check for errors in the console and handle them appropriately
5. **Screenshots**: Take screenshots at key points for visual verification
6. **Cleanup**: Always clean up resources (kill processes, close browsers) after tests

## Troubleshooting

- **Port Conflicts**: If you encounter port conflicts, use the script's automatic port detection or manually specify a different port
- **Browser Issues**: If the browser doesn't start, check if you have Chrome installed
- **Timing Issues**: If tests fail due to timing, add more sleep or implement polling
- **Selector Issues**: If selectors don't match, check the HTML structure and update selectors
- **Build Issues**: If the application doesn't work correctly, ensure you've run `fnode build` before `fnode watch`
- **Workspace Issues**: If you encounter workspace-related errors, check that the `.workspace` directory was properly generated by `fnode build`

## Conclusion

The `puppet-page` tool provides a powerful way to test the Form Chat component in a real browser environment. By combining it with shell scripts, you can create comprehensive automated tests that verify both functionality and appearance.

For feature-specific testing guidance, refer to the individual phase documentation.
