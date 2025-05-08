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
  const isInputEmpty = !value.trim();

  return (
    <InputContainer data-puppet-id="input-container">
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
          "data-puppet-id": "chat-input"
        }}
      />
      <Button
        variant="contained"
        color="primary"
        onClick={onSend}
        disabled={isInputEmpty}
        sx={{ minWidth: "100px" }}
        endIcon={<IoSend />}
        data-puppet-id="send-button"
      >
        Send
      </Button>
    </InputContainer>
  );
};

export default InputArea;
