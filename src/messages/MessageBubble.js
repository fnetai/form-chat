import React from "react";
import { Box, Avatar } from "@mui/material";
import { styled } from "@mui/system";

const BubbleContainer = styled(Box)(({ isUser }) => ({
  display: "flex",
  alignItems: "flex-start",
  marginBottom: "16px",
  flexDirection: isUser ? "row-reverse" : "row",
}));

const Bubble = styled(Box)(({ isUser }) => ({
  padding: "12px 16px",
  borderRadius: "4px",
  backgroundColor: isUser ? "#f5f5f5" : "#ffffff",
  color: "black",
  marginLeft: isUser ? "0" : "8px",
  marginRight: isUser ? "8px" : "0",
  boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
  wordBreak: "break-word",
  fontSize: "calc(var(--font-size) * 0.5)",
}));

const MessageBubble = ({ isUser, avatar, children }) => {
  return (
    <BubbleContainer isUser={isUser}>
      <Avatar variant="rounded" sx={{ width: 32, height: 32 }}>
        {avatar}
      </Avatar>
      <Bubble isUser={isUser}>{children}</Bubble>
    </BubbleContainer>
  );
};

export default MessageBubble;
