import React from "react";
import UserMessage from "./UserMessage";
import BotMessage from "./BotMessage";

const MessageRenderer = ({ message, key }) => {
  if (message.role === "user") {
    return <UserMessage key={key} content={message.content} />;
  }
  return <BotMessage key={key} content={message.content} />;
};

export default MessageRenderer;