import React from "react";
import MessageBubble from "./MessageBubble";
import { IoSparkles } from "react-icons/io5";
import ReactMarkdown from "react-markdown";
import { processMessage } from "../utils/messageProcessor";

const AIMessage = ({ content, options = {} }) => {
  // Process the message to handle thinking content
  const { processedContent, hasThinking } = processMessage(content, options);

  return (
    <MessageBubble
      isUser={false}
      avatar={<IoSparkles />}
      data-puppet-id="ai-message"
      data-puppet-tags="message bubble ai assistant"
      data-has-thinking={hasThinking ? "true" : "false"}
    >
      <ReactMarkdown className="markdown-content">
        {processedContent}
      </ReactMarkdown>
    </MessageBubble>
  );
};

export default AIMessage;