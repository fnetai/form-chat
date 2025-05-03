# Form Chat Implementation Phases

This document outlines the phased implementation approach for the Form Chat component. Each phase represents a distinct set of features and improvements that build upon previous phases.

## Phase 1: Test Automation Support

### Objective

Implement custom data attributes (data-puppet-id) throughout the component to ensure reliable test automation.

### Implementation Approach

**Remember: The goal is to make the component easily testable by providing stable selectors that won't break when styles or structure change.**

Follow these steps:

1. ✅ Identify all key UI elements that need to be tested
2. ✅ Create a consistent naming convention for data-puppet-id attributes
3. ✅ Add data-puppet-id attributes to all important elements
4. ✅ Create test utilities to demonstrate attribute usage
5. ✅ Document the data-puppet-id attributes for testing
6. ✅ Verify attributes work with testing tools

### Checklist

- [x] Core Component Attributes
  - [x] Add data-puppet-id="messages-container" to the messages container
  - [x] Add data-puppet-id="chat-input" to the input field
  - [x] Add data-puppet-id="send-button" to the send button
  - [x] Add data-puppet-id="chat-container" to the main chat container
- [x] Message Attributes
  - [x] Add data-puppet-id="user-message" to user message components
  - [x] Add data-puppet-id="ai-message" to AI message components
  - [ ] Add data-puppet-id="message-timestamp" to message timestamps
  - [x] Add data-puppet-id="message-avatar" to message avatars
- [x] State Indicators
  - [x] Add data-puppet-id="loading-indicator" to loading states
  - [ ] Add data-puppet-id="error-message" to error messages
  - [ ] Add data-puppet-id="empty-state" to empty state
- [x] Testing
  - [x] Create basic test script using puppet-page
  - [x] Verify all elements can be selected using data-puppet-id attributes
  - [x] Document test examples in the testing guide

### Notes

- Use consistent naming conventions (kebab-case is recommended)
- Avoid using class names or DOM structure for test selectors
- Consider adding data-state attributes for elements with multiple states
- Keep attribute names descriptive and aligned with the element's purpose

### Testing with puppet-page

To test the data-puppet-id implementation, you can use the `puppet-page` tool to verify that all elements can be selected reliably.

#### Setup

1. Build the project (if not already built):
   ```bash
   fnode build
   ```

2. Start the development server:
   ```bash
   fnode watch
   ```

3. Launch puppet-page with a free port and follow the instructions with http://localhost:4000/api/help:
   ```bash
   # Find a free port (4000 is used as an example)
   puppet-page --url http://localhost:3000/dist/app/esm --port 4000
   ```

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

- [x] Pattern Detection
  - [x] Create regex or parser for `<think>...</think>` patterns
  - [x] Implement message preprocessing function
  - [x] Handle nested thinking patterns
  - [x] Test with various thinking pattern formats
- [x] UI Components
  - [x] Design and implement "thinking" indicator
  - [x] Create animation for thinking state
  - [x] Ensure smooth transition from thinking to response
- [x] Message Processing
  - [x] Filter out thinking content from displayed messages
  - [x] Store original messages for debugging
  - [x] Add option to toggle visibility of thinking content
  - [x] Handle streaming of thinking content

### Notes

- Different AI models may use different formats for chain of thought
- Consider adding a configuration option to customize the thinking pattern regex
- Ensure the thinking indicator is accessible and not distracting

### Implementation Summary

The Chain of Thought Processing feature has been implemented with the following components:

1. **Message Processor Utility** (`src/utils/messageProcessor.js`):
   - Detects and extracts thinking content using regex patterns
   - Processes streaming messages to handle partial thinking content
   - Provides functions to check if a message is in thinking state

2. **Thinking Indicator** (`src/messages/ThinkingIndicator.js`):
   - Visual indicator shown when AI is in thinking state
   - Uses the same animation style as the loading indicator for consistency

3. **Debug Mode**:
   - Toggle with Ctrl+Shift+D keyboard shortcut
   - Shows/hides thinking content for debugging purposes
   - Accessible through the debug toggle component

4. **Message Processing Flow**:
   - Incoming AI messages are processed to detect thinking patterns
   - Thinking content is filtered out from displayed messages
   - Original messages are stored for debugging purposes
   - Smooth transition between thinking and response states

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
