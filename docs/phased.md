# Form Chat Implementation Phases

This document outlines the phased implementation approach for the Form Chat component. Each phase represents a distinct set of features and improvements that build upon previous phases.

## Phase 1: Test Automation Support

### Objective

Implement custom data attributes (data-testid) throughout the component to ensure reliable test automation.

### Implementation Approach

**Remember: The goal is to make the component easily testable by providing stable selectors that won't break when styles or structure change.**

Follow these steps:

1. Identify all key UI elements that need to be tested
2. Create a consistent naming convention for data-testid attributes
3. Add data-testid attributes to all important elements
4. Create test utilities to demonstrate attribute usage
5. Document the data-testid attributes for testing
6. Verify attributes work with testing tools

### Checklist

- [ ] Core Component Attributes
  - [ ] Add data-testid="messages-container" to the messages container
  - [ ] Add data-testid="chat-input" to the input field
  - [ ] Add data-testid="send-button" to the send button
  - [ ] Add data-testid="chat-container" to the main chat container
- [ ] Message Attributes
  - [ ] Add data-testid="user-message" to user message components
  - [ ] Add data-testid="ai-message" to AI message components
  - [ ] Add data-testid="message-timestamp" to message timestamps
  - [ ] Add data-testid="message-avatar" to message avatars
- [ ] State Indicators
  - [ ] Add data-testid="loading-indicator" to loading states
  - [ ] Add data-testid="error-message" to error messages
  - [ ] Add data-testid="empty-state" to empty state
- [ ] Testing
  - [ ] Create basic test script using puppet-page
  - [ ] Verify all elements can be selected using data-testid attributes
  - [ ] Document test examples in the testing guide

### Notes

- Use consistent naming conventions (kebab-case is recommended)
- Avoid using class names or DOM structure for test selectors
- Consider adding data-state attributes for elements with multiple states
- Keep attribute names descriptive and aligned with the element's purpose

### Testing with puppet-page

To test the data-testid implementation, you can use the `puppet-page` tool to verify that all elements can be selected reliably.

#### Setup

1. Build the project (if not already built):
   ```bash
   fnode build
   ```

2. Start the development server:
   ```bash
   fnode watch
   ```

3. Launch puppet-page with a free port:
   ```bash
   # Find a free port (4000 is used as an example)
   puppet-page --url http://localhost:3000/dist/app/esm --port 4000
   ```

#### Testing Scenarios

1. **Verify core component attributes**:
   ```bash
   # Check if all core elements have data-testid attributes
   curl -X POST http://localhost:4000/api/execute -H "Content-Type: application/json" -d '{
     "script": "const elements = { \
       chatContainer: document.querySelector(\"[data-testid=\\\"chat-container\\\"]\"), \
       messagesContainer: document.querySelector(\"[data-testid=\\\"messages-container\\\"]\"), \
       chatInput: document.querySelector(\"[data-testid=\\\"chat-input\\\"]\"), \
       sendButton: document.querySelector(\"[data-testid=\\\"send-button\\\"]\") \
     }; \
     return Object.entries(elements).map(([name, el]) => `${name}: ${el ? \\\"Found\\\" : \\\"Missing\\\"}`).join(\\\"\\n\\\");"
   }'
   ```

2. **Test user interaction with data-testid**:
   ```bash
   # Send a message using data-testid selectors
   curl -X POST http://localhost:4000/api/execute -H "Content-Type: application/json" -d '{
     "script": "document.querySelector(\"[data-testid=\\\"chat-input\\\"]\").value = \"Test message\"; \
     document.querySelector(\"[data-testid=\\\"send-button\\\"]\").click(); \
     return \"Message sent\";"
   }'
   ```

3. **Verify message attributes**:
   ```bash
   # Check if messages have proper data-testid attributes
   curl -X POST http://localhost:4000/api/execute -H "Content-Type: application/json" -d '{
     "script": "setTimeout(() => { \
       const userMessages = document.querySelectorAll(\"[data-testid=\\\"user-message\\\"]\").length; \
       const aiMessages = document.querySelectorAll(\"[data-testid=\\\"ai-message\\\"]\").length; \
       console.log(`Found ${userMessages} user messages and ${aiMessages} AI messages`); \
     }, 1000); return \"Checking messages...\";"
   }'
   ```

For more detailed testing guidance, refer to the [Testing Guide](./testing-guide.md).

## Phase 2: Chain of Thought Processing

### Objective

Implement the detection and handling of AI models' chain of thought reasoning patterns to improve user experience.

### Implementation Approach

**Remember: The goal is to enhance the user experience by showing appropriate indicators during AI thinking processes while hiding internal reasoning.**

Follow these steps:

1. Understand the chain of thought pattern format
2. Implement pattern detection in incoming AI messages
3. Create a "thinking" indicator UI component
4. Modify the message renderer to filter out thinking content
5. Test with various AI models that use chain of thought
6. Document the implementation

### Checklist

- [ ] Pattern Detection
  - [ ] Create regex or parser for `<think>...</think>` patterns
  - [ ] Implement message preprocessing function
  - [ ] Handle nested thinking patterns
  - [ ] Test with various thinking pattern formats
- [ ] UI Components
  - [ ] Design and implement "thinking" indicator
  - [ ] Create animation for thinking state
  - [ ] Ensure smooth transition from thinking to response
- [ ] Message Processing
  - [ ] Filter out thinking content from displayed messages
  - [ ] Store original messages for debugging
  - [ ] Add option to toggle visibility of thinking content
  - [ ] Handle streaming of thinking content

### Notes

- Different AI models may use different formats for chain of thought
- Consider adding a configuration option to customize the thinking pattern regex
- Ensure the thinking indicator is accessible and not distracting

## Phase X: [Future Phase Name]

### Objective

[Clear description of what this phase aims to accomplish]

### Implementation Approach

**Remember: The primary purpose is to add valuable features and components to the Form Chat component.**

Follow these steps:

1. Understand existing/completed phases
2. Understand the requirements of this phase
3. Implement the features and components required by this phase
4. Create tests to verify the functionality
5. Document your implementation
6. Update the phase checklist after confirmation

### Checklist

- [ ] [Main task 1]
  - [ ] [Subtask 1.1]
  - [ ] [Subtask 1.2]
- [ ] [Main task 2]
  - [ ] [Subtask 2.1]
  - [ ] [Subtask 2.2]

### Notes

- [Important note 1]
- [Important note 2]
- [Important note 3]
