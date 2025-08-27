import React from "react";
import MessageBubble from "./MessageBubble";
import { FaUserCircle } from "react-icons/fa";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const UserMessage = ({ content }) => (
  <MessageBubble
    isUser={true}
    avatar={<FaUserCircle />}
    data-puppet-id="user-message"
    data-puppet-tags="message bubble user"
  >
    <ReactMarkdown
      className="markdown-content"
      remarkPlugins={[remarkGfm]}
    >
      {content}
    </ReactMarkdown>
  </MessageBubble>
);

export default UserMessage;