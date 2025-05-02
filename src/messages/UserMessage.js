import React from "react";
import MessageBubble from "./MessageBubble";
import { FaUserCircle } from "react-icons/fa";

const UserMessage = ({ content }) => (
  <MessageBubble isUser={true} avatar={<FaUserCircle />} data-testid="user-message">
    {content}
  </MessageBubble>
);

export default UserMessage;