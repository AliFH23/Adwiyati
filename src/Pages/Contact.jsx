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
} from "@mui/material";
import Sidebar from "../Components/Sidebar";
import { motion } from "framer-motion";
import { useUser } from "../Context/UserContext";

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
    setMessage({ ...message, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.name || !message.email || !message.text) {
      return;
    }

    const savedMessages = JSON.parse(localStorage.getItem("messages")) || [];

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
    <Box sx={{ minHeight: "100vh", background: "#f4fbff", p: 2 }}>
      <Container maxWidth="xl">
        <Box sx={{ display: "flex", gap: 3 }}>
          <Sidebar />

          <Box sx={{ flex: 1 }}>
            <Card
              component={motion.div}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              sx={{
                maxWidth: 760,
                mx: "auto",
                mt: 5,
                p: { xs: 3, md: 5 },
                borderRadius: 6,
                boxShadow: "0 18px 35px rgba(26, 79, 122, 0.12)",
              }}
            >
              <Typography
                variant="h4"
                fontWeight="900"
                color="#145DA0"
                mb={3}
              >
                Contact / Feedback
              </Typography>

              <Typography color="text.secondary" mb={3}>
                Send your feedback to the admin. Your message will be reviewed.
              </Typography>

              <Box component="form" onSubmit={handleSubmit}>
                <TextField
                  label="Name"
                  name="name"
                  value={message.name}
                  onChange={handleChange}
                  fullWidth
                  margin="normal"
                  required
                />

                <TextField
                  label="Email"
                  name="email"
                  value={message.email}
                  onChange={handleChange}
                  fullWidth
                  margin="normal"
                  required
                />

                <TextField
                  label="Message"
                  name="text"
                  value={message.text}
                  onChange={handleChange}
                  fullWidth
                  margin="normal"
                  multiline
                  rows={5}
                  required
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  color="secondary"
                  sx={{
                    py: 1.4,
                    mt: 2,
                    borderRadius: 3,
                    textTransform: "none",
                    fontWeight: 900,
                    fontSize: 16,
                  }}
                >
                  Send Message
                </Button>
              </Box>
            </Card>
          </Box>
        </Box>

        <Snackbar
          open={openSnackbar}
          autoHideDuration={3000}
          onClose={() => setOpenSnackbar(false)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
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
      </Container>
    </Box>
  );
}

export default Contact;