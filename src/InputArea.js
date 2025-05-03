import React from "react";
import { Box, TextField, Button } from "@mui/material";
import { styled } from "@mui/system";
import { IoSend } from "react-icons/io5";

const InputContainer = styled(Box)({
  display: "flex",
  gap: "10px",
  padding: "16px 0 0",
  borderTop: "1px solid #eee",
});

const InputArea = ({ value, onChange, onSend }) => {
  return (
    <InputContainer
      data-puppet-id="input-container"
      data-puppet-tags="container input form">
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Type your message..."
        value={value}
        onChange={onChange}
        onKeyPress={(e) => e.key === "Enter" && onSend()}
        size="small"
        autoComplete="off"
        inputProps={{
          "data-puppet-id": "chat-input",
          "data-puppet-tags": "input text message"
        }}
      />
      <Button
        variant="contained"
        color="primary"
        onClick={onSend}
        disabled={!value.trim()}
        sx={{ minWidth: "100px" }}
        endIcon={<IoSend />}
        data-puppet-id="send-button"
        data-puppet-tags="button action primary"
      >
        Send
      </Button>
    </InputContainer>
  );
};

export default InputArea;
