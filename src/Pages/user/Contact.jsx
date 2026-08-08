import { useState } from "react";

import {
  Box,
  Button,
  Card,
  Container,
  TextField,
  Typography,
  Snackbar,
  Alert,
  Stack,
} from "@mui/material";

import Sidebar from "../../Components/common/Sidebar";

import SendRoundedIcon from "@mui/icons-material/SendRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import MessageRoundedIcon from "@mui/icons-material/MessageRounded";
import FeedbackRoundedIcon from "@mui/icons-material/FeedbackRounded";

import { motion } from "framer-motion";
import { useUser } from "../../Context/UserContext";

function Contact() {
  const { currentUser } = useUser();

  const [message, setMessage] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    text: "",
    status: "Pending",
  });

  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleChange = (e) => {
    setMessage({
      ...message,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.name || !message.email || !message.text) {
      return;
    }

    const savedMessages =
      JSON.parse(localStorage.getItem("messages")) || [];

    const newMessage = {
      ...message,
      id: Date.now(),
      status: "Pending",
    };

    localStorage.setItem(
      "messages",
      JSON.stringify([...savedMessages, newMessage])
    );

    setMessage({
      name: currentUser?.name || "",
      email: currentUser?.email || "",
      text: "",
      status: "Pending",
    });

    setOpenSnackbar(true);
  };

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
              }}
            >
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
                Contact & Feedback
              </Typography>

              <Typography
                sx={{
                  mt: 0.5,
                  fontSize: 14,
                  color: "text.secondary",
                }}
              >
                Send your feedback or message to the admin team.
              </Typography>
            </Card>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  lg: "320px 1fr",
                },
                gap: 3,
                alignItems: "start",
              }}
            >
              {/* Left Info Card */}
              <Card
                sx={{
                  p: {
                    xs: 2.5,
                    sm: 3,
                  },
                }}
              >
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: 2,
                    bgcolor: "primary.light",
                    color: "primary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 2,
                  }}
                >
                  <FeedbackRoundedIcon />
                </Box>

                <Typography
                  sx={{
                    fontSize: 19,
                    fontWeight: 800,
                    color: "text.primary",
                  }}
                >
                  We value your feedback
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    fontSize: 13.5,
                    lineHeight: 1.7,
                    color: "text.secondary",
                  }}
                >
                  Share your questions, suggestions, or concerns. Your
                  message will be reviewed by the admin.
                </Typography>

                <Box
                  sx={{
                    mt: 3,
                    p: 2,
                    borderRadius: 2,
                    bgcolor: "#F7FBFF",
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "text.secondary",
                      mb: 0.5,
                    }}
                  >
                    Message status
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: "warning.main",
                    }}
                  >
                    Pending until reviewed
                  </Typography>
                </Box>
              </Card>

              {/* Form */}
              <Card
                component={motion.div}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                sx={{
                  p: {
                    xs: 2.5,
                    sm: 3,
                    md: 4,
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: 18,
                    fontWeight: 800,
                    mb: 0.5,
                  }}
                >
                  Send a Message
                </Typography>

                <Typography
                  sx={{
                    fontSize: 13,
                    color: "text.secondary",
                    mb: 3,
                  }}
                >
                  Fill in the form below and submit your message.
                </Typography>

                <Box
                  component="form"
                  onSubmit={handleSubmit}
                >
                  <Stack spacing={2.2}>
                    <TextField
                      label="Name"
                      name="name"
                      value={message.name}
                      onChange={handleChange}
                      fullWidth
                      required
                      InputProps={{
                        startAdornment: (
                          <PersonRoundedIcon
                            sx={{
                              mr: 1,
                              color: "text.secondary",
                            }}
                          />
                        ),
                      }}
                    />

                    <TextField
                      label="Email"
                      name="email"
                      type="email"
                      value={message.email}
                      onChange={handleChange}
                      fullWidth
                      required
                      InputProps={{
                        startAdornment: (
                          <EmailRoundedIcon
                            sx={{
                              mr: 1,
                              color: "text.secondary",
                            }}
                          />
                        ),
                      }}
                    />

                    <TextField
                      label="Message"
                      name="text"
                      value={message.text}
                      onChange={handleChange}
                      fullWidth
                      multiline
                      rows={6}
                      required
                      InputProps={{
                        startAdornment: (
                          <MessageRoundedIcon
                            sx={{
                              mr: 1,
                              mt: 1,
                              alignSelf: "flex-start",
                              color: "text.secondary",
                            }}
                          />
                        ),
                      }}
                    />

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        pt: 1,
                      }}
                    >
                      <Button
                        type="submit"
                        variant="contained"
                        color="secondary"
                        startIcon={<SendRoundedIcon />}
                        sx={{
                          width: {
                            xs: "100%",
                            sm: "auto",
                          },
                          px: 3,
                          py: 1.2,
                        }}
                      >
                        Send Message
                      </Button>
                    </Box>
                  </Stack>
                </Box>
              </Card>
            </Box>
          </Box>
        </Box>
      </Container>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          Your message has been sent to admin.
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Contact;

//done