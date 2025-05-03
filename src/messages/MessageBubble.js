import React from "react";
import { Box, Avatar } from "@mui/material";
import { styled } from "@mui/system";

const BubbleContainer = styled(Box)(({ className }) => {
  const isUserContainer = className === "user-bubble-container";
  return {
    display: "flex",
    alignItems: "flex-start",
    marginBottom: "16px",
    flexDirection: isUserContainer ? "row-reverse" : "row",
  };
});

const Bubble = styled(Box)(({ className }) => {
  const isUserBubble = className === "user-bubble";
  return {
    padding: "12px 16px",
    borderRadius: "4px",
    backgroundColor: isUserBubble ? "#f5f5f5" : "#ffffff",
    color: "black",
    marginLeft: isUserBubble ? "0" : "8px",
    marginRight: isUserBubble ? "8px" : "0",
    boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
    wordBreak: "break-word",
    fontSize: "calc(var(--font-size) * 0.5)",
  };
});

const MessageBubble = ({ isUser, avatar, children, ...props }) => {
  // Özel data özniteliklerini ayırıyoruz
  const {
    'data-puppet-id': dataPuppetId,
    'data-puppet-tags': dataPuppetTags
  } = props;

  return (
    <BubbleContainer
      className={isUser ? "user-bubble-container" : "ai-bubble-container"}
      data-puppet-id={dataPuppetId}
      data-puppet-tags={dataPuppetTags}
      data-user={isUser ? "true" : "false"}
      data-puppet-selector={isUser ? ".user-bubble" : ".ai-bubble"}
    >
      <Avatar
        variant="rounded"
        sx={{ width: 32, height: 32 }}
        data-puppet-id="message-avatar"
        data-puppet-tags="avatar icon"
      >
        {avatar}
      </Avatar>
      <Bubble
        className={isUser ? "user-bubble" : "ai-bubble"}
        data-puppet-id={isUser ? "user-bubble" : "ai-bubble"}
        data-puppet-tags={`bubble content ${isUser ? "user" : "ai"}`}
        data-user={isUser ? "true" : "false"}
      >
        {children}
      </Bubble>
    </BubbleContainer>
  );
};

export default MessageBubble;
