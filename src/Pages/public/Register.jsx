import { useState } from "react";

import {
  Box,
  Button,
  Card,
  Container,
  TextField,
  Typography,
  Stack,
  InputAdornment,
} from "@mui/material";

import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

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
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      alert("Please fill all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const savedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const userExists = savedUsers.find(
      (user) =>
        user.email.toLowerCase() ===
        formData.email.toLowerCase()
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

    localStorage.setItem(
      "users",
      JSON.stringify([...savedUsers, newUser])
    );

    alert("Account created successfully");
    navigate("/login");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        display: "flex",
        alignItems: "center",
        py: {
          xs: 3,
          sm: 5,
        },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: {
              xs: 3,
              md: 5,
            },
            alignItems: "center",
          }}
        >
          {/* Left Side */}
          <Box
            sx={{
              display: {
                xs: "none",
                md: "block",
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.2,
                mb: 3,
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: "primary.main",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AccessTimeRoundedIcon />
              </Box>

              <Typography
                sx={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: "primary.main",
                }}
              >
                MidTime
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: 42,
                fontWeight: 900,
                lineHeight: 1.15,
                color: "text.primary",
                maxWidth: 520,
              }}
            >
              Start organizing your medicine routine today.
            </Typography>

            <Typography
              sx={{
                mt: 2,
                maxWidth: 500,
                fontSize: 16,
                lineHeight: 1.8,
                color: "text.secondary",
              }}
            >
              Create your MidTime account to manage medicine
              schedules, track doses, and view your daily treatment
              progress.
            </Typography>

            <Stack spacing={2} sx={{ mt: 4 }}>
              {[
                "Organize medicine schedules",
                "Track taken and remaining doses",
                "View your daily progress",
              ].map((item) => (
                <Box
                  key={item}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.2,
                  }}
                >
                  <CheckCircleRoundedIcon
                    sx={{
                      color: "secondary.main",
                      fontSize: 21,
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize: 14,
                      color: "text.secondary",
                    }}
                  >
                    {item}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          {/* Register Card */}
          <Card
            component={motion.div}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.4,
            }}
            sx={{
              width: "100%",
              maxWidth: 540,
              mx: "auto",

              p: {
                xs: 2.5,
                sm: 4,
              },
            }}
          >
            <Button
              component={Link}
              to="/"
              startIcon={<ArrowBackRoundedIcon />}
              sx={{
                mb: 3,
                px: 0,
                color: "text.secondary",

                "&:hover": {
                  bgcolor: "transparent",
                  color: "primary.main",
                },
              }}
            >
              Back to Home
            </Button>

            <Box
              sx={{
                textAlign: "center",
                mb: 3.5,
              }}
            >
              <Box
                sx={{
                  width: 58,
                  height: 58,

                  mx: "auto",
                  mb: 1.5,

                  borderRadius: 2.5,

                  bgcolor: "primary.light",
                  color: "primary.main",

                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AccessTimeRoundedIcon
                  sx={{
                    fontSize: 30,
                  }}
                />
              </Box>

              <Typography
                sx={{
                  fontSize: 27,
                  fontWeight: 800,
                  color: "text.primary",
                }}
              >
                Create Account
              </Typography>

              <Typography
                sx={{
                  mt: 0.5,
                  fontSize: 14,
                  color: "text.secondary",
                }}
              >
                Join MidTime and start managing your schedule.
              </Typography>
            </Box>

            <Box
              component="form"
              onSubmit={handleRegister}
            >
              <Stack spacing={2.2}>
                <TextField
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  fullWidth
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonRoundedIcon
                          sx={{
                            color: "text.secondary",
                          }}
                        />
                      </InputAdornment>
                    ),
                  }}
                />

                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  fullWidth
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailRoundedIcon
                          sx={{
                            color: "text.secondary",
                          }}
                        />
                      </InputAdornment>
                    ),
                  }}
                />

                <TextField
                  label="Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  fullWidth
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockRoundedIcon
                          sx={{
                            color: "text.secondary",
                          }}
                        />
                      </InputAdornment>
                    ),
                  }}
                />

                <TextField
                  label="Confirm Password"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  fullWidth
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockRoundedIcon
                          sx={{
                            color: "text.secondary",
                          }}
                        />
                      </InputAdornment>
                    ),
                  }}
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  color="secondary"
                  sx={{
                    py: 1.3,
                    mt: 0.5,
                  }}
                >
                  Create Account
                </Button>

                <Typography
                  sx={{
                    textAlign: "center",
                    fontSize: 14,
                    color: "text.secondary",
                  }}
                >
                  Already have an account?{" "}
                  <Box
                    component={Link}
                    to="/login"
                    sx={{
                      color: "primary.main",
                      fontWeight: 700,
                      textDecoration: "none",

                      "&:hover": {
                        textDecoration: "underline",
                      },
                    }}
                  >
                    Login
                  </Box>
                </Typography>
              </Stack>
            </Box>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}

export default Register;