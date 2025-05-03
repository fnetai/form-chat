import React, { useState, useEffect, useRef } from "react";
import { styled } from "@mui/system";
import { Box } from "@mui/material";
import MessagesContainer from "./messages/MessagesContainer";
import MessageRenderer from "./messages/MessageRenderer";
import InputArea from "./InputArea";
import ThinkingIndicator from "./messages/ThinkingIndicator";
import DebugToggle from "./messages/DebugToggle";
import { useChat } from "@ai-sdk/react";
import { isThinking, processStreamingMessage } from "./utils/messageProcessor";

const ChatContainer = styled("div")(({ theme }) => ({
  height: "100%",
  // boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
  borderRadius: "4px",
  display: "flex",
  flexDirection: "column",

  boxSizing: "border-box",
}));

const ChatUI = (props) => {
  const [newMessage, setNewMessage] = useState("");
  const [isThinkingActive, setIsThinkingActive] = useState(false);
  const [processedMessages, setProcessedMessages] = useState([]);
  const [showThinkingContent, setShowThinkingContent] = useState(false);
  const lastMessageRef = useRef(null);

  // Get thinking pattern from props or use default
  const thinkingPattern = props.thinkingPattern || /<think>([\s\S]*?)<\/think>/g;
  const showThinking = props.showThinking !== undefined ? props.showThinking : true;
  const debugMode = props.debug || false;

  // Message processing options
  const messageOptions = {
    thinkingPattern,
    showThinking,
    showThinkingContent
  };

  const { messages, setInput, append, isLoading } = useChat({
    api: props.api,
    streamProtocol: props.streamProtocol || "text",
    initialInput: props.initialInput || "",
    initialMessages: props.initialMessages || [],
    onResponse: (response) => {
      // Check if the response contains thinking content
      if (response.content && isThinking(response.content)) {
        setIsThinkingActive(true);
      } else {
        setIsThinkingActive(false);
      }

      // Call the original onResponse if provided
      if (props.onResponse) {
        props.onResponse(response);
      }
    },
    onToolCall: props.onToolCall,
    onFinish: (message) => {
      setIsThinkingActive(false);

      // Call the original onFinish if provided
      if (props.onFinish) {
        props.onFinish(message);
      }
    },
    onError: props.onError,
  });

  // Process messages when they change
  useEffect(() => {
    // Create a stable reference to the thinkingPattern
    const patternRef = thinkingPattern;

    const processed = messages.map(message => {
      if (message.role === "assistant") {
        // Process assistant messages to handle thinking content
        const processResult = processStreamingMessage(message.content, { thinkingPattern: patternRef });
        return {
          ...message,
          processedContent: processResult.processedContent,
          hasThinking: processResult.hasThinking,
          thinking: processResult.thinking,
          thinkingContent: processResult.thinkingContent
        };
      }
      return message;
    });

    // Check if the last message is in thinking state
    const lastMessage = processed[processed.length - 1];
    const shouldBeThinking = lastMessage && lastMessage.role === "assistant" && lastMessage.thinking;

    // Update states in a batch to avoid multiple re-renders
    setProcessedMessages(processed);

    // Only update thinking state if it's different
    if (shouldBeThinking !== isThinkingActive) {
      setIsThinkingActive(shouldBeThinking);
    }

    // Store the last message for reference
    lastMessageRef.current = lastMessage;

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages, isLoading]); // Only depend on messages and loading state

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      append({ role: "user", content: newMessage });
      setNewMessage("");
    }
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    const container = document.getElementById("messages-container");
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [processedMessages.length, isLoading]); // Only scroll when message count changes or loading state changes

  return (
    <ChatContainer
        data-puppet-id="chat-container"
        data-puppet-tags="container main-component chat"
        data-thinking={isThinkingActive ? "true" : "false"}>
      {/* Debug toggle for showing/hiding thinking content */}
      {debugMode && (
        <DebugToggle
          showThinking={showThinkingContent}
          onToggle={() => setShowThinkingContent(!showThinkingContent)}
          visible={true}
        />
      )}

      <MessagesContainer
        id="messages-container"
        data-puppet-id="messages-container"
        data-puppet-tags="container messages scrollable">
        {processedMessages.map((message, index) => {
          // Determine content based on message type and debug settings
          let content = message.content;

          if (message.role === "assistant") {
            if (showThinkingContent && debugMode && message.originalContent) {
              content = message.originalContent;
            } else if (message.processedContent !== undefined) {
              content = message.processedContent;
            }
          }

          return (
            <MessageRenderer
              key={index}
              message={{
                ...message,
                content
              }}
              index={index}
              options={messageOptions}
            />
          );
        })}

        {/* Show thinking indicator when AI is in thinking state */}
        {isThinkingActive && showThinking && (
          <ThinkingIndicator visible={true} />
        )}

        {/* Show loading indicator when waiting for AI response */}
        {isLoading && !isThinkingActive && (
          <Box
            sx={{ p: 2, textAlign: 'center' }}
            data-puppet-id="loading-indicator"
            data-puppet-tags="indicator loading state">
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </Box>
        )}
      </MessagesContainer>
      <InputArea
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        onSend={handleSendMessage}
      />
    </ChatContainer>
  );
};

export default ChatUI;