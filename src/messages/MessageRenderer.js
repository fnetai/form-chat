import React from "react";
import UserMessage from "./UserMessage";
import AIMessage from "./AIMessage";

const MessageRenderer = ({ message, index }) => {
  if (message.role === "user") {
    return <UserMessage content={message.content} messageIndex={index} />;
  }
  return <AIMessage content={message.content} messageIndex={index} />;
};

export default MessageRenderer;