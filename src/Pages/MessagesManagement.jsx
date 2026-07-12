import { useEffect, useState } from "react";
import { Box, Container, Typography } from "@mui/material";
import Sidebar from "../Components/Sidebar";
import MessageTable from "../Components/MessageTable";

function MessagesManagement() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const savedMessages = JSON.parse(localStorage.getItem("messages")) || [];
    setMessages(savedMessages);
  }, []);

  const updateStorage = (updatedMessages) => {
    setMessages(updatedMessages);
    localStorage.setItem("messages", JSON.stringify(updatedMessages));
  };

  const handleApprove = (id) => {
    const updatedMessages = messages.map((message) =>
      message.id === id ? { ...message, status: "Approved" } : message
    );

    updateStorage(updatedMessages);
  };

  const handleReject = (id) => {
    const updatedMessages = messages.map((message) =>
      message.id === id ? { ...message, status: "Rejected" } : message
    );

    updateStorage(updatedMessages);
  };

  const handleDelete = (id) => {
    const updatedMessages = messages.filter((message) => message.id !== id);
    updateStorage(updatedMessages);
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "#f4fbff", p: 2 }}>
      <Container maxWidth="xl">
        <Box sx={{ display: "flex", gap: 3 }}>
          <Sidebar />

          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" fontWeight="900" color="#145DA0" mb={3}>
              Messages Management
            </Typography>

            <MessageTable
              messages={messages}
              onApprove={handleApprove}
              onReject={handleReject}
              onDelete={handleDelete}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default MessagesManagement;