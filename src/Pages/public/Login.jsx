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
  Stack,
  InputAdornment,
} from "@mui/material";

import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";

import { useUser } from "../../Context/UserContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useUser();

  const [role, setRole] = useState("user");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const savedAdmin = JSON.parse(
    localStorage.getItem("adminAccount")
  );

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

    if (!formData.email || !formData.password) {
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

    const savedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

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
                  color: "#fff",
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
              Stay organized with your medicine schedule.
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
              Login to manage medicines, track doses,
              review schedules, and stay on time with your
              daily treatment.
            </Typography>
          </Box>

          {/* Login Card */}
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
              maxWidth: 520,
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
                  borderRadius: 2.5,
                  bgcolor: "primary.light",
                  color: "primary.main",
                  mx: "auto",
                  mb: 1.5,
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
                Welcome Back
              </Typography>

              <Typography
                sx={{
                  mt: 0.5,
                  fontSize: 14,
                  color: "text.secondary",
                }}
              >
                Login to your MidTime account.
              </Typography>
            </Box>

            <Box
              component="form"
              onSubmit={handleLogin}
            >
              <Stack spacing={2.2}>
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

                <Box>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "text.primary",
                      mb: 1,
                    }}
                  >
                    Login as
                  </Typography>

                  <ToggleButtonGroup
                    fullWidth
                    value={role}
                    exclusive
                    onChange={(e, newRole) => {
                      if (newRole) {
                        setRole(newRole);
                      }
                    }}
                    sx={{
                      "& .MuiToggleButton-root": {
                        py: 1.2,
                        borderColor: "divider",
                        textTransform: "none",
                        fontWeight: 700,

                        "&.Mui-selected": {
                          bgcolor: "primary.light",
                          color: "primary.main",

                          "&:hover": {
                            bgcolor: "primary.light",
                          },
                        },
                      },
                    }}
                  >
                    <ToggleButton value="user">
                      <PersonRoundedIcon
                        sx={{
                          mr: 1,
                          fontSize: 20,
                        }}
                      />
                      User
                    </ToggleButton>

                    <ToggleButton value="admin">
                      <AdminPanelSettingsRoundedIcon
                        sx={{
                          mr: 1,
                          fontSize: 20,
                        }}
                      />
                      Admin
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Box>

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
                  Login
                </Button>

                <Typography
                  sx={{
                    textAlign: "center",
                    fontSize: 14,
                    color: "text.secondary",
                  }}
                >
                  Don't have an account?{" "}
                  <Box
                    component={Link}
                    to="/register"
                    sx={{
                      color: "primary.main",
                      fontWeight: 700,
                      textDecoration: "none",

                      "&:hover": {
                        textDecoration: "underline",
                      },
                    }}
                  >
                    Register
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

export default Login;

// done 