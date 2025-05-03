import React from "react";
import UserMessage from "./UserMessage";
import AIMessage from "./AIMessage";

const MessageRenderer = ({ message, index }) => {
  if (message.role === "user") {
    return (
      <div
        data-puppet-id="message-item"
        data-role="user"
        data-index={index}
        data-puppet-tags="message user"
        data-puppet-selector=".user-bubble"
      >
        <UserMessage content={message.content} messageIndex={index} />
      </div>
    );
  }
  return (
    <div
      data-puppet-id="message-item"
      data-role="assistant"
      data-index={index}
      data-puppet-tags="message ai assistant"
      data-puppet-selector=".ai-bubble"
    >
      <AIMessage content={message.content} messageIndex={index} />
    </div>
  );
};

export default MessageRenderer;