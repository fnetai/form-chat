# @fnet/form-chat Developer Guide

## Overview

The `@fnet/form-chat` library is designed to facilitate the integration of a chat interface into your React applications. It provides components and utilities to manage and display chat conversations, including user and AI messages, with support for typing indicators, message processing, and handling AI message states such as "thinking" or "responding." Developers can customize the chat interface to fit their specific needs using the public API provided by the library.

## Installation

You can install the `@fnet/form-chat` library via npm or yarn:

Using npm:

```bash
npm install @fnet/form-chat
```

Using yarn:

```bash
yarn add @fnet/form-chat
```

## Usage

To use the `@fnet/form-chat` library, import and include the chat component within your React application. You'll need to initialize the chat with necessary properties, such as API configurations and any required callbacks for handling chat events.

```jsx
import React from 'react';
import Chat from '@fnet/form-chat';

const MyChatComponent = () => {
  return (
    <Chat
      chat={{
        api: "https://api.example.com/chat"
      }}
    />
  );
};

export default MyChatComponent;
```

## Configuration Options

The `@fnet/form-chat` component accepts the following configuration options:

### Chat Configuration

The `chat` property is an object that contains the core configuration for the chat interface:

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `api` | string | - | API endpoint used for fetching chat responses (required) |
| `thinkingPattern` | RegExp | `/<think>([\s\S]*?)<\/think>/g` | Regular expression to match thinking content within messages |
| `showThinking` | boolean | `true` | Determines if thinking content should be displayed by default |
| `debug` | boolean | `false` | Enables debug mode to display the thinking toggle and additional information |
| `streamProtocol` | string | `"text"` | Protocol used for streaming data from the server (`"text"`, `"json"`, or `"sse"`) |
| `initialInput` | string | `""` | Initial input text to prefill in the chat input field |
| `initialMessages` | array | `[]` | Pre-populated messages to display when the chat interface loads |
| `onResponse` | function | - | Callback function to handle API responses |
| `onToolCall` | function | - | Callback function invoked when a tool call is triggered |
| `onFinish` | function | - | Callback function to handle the completion of a chat session |
| `onError` | function | - | Callback function to handle errors during chat interactions |

### Layout Configuration

The component also accepts these layout configuration properties:

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `title` | string | - | Title displayed at the top of the chat interface |
| `description` | string | - | Description text displayed below the title |
| `progress` | boolean | `false` | Whether to show a progress indicator in the interface |
| `controls` | array | - | Control buttons to display in the interface |
| `contentFlexGrow` | number | `1` | Flex grow value for the content area |
| `contentOverflow` | string | `"hidden"` | Overflow behavior for the content area |

## Examples

Here are some examples on how to customize the `@fnet/form-chat` components:

### Basic Setup

Integrate a basic chat interface with required API endpoint:

```jsx
import React from 'react';
import Chat from '@fnet/form-chat';

export const BasicChat = () => {
  return (
    <Chat
      chat={{
        api: "https://api.example.com/chat"
      }}
    />
  );
};
```

### Custom Message Processing

You can process AI messages to handle certain patterns or states like 'thinking':

```jsx
import React from 'react';
import Chat from '@fnet/form-chat';

const handleResponse = (response) => {
  console.log('Response:', response);
};

const customThinkingPattern = /<think>(.*?)<\/think>/g;

export const CustomProcessingChat = () => {
  return (
    <Chat
      chat={{
        api: "https://api.example.com/chat",
        onResponse: handleResponse,
        thinkingPattern: customThinkingPattern,
      }}
    />
  );
};
```

### Debug Mode

Enable debug mode to visualize message processing states:

```jsx
import React from 'react';
import Chat from '@fnet/form-chat';

export const DebugChat = () => {
  return (
    <Chat
      chat={{
        api: "https://api.example.com/chat",
        debug: true,
      }}
    />
  );
};
```

### Layout Customization

Customize the layout of the chat interface:

```jsx
import React from 'react';
import Chat from '@fnet/form-chat';

export const CustomLayoutChat = () => {
  return (
    <Chat
      chat={{
        api: "https://api.example.com/chat",
      }}
      title="Customer Support"
      description="How can we help you today?"
      contentFlexGrow={2}
      contentOverflow="auto"
      progress={true}
      controls={[
        { title: "Clear Chat", action: "clearChat" },
        { title: "Settings", action: "openSettings" }
      ]}
    />
  );
};
```

### Initial Messages

Pre-populate the chat with initial messages:

```jsx
import React from 'react';
import Chat from '@fnet/form-chat';

export const PrePopulatedChat = () => {
  return (
    <Chat
      chat={{
        api: "https://api.example.com/chat",
        initialMessages: [
          { role: "assistant", content: "Hello! How can I help you today?" },
          { role: "user", content: "I have a question about your services." },
          { role: "assistant", content: "I'd be happy to answer any questions about our services. What would you like to know?" }
        ]
      }}
    />
  );
};
```

## Acknowledgement

The `@fnet/form-chat` library uses components and utilities from `@mui/material` and `react-icons` to enhance its UI and functionality.
