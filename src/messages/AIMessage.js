import React from "react";
import MessageBubble from "./MessageBubble";
import { IoSparkles } from "react-icons/io5";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { processMessage } from "../utils/messageProcessor";

const AIMessage = ({ content, options = {}, message }) => {
  // Process the message to handle thinking content
  const { processedContent, hasThinking } = processMessage(content, options);

  // Check if the message is in thinking state
  const isThinking = message && message.thinking;

  return (
    <MessageBubble
      isUser={false}
      avatar={<IoSparkles />}
      data-puppet-id="ai-message"
      data-puppet-tags="message bubble ai assistant"
      data-has-thinking={hasThinking ? "true" : "false"}
      data-thinking={isThinking ? "true" : "false"}
    >
      {isThinking ? (
        <div className="thinking-indicator-inline">
          <span></span>
          <span></span>
          <span></span>
        </div>
      ) : (
        <ReactMarkdown
          className="markdown-content"
          remarkPlugins={[remarkGfm]}
        >
          {processedContent}
        </ReactMarkdown>
      )}
    </MessageBubble>
  );
};

export default AIMessage;