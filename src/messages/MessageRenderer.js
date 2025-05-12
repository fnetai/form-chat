import React from "react";
import UserMessage from "./UserMessage";
import AIMessage from "./AIMessage";

const MessageRenderer = ({ message, index, options = {} }) => {
  // Sadece en kritik test özniteliklerini ekleyelim
  const messageId = `${message.role}-message-${index}`;

  if (message.role === "user") {
    return (
      <div data-puppet-id={messageId} data-puppet-tags="user message">
        <UserMessage content={message.content} messageIndex={index} />
      </div>
    );
  }

  // AI mesajları için, thinking durumu önemli olabilir
  const aiAttributes = message.hasThinking ? { "data-has-thinking": "true" } : {};

  return (
    <div
      data-puppet-id={messageId}
      data-puppet-tags="ai message"
      {...aiAttributes}
    >
      <AIMessage
        content={message.content}
        messageIndex={index}
        options={options}
        message={message}
      />
    </div>
  );
};

export default MessageRenderer;