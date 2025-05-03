# Feature Request for Puppet-Page

## Overview

After extensive testing with puppet-page for automated browser testing of React applications, I've identified several potential enhancements that would significantly improve the developer experience and testing efficiency. These suggestions are based on practical usage patterns and common testing scenarios.

## Proposed Enhancements

### 1. Element State Verification Endpoints

```
GET /api/is-visible/:puppetId
GET /api/is-enabled/:puppetId
GET /api/is-checked/:puppetId
```

**Rationale**: Currently, developers must write custom JavaScript to verify element states, which adds complexity to test scripts. Direct endpoints would simplify common verification tasks.

**Example Usage**:
```bash
curl -X GET http://localhost:4000/api/is-visible/submit-button
# Returns: {"visible": true}
```

### 2. Attribute and Style Inspection Endpoints

```
GET /api/attributes/:puppetId
GET /api/styles/:puppetId
```

**Rationale**: Testing often requires verification of element attributes and computed styles. Dedicated endpoints would eliminate the need for complex JavaScript selectors.

**Example Usage**:
```bash
curl -X GET "http://localhost:4000/api/attributes/username-field?attributes=value,required,maxlength"
# Returns: {"value": "test", "required": true, "maxlength": "50"}
```

### 3. Element Count Endpoints

```
GET /api/puppet-elements/count-by-tag/:tag
GET /api/puppet-elements/count
```

**Rationale**: Counting elements is a common testing task that currently requires JavaScript execution. Direct count endpoints would simplify test assertions.

**Example Usage**:
```bash
curl -X GET http://localhost:4000/api/puppet-elements/count-by-tag/button
# Returns: {"count": 5}
```

### 4. Text Content Extraction Endpoint

```
GET /api/text/:puppetId
```

**Rationale**: Extracting text content is one of the most common testing operations. A dedicated endpoint would simplify this process.

**Example Usage**:
```bash
curl -X GET http://localhost:4000/api/text/error-message
# Returns: {"text": "Invalid username or password"}
```

### 5. Form Interaction Helpers

```
POST /api/form/fill
POST /api/form/submit
```

**Rationale**: Form filling and submission are extremely common testing scenarios that currently require multiple API calls.

**Example Usage**:
```bash
curl -X POST http://localhost:4000/api/form/fill -H "Content-Type: application/json" -d '{
  "fields": [
    {"puppetId": "username", "value": "testuser"},
    {"puppetId": "password", "value": "password123"}
  ]
}'
```

### 6. Wait Conditions

```
POST /api/wait-for
```

**Rationale**: Testing asynchronous applications often requires waiting for specific conditions. A flexible wait endpoint would improve test reliability.

**Example Usage**:
```bash
curl -X POST http://localhost:4000/api/wait-for -H "Content-Type: application/json" -d '{
  "condition": "element-visible",
  "puppetId": "success-message",
  "timeout": 5000
}'
```

### 7. Keyboard Shortcut Combinations

```
POST /api/keyboard/shortcut
```

**Rationale**: Testing keyboard shortcuts is currently cumbersome. A dedicated endpoint would simplify testing of keyboard interactions.

**Example Usage**:
```bash
curl -X POST http://localhost:4000/api/keyboard/shortcut -H "Content-Type: application/json" -d '{
  "shortcut": "Ctrl+S"
}'
```

### 8. Element Existence Check

```
GET /api/exists/:puppetId
```

**Rationale**: Checking if an element exists is a fundamental testing operation that should be simplified.

**Example Usage**:
```bash
curl -X GET http://localhost:4000/api/exists/logout-button
# Returns: {"exists": true}
```

### 9. Multiple Element Interaction

```
POST /api/batch
```

**Rationale**: Many test scenarios require multiple sequential operations. A batch endpoint would reduce HTTP overhead and simplify scripts.

**Example Usage**:
```bash
curl -X POST http://localhost:4000/api/batch -H "Content-Type: application/json" -d '{
  "operations": [
    {"type": "input", "puppetId": "username", "text": "testuser"},
    {"type": "input", "puppetId": "password", "text": "password123"},
    {"type": "click", "puppetId": "login-button"}
  ]
}'
```

### 10. Element Location and Dimensions

```
GET /api/geometry/:puppetId
```

**Rationale**: Testing UI layouts often requires verifying element positions and dimensions.

**Example Usage**:
```bash
curl -X GET http://localhost:4000/api/geometry/header
# Returns: {"x": 0, "y": 0, "width": 1024, "height": 60}
```

## Experience and Additional Feedback

Working with puppet-page has been a significant improvement over traditional browser automation tools. The data-puppet-* attributes approach is particularly powerful, providing a clean separation between testing concerns and application code.

Some observations from my experience:

1. **Simplified Selectors**: The data-puppet-id approach dramatically reduces the brittleness of tests compared to CSS selectors.

2. **Tag-based Selection**: The ability to select elements by tags is extremely useful for grouping related elements.

3. **Direct API Access**: The HTTP API makes it easy to integrate with any testing framework or language.

4. **Documentation**: The built-in documentation is helpful, but could benefit from more examples of complex testing scenarios.

5. **Error Handling**: More detailed error messages when elements aren't found would help with debugging.

6. **Performance**: For complex applications, some operations can be slow. Batch operations would help mitigate this.

7. **Streaming Support**: For applications that use streaming data (like chat applications), better support for monitoring changes would be valuable.

Overall, puppet-page represents a significant step forward in browser testing tools, particularly for React applications. The proposed enhancements would further cement its position as a leading solution for automated browser testing.
