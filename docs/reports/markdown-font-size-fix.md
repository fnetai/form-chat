# Report: Markdown Font Size Fix

## Overview

This report documents the fix for inconsistent font sizes between user messages and AI assistant messages in the @fnet/form-chat project. The issue was caused by ReactMarkdown component applying its own default styles to elements, resulting in different font sizes between plain text user messages and markdown-rendered AI messages.

## Problem Description

When testing the responsive font size implementation, we discovered that AI assistant messages appeared to have larger font sizes compared to user messages, despite both using the same `--message-font-size` CSS variable. Upon investigation, we found that:

1. User messages were displayed as plain text directly in the MessageBubble component
2. AI messages were rendered using ReactMarkdown, which applies its own default styles
3. Specifically, the `<p>` elements created by ReactMarkdown had a larger font size than the parent container

This inconsistency created a visual imbalance in the chat interface, with AI messages appearing more prominent than user messages.

## Solution

The solution involved creating a styled wrapper component for ReactMarkdown that enforces consistent styling across all markdown elements. The implementation:

1. Created a `StyledMarkdown` component using MUI's styled API
2. Set `fontSize: 'inherit'` for all common markdown elements to inherit from the parent MessageBubble
3. Adjusted margins and other styling properties to maintain proper spacing
4. Wrapped the ReactMarkdown component with this styled wrapper

```jsx
// Özel stil ile ReactMarkdown bileşenini sarmalıyoruz
const StyledMarkdown = styled('div')({
  // Markdown içindeki tüm paragrafların font boyutunu MessageBubble ile aynı yapıyoruz
  '& p': {
    fontSize: 'inherit', // MessageBubble'dan font boyutunu miras alır
    margin: '0.5em 0', // Daha küçük margin değeri
  },
  // Diğer Markdown elementleri için de benzer ayarlamalar
  '& h1, & h2, & h3, & h4, & h5, & h6': {
    fontSize: 'inherit',
    fontWeight: 'bold',
    margin: '0.5em 0',
  },
  '& ul, & ol': {
    paddingLeft: '1.5em',
    margin: '0.5em 0',
  },
  '& li': {
    fontSize: 'inherit',
  },
  '& code': {
    fontSize: '0.9em',
  },
  '& pre': {
    margin: '0.5em 0',
    padding: '0.5em',
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: '4px',
    overflow: 'auto',
  },
  '& blockquote': {
    margin: '0.5em 0',
    paddingLeft: '0.5em',
    borderLeft: '3px solid rgba(0,0,0,0.1)',
  }
});
```

The updated AIMessage component now uses this wrapper:

```jsx
const AIMessage = ({ content, options = {} }) => {
  // Process the message to handle thinking content
  const { processedContent, hasThinking } = processMessage(content, options);

  return (
    <MessageBubble
      isUser={false}
      avatar={<IoSparkles />}
      data-puppet-id="ai-message"
      data-puppet-tags="message bubble ai assistant"
      data-has-thinking={hasThinking ? "true" : "false"}
    >
      <StyledMarkdown>
        <ReactMarkdown>{processedContent}</ReactMarkdown>
      </StyledMarkdown>
    </MessageBubble>
  );
};
```

## Testing Results

Testing with puppet-page confirmed that the font sizes are now consistent:

1. User message bubble font size: 17px
2. AI message paragraph font size: 17px (previously 22px)

This ensures a balanced visual appearance between user and AI messages, improving the overall user experience.

## Additional Benefits

Beyond fixing the font size inconsistency, this solution provides several additional benefits:

1. **Better Markdown Styling**: The solution provides consistent styling for all markdown elements (headings, lists, code blocks, etc.)
2. **Improved Readability**: Consistent font sizes improve readability across the chat interface
3. **Maintainability**: Changes to the MessageBubble font size will now automatically propagate to all markdown elements
4. **Responsive Design**: The solution works seamlessly with the responsive font size implementation

## Related Links

- [Phase 004: Responsive Font Size Optimization](../phases/phase-004.md)
- [Report: Responsive Font Size Implementation](./responsive-font-size-implementation.md)
