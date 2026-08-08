import { useEffect, useState } from "react";

import {
  Box,
  Card,
  Container,
  Typography,
  Chip,
} from "@mui/material";

import Sidebar from "../../Components/common/Sidebar";
import MessageTable from "../../Components/tables/MessageTable";

import MessageRoundedIcon from "@mui/icons-material/MessageRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";

function MessagesManagement() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const savedMessages =
      JSON.parse(localStorage.getItem("messages")) || [];

    setMessages(savedMessages);
  }, []);

  const updateStorage = (updatedMessages) => {
    setMessages(updatedMessages);

    localStorage.setItem(
      "messages",
      JSON.stringify(updatedMessages)
    );
  };

  const handleApprove = (id) => {
    const updatedMessages = messages.map((message) =>
      String(message.id) === String(id)
        ? {
            ...message,
            status: "Approved",
          }
        : message
    );

    updateStorage(updatedMessages);
  };

  const handleReject = (id) => {
    const updatedMessages = messages.map((message) =>
      String(message.id) === String(id)
        ? {
            ...message,
            status: "Rejected",
          }
        : message
    );

    updateStorage(updatedMessages);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmDelete) return;

    const updatedMessages = messages.filter(
      (message) =>
        String(message.id) !== String(id)
    );

    updateStorage(updatedMessages);
  };

  const approvedCount = messages.filter(
    (message) => message.status === "Approved"
  ).length;

  const rejectedCount = messages.filter(
    (message) => message.status === "Rejected"
  ).length;

  const pendingCount = messages.filter(
    (message) => message.status === "Pending"
  ).length;

  const summaryCards = [
    {
      title: "Total Messages",
      value: messages.length,
      icon: <MessageRoundedIcon />,
      color: "primary.main",
      background: "primary.light",
    },
    {
      title: "Approved",
      value: approvedCount,
      icon: <CheckCircleRoundedIcon />,
      color: "secondary.main",
      background: "secondary.light",
    },
    {
      title: "Pending",
      value: pendingCount,
      icon: <PendingActionsRoundedIcon />,
      color: "warning.main",
      background: "warning.light",
    },
    {
      title: "Rejected",
      value: rejectedCount,
      icon: <CancelRoundedIcon />,
      color: "error.main",
      background: "error.light",
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        p: {
          xs: 1.5,
          sm: 2,
        },
      }}
    >
      <Container maxWidth="xl" disableGutters>
        <Box
          sx={{
            display: "flex",
            gap: {
              md: 3,
            },
            alignItems: "flex-start",
          }}
        >
          <Sidebar />

          <Box
            component="main"
            sx={{
              flex: 1,
              minWidth: 0,
              pt: {
                xs: 7,
                md: 0,
              },
            }}
          >
            {/* Header */}
            <Card
              sx={{
                p: {
                  xs: 2.5,
                  sm: 3,
                },
                mb: 3,
                display: "flex",
                flexDirection: {
                  xs: "column",
                  sm: "row",
                },
                justifyContent: "space-between",
                alignItems: {
                  xs: "flex-start",
                  sm: "center",
                },
                gap: 2,
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: {
                      xs: 24,
                      sm: 28,
                    },
                    fontWeight: 800,
                    color: "text.primary",
                  }}
                >
                  Messages Management
                </Typography>

                <Typography
                  sx={{
                    mt: 0.5,
                    fontSize: 14,
                    color: "text.secondary",
                  }}
                >
                  Review, approve, reject, and manage user feedback.
                </Typography>
              </Box>

              <Chip
                icon={<MessageRoundedIcon />}
                label={`${messages.length} Messages`}
                color="primary"
                variant="outlined"
              />
            </Card>

            {/* Summary */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  lg: "repeat(4, 1fr)",
                },
                gap: 2,
                mb: 3,
              }}
            >
              {summaryCards.map((item) => (
                <Card
                  key={item.title}
                  sx={{
                    p: 2.5,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 2,
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: 13,
                        color: "text.secondary",
                        mb: 0.7,
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 28,
                        fontWeight: 800,
                        color: "text.primary",
                      }}
                    >
                      {item.value}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2,
                      bgcolor: item.background,
                      color: item.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </Box>
                </Card>
              ))}
            </Box>

            {/* Table / Empty State */}
            {messages.length === 0 ? (
              <Card
                sx={{
                  p: {
                    xs: 4,
                    sm: 5,
                  },
                  textAlign: "center",
                }}
              >
                <Box
                  sx={{
                    width: 68,
                    height: 68,
                    mx: "auto",
                    mb: 2,
                    borderRadius: "50%",
                    bgcolor: "primary.light",
                    color: "primary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <MessageRoundedIcon
                    sx={{
                      fontSize: 32,
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: "text.primary",
                  }}
                >
                  No messages yet
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    fontSize: 14,
                    color: "text.secondary",
                  }}
                >
                  User feedback and messages will appear here.
                </Typography>
              </Card>
            ) : (
              <MessageTable
                messages={messages}
                onApprove={handleApprove}
                onReject={handleReject}
                onDelete={handleDelete}
              />
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default MessagesManagement;