import React from "react";
import { Box, Switch, FormControlLabel, Typography } from "@mui/material";
import { styled } from "@mui/system";

const DebugContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: "4px 8px",
  backgroundColor: "#f5f5f5",
  borderRadius: "4px",
  marginBottom: "8px",
  fontSize: "0.75rem",
}));

const DebugToggle = ({ showThinking, onToggle, visible = false }) => {
  if (!visible) return null;
  
  return (
    <DebugContainer
      data-puppet-id="debug-toggle"
      data-puppet-tags="debug toggle control"
    >
      <FormControlLabel
        control={
          <Switch
            size="small"
            checked={showThinking}
            onChange={onToggle}
            data-puppet-id="thinking-toggle"
          />
        }
        label={
          <Typography variant="caption">
            {showThinking ? "Hide Thinking" : "Show Thinking"}
          </Typography>
        }
      />
    </DebugContainer>
  );
};

export default DebugToggle;
