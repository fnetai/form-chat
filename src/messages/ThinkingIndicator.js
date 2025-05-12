import React from "react";
import { Box, Avatar } from "@mui/material";
import { styled } from "@mui/system";
import { IoSparkles } from "react-icons/io5";

// Styled components for the new thinking indicator design
const BubbleContainer = styled(Box)({
  display: "flex",
  alignItems: "flex-start",
  marginBottom: "16px",
  flexDirection: "row",
});

const ThinkingBubble = styled(Box)({
  padding: "12px 16px",
  borderRadius: "4px",
  backgroundColor: "#ffffff",
  color: "#3f51b5",
  marginLeft: "8px",
  boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
  fontSize: "var(--font-size-small)",
  display: "inline-flex",
  alignItems: "center",
  minWidth: "auto",
  maxWidth: "70%",
});

const ThinkingIndicator = ({ visible = true }) => {
  if (!visible) return null;

  return (
    <BubbleContainer
      className="ai-bubble-container"
      data-puppet-id="thinking-indicator"
      data-puppet-tags="thinking indicator"
    >
      <Avatar
        variant="rounded"
        sx={{ width: 32, height: 32 }}
        data-puppet-id="ai-avatar"
        data-puppet-tags="avatar icon"
      >
        <IoSparkles />
      </Avatar>
      <ThinkingBubble
        className="ai-thinking-bubble"
        data-puppet-id="ai-thinking-bubble"
        data-puppet-tags="bubble thinking"
      >
        <div className="thinking-indicator">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </ThinkingBubble>
    </BubbleContainer>
  );
};

export default ThinkingIndicator;
