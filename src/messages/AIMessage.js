import React from "react";
import MessageBubble from "./MessageBubble";
import { IoSparkles } from "react-icons/io5";
import ReactMarkdown from "react-markdown";

const AIMessage = ({ content }) => (
  <MessageBubble isUser={false} avatar={<IoSparkles />} data-puppet-id="ai-message">
    <ReactMarkdown>{content}</ReactMarkdown>
  </MessageBubble>
);

export default AIMessage;