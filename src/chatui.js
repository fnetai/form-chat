import React, { useState, useEffect } from "react";
import { Box, Typography, Avatar, TextField, Button } from "@mui/material";
import { styled } from "@mui/system";
import { FaUserCircle } from "react-icons/fa";
import { IoSend, IoSparkles } from "react-icons/io5";
import { useChat } from '@ai-sdk/react';
import ReactMarkdown from "react-markdown";

// Styled component for the chat container
const ChatContainer = styled("div")(({ theme }) => ({
  // maxWidth: "100%",
  // margin: "20px auto",
  height: "100%",
  // padding: "20px",
  boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
  borderRadius: "4px",
  height: "100%",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column"
}));

// Styled component for the messages container
const MessagesContainer = styled(Box)({
  flex: 1,
  overflowY: "auto",
  padding: "10px",
  "&::-webkit-scrollbar": {
    width: "8px"
  },
  "&::-webkit-scrollbar-track": {
    background: "#f1f1f1",
    borderRadius: "10px"
  },
  "&::-webkit-scrollbar-thumb": {
    background: "#888",
    borderRadius: "10px"
  }
});

// Styled component for individual message bubbles
const MessageBubble = styled(Box)(({ isUser }) => ({
  display: "flex",
  alignItems: "flex-start",
  marginBottom: "16px",
  flexDirection: isUser ? "row-reverse" : "row"
}));

// Styled component for message content
const Message = styled(Box)(({ isUser }) => ({
  // maxWidth: "70%",
  padding: "12px 16px",
  borderRadius: "4px",
  // backgroundColor: isUser ? "#1976d2" : "#f5f5f5",
  backgroundColor: isUser ? "#ffffff" : "#f5f5f5",
  // color: isUser ? "white" : "black",
  color: "black",
  marginLeft: isUser ? "0" : "8px",
  marginRight: isUser ? "8px" : "0",
  boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
  wordBreak: "break-word",
  fontSize: "calc(var(--font-size) * 0.5)",
}));

// Styled component for the input container
const InputContainer = styled(Box)({
  display: "flex",
  gap: "10px",
  padding: "16px 0 0",
  borderTop: "1px solid #eee"
});

const ChatUI = (props) => {
  // State for the user's input message
  const [newMessage, setNewMessage] = useState("");

  // useChat hook from AI SDK to handle chat messages and state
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

  // Function to handle sending a user message
  const handleSendMessage = () => {
    setInput(newMessage); // Set the user's input message
    if (newMessage.trim()) {
      append({ role: "user", content: newMessage }); // Append the user's message to the chat
      setNewMessage(""); // Clear the input field
    }
  };

  // Scroll to the bottom of the messages container whenever messages update
  useEffect(() => {
    // console.log('messages', messages);
    const container = document.getElementById("messages-container");
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages]);

  return (
    <ChatContainer>
      {/* <Typography variant="h6" gutterBottom sx={{ borderBottom: "1px solid #eee", pb: 1 }}>
        AI Support Chat
      </Typography> */}

      {/* Container for displaying chat messages */}
      <MessagesContainer id="messages-container">
        {messages.map((message, index) => (
          <MessageBubble key={index} isUser={message.role === "user"}>
            <Avatar
              variant="rounded"
              sx={{
                bgcolor: message.role === "user" ? "#1976d2" : "#f50057",
                width: 32,
                height: 32
              }}
            >
              {message.role === "user" ? <FaUserCircle /> : <IoSparkles />}
            </Avatar>
            <Message isUser={message.role === "user"}>
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </Message>
          </MessageBubble>
        ))}
        {/* {isLoading && (
          // Display a "Typing..." indicator when the bot is generating a response
          <MessageBubble isUser={false}>
            <Avatar
              sx={{
                bgcolor: "#f50057",
                width: 32,
                height: 32
              }}
            >
              <IoSparkles />
            </Avatar>
            <Message isUser={false}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <CircularProgress size={20} />
                <Typography>Typing...</Typography>
              </Box>
            </Message>
          </MessageBubble>
        )} */}
      </MessagesContainer>

      {/* Input area for user messages */}
      <InputContainer>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Type your message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
          size="small"
          autoComplete="off"
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handleSendMessage}
          disabled={!newMessage.trim()} // Disable send button if input is empty
          sx={{ minWidth: "100px" }}
          endIcon={<IoSend />}
        >
          Send
        </Button>
      </InputContainer>
    </ChatContainer>
  );
};

export default ChatUI;