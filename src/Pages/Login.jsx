import { useState } from "react";
import {
  Box,
  Button,
  Card,
  Container,
  TextField,
  Typography,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { motion } from "framer-motion";
import { useUser } from "../Context/UserContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useUser();

  const [role, setRole] = useState("user");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const savedAdmin = JSON.parse(localStorage.getItem("adminAccount"));

  const adminAccount = savedAdmin || {
    id: 1,
    name: "Admin",
    email: "admin@midtime.com",
    password: "admin123",
    role: "admin",
    image: "",
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (formData.email === "" || formData.password === "") {
      alert("Please fill all fields");
      return;
    }

    if (role === "admin") {
      if (
        formData.email === adminAccount.email &&
        formData.password === adminAccount.password
      ) {
        login(adminAccount);
        navigate("/admin-dashboard");
      } else {
        alert("Invalid admin email or password");
      }

      return;
    }

    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = savedUsers.find(
      (user) =>
        user.email === formData.email &&
        user.password === formData.password &&
        user.role === "user"
    );

    if (!foundUser) {
      alert("Invalid email or password");
      return;
    }

    login(foundUser);
    navigate("/dashboard");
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
              MidTime
            </Typography>
            <Typography color="text.secondary">
              Login to your account
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleLogin}>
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

            <Typography fontWeight="800" mt={2} mb={1}>
              Role
            </Typography>

            <ToggleButtonGroup
              fullWidth
              value={role}
              exclusive
              onChange={(e, newRole) => newRole && setRole(newRole)}
              sx={{ mb: 3 }}
            >
              <ToggleButton value="admin">Admin</ToggleButton>
              <ToggleButton value="user">User</ToggleButton>
            </ToggleButtonGroup>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="secondary"
              sx={{ py: 1.2, textTransform: "none", fontWeight: 900 }}
            >
              Login
            </Button>

            <Typography textAlign="center" mt={2}>
              Don't have an account?{" "}
              <Link
                to="/register"
                style={{ color: "#145DA0", fontWeight: 800 }}
              >
                Register
              </Link>
            </Typography>
          </Box>
        </Card>
      </Container>
    </Box>
  );
}

export default Login;