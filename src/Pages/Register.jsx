import { useState } from "react";
import {
  Box,
  Button,
  Card,
  Container,
  TextField,
  Typography,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { motion } from "framer-motion";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (
      formData.name === "" ||
      formData.email === "" ||
      formData.password === "" ||
      formData.confirmPassword === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = savedUsers.find(
      (user) => user.email === formData.email
    );

    if (userExists) {
      alert("This email is already registered");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: "user",
      image: "",
    };

    localStorage.setItem("users", JSON.stringify([...savedUsers, newUser]));

    alert("Account created successfully");
    navigate("/login");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#f4fbff",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="sm">
        <Card
          component={motion.div}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          sx={{
            borderRadius: 5,
            p: 5,
            boxShadow: "0 18px 35px rgba(26, 79, 122, 0.12)",
          }}
        >
          <Button
            component={Link}
            to="/"
            startIcon={<ArrowBackIcon />}
            sx={{
              mb: 2,
              textTransform: "none",
              fontWeight: 800,
              color: "#145DA0",
            }}
          >
            Back to Home
          </Button>

          <Box sx={{ textAlign: "center", mb: 3 }}>
            <AccessTimeIcon sx={{ fontSize: 50, color: "#10A37F" }} />

            <Typography variant="h4" fontWeight="900" color="#145DA0">
              Create Account
            </Typography>

            <Typography color="text.secondary">Join MidTime now</Typography>
          </Box>

          <Box component="form" onSubmit={handleRegister}>
            <TextField
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />

            <TextField
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />

            <TextField
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />

            <TextField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="secondary"
              sx={{
                py: 1.2,
                mt: 2,
                textTransform: "none",
                fontWeight: 900,
              }}
            >
              Register
            </Button>

            <Typography textAlign="center" mt={2}>
              Already have an account?{" "}
              <Link to="/login" style={{ color: "#145DA0", fontWeight: 800 }}>
                Login
              </Link>
            </Typography>
          </Box>
        </Card>
      </Container>
    </Box>
  );
}

export default Register;