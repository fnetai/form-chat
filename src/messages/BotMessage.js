import React from "react";
import MessageBubble from "./MessageBubble";
import { IoSparkles } from "react-icons/io5";
import ReactMarkdown from "react-markdown";

const BotMessage = ({ content }) => (
  <MessageBubble isUser={false} avatar={<IoSparkles />}>
    <ReactMarkdown>{content}</ReactMarkdown>
  </MessageBubble>
);

export default BotMessage;