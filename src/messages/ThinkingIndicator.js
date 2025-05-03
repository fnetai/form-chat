import React from "react";
import { Box } from "@mui/material";
import { styled } from "@mui/system";

const ThinkingContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "8px 12px",
  borderRadius: "4px",
  backgroundColor: "#f0f7ff",
  color: "#3f51b5",
  margin: "8px 0",
  boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
  fontSize: "0.875rem",
}));

const ThinkingIndicator = ({ visible = true }) => {
  if (!visible) return null;
  
  return (
    <ThinkingContainer
      data-puppet-id="thinking-indicator"
      data-puppet-tags="indicator thinking state"
    >
      <div className="thinking-indicator">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <span style={{ marginLeft: "8px" }}>Thinking...</span>
    </ThinkingContainer>
  );
};

export default ThinkingIndicator;
