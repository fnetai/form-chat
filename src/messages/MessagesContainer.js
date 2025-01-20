import { styled } from "@mui/system";
import { Box } from "@mui/material";

const MessagesContainer = styled(Box)({
  flex: 1,
  overflow: "auto", // Enables both horizontal and vertical scrollbars
  padding: "10px",
  "&::-webkit-scrollbar": {
    width: "8px", // Vertical scrollbar width
    height: "8px", // Horizontal scrollbar height
  },
  "&::-webkit-scrollbar-track": {
    background: "#f1f1f1",
    borderRadius: "10px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "#888",
    borderRadius: "10px",
  },
  "&::-webkit-scrollbar-thumb:hover": {
    background: "#555", // Darker color for hover effect
  },
  border: "1px solid rgba(0,0,0,0.23)",
  borderRadius: "4px",
});

export default MessagesContainer;