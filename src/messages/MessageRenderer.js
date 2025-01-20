import React from "react";
import UserMessage from "./UserMessage";
import AIMessage from "./AIMessage";

const MessageRenderer = ({ message, key }) => {
  if (message.role === "user") {
    return <UserMessage key={key} content={message.content} />;
  }
  return <AIMessage key={key} content={message.content} />;
};

export default MessageRenderer;