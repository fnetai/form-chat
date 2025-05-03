import React, { useState, useEffect } from "react";
import { styled } from "@mui/system";
import { Box } from "@mui/material";
import MessagesContainer from "./messages/MessagesContainer";
import MessageRenderer from "./messages/MessageRenderer";
import InputArea from "./InputArea";
import { useChat } from "@ai-sdk/react";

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
  const { messages, setInput, append, isLoading } = useChat({
    api: props.api,
    streamProtocol: props.streamProtocol || "text",
    initialInput: props.initialInput || "",
    initialMessages: props.initialMessages || [],
    onResponse: props.onResponse,
    onToolCall: props.onToolCall,
    onFinish: props.onFinish,
    onError: props.onError,
  });

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      append({ role: "user", content: newMessage });
      setNewMessage("");
    }
  };

  useEffect(() => {
    const container = document.getElementById("messages-container");
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages]);

  return (
    <ChatContainer
        data-puppet-id="chat-container"
        data-puppet-tags="container main-component chat">
      <MessagesContainer
        id="messages-container"
        data-puppet-id="messages-container"
        data-puppet-tags="container messages scrollable">
        {messages.map((message, index) => (
          <MessageRenderer key={index} message={message} index={index} />
        ))}
        {isLoading && (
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