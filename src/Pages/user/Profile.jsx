import { useState } from "react";

import {
  Avatar,
  Box,
  Button,
  Card,
  Container,
  TextField,
  Typography,
  Snackbar,
  Alert,
  Stack,
  Divider,
  Chip,
} from "@mui/material";

import Sidebar from "../../Components/common/Sidebar";

import PhotoCameraRoundedIcon from "@mui/icons-material/PhotoCameraRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";

import { useUser } from "../../Context/UserContext";

function Profile() {
  const { currentUser, login } = useUser();

  const [user, setUser] = useState({
    id: currentUser?.id || Date.now(),
    name: currentUser?.name || "User Name",
    email: currentUser?.email || "user@email.com",
    password: currentUser?.password || "",
    role: currentUser?.role || "user",
    image: currentUser?.image || "",
  });

  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setUser((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!user.name || !user.email || !user.password) {
      alert("Please fill all fields");
      return;
    }

    const updatedUser = {
      ...user,
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(updatedUser)
    );

    if (updatedUser.role === "user") {
      const users =
        JSON.parse(localStorage.getItem("users")) || [];

      const updatedUsers = users.map((item) =>
        String(item.id) === String(updatedUser.id)
          ? updatedUser
          : item
      );

      localStorage.setItem(
        "users",
        JSON.stringify(updatedUsers)
      );
    }

    if (updatedUser.role === "admin") {
      localStorage.setItem(
        "adminAccount",
        JSON.stringify(updatedUser)
      );
    }

    login(updatedUser);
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
                My Profile
              </Typography>

              <Typography
                sx={{
                  mt: 0.5,
                  fontSize: 14,
                  color: "text.secondary",
                }}
              >
                Manage your personal information and account settings.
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
              {/* Profile Summary */}
              <Card
                sx={{
                  p: {
                    xs: 2.5,
                    sm: 3,
                  },
                  textAlign: "center",
                }}
              >
                <Avatar
                  src={user.image}
                  sx={{
                    width: 110,
                    height: 110,
                    mx: "auto",
                    mb: 2,
                    bgcolor: "primary.main",
                    fontSize: 42,
                    fontWeight: 800,
                  }}
                >
                  {!user.image &&
                    user.name?.charAt(0)?.toUpperCase()}
                </Avatar>

                <Typography
                  sx={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: "text.primary",
                  }}
                >
                  {user.name}
                </Typography>

                <Typography
                  sx={{
                    mt: 0.5,
                    fontSize: 13,
                    color: "text.secondary",
                    wordBreak: "break-word",
                  }}
                >
                  {user.email}
                </Typography>

                <Chip
                  label={
                    user.role === "admin"
                      ? "Administrator"
                      : "User"
                  }
                  color={
                    user.role === "admin"
                      ? "primary"
                      : "secondary"
                  }
                  size="small"
                  sx={{ mt: 2 }}
                />

                <Divider sx={{ my: 2.5 }} />

                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<PhotoCameraRoundedIcon />}
                  fullWidth
                >
                  Change Photo

                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </Button>
              </Card>

              {/* Form */}
              <Card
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
                  Account Information
                </Typography>

                <Typography
                  sx={{
                    fontSize: 13,
                    color: "text.secondary",
                    mb: 3,
                  }}
                >
                  Update your personal information below.
                </Typography>

                <Stack spacing={2.2}>
                  <TextField
                    label="Full Name"
                    name="name"
                    value={user.name}
                    onChange={handleChange}
                    fullWidth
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
                    value={user.email}
                    onChange={handleChange}
                    fullWidth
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
                    label="Password"
                    name="password"
                    type="password"
                    value={user.password}
                    onChange={handleChange}
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <LockRoundedIcon
                          sx={{
                            mr: 1,
                            color: "text.secondary",
                          }}
                        />
                      ),
                    }}
                  />

                  <TextField
                    label="Role"
                    name="role"
                    value={user.role}
                    fullWidth
                    disabled
                    InputProps={{
                      startAdornment: (
                        <ShieldRoundedIcon
                          sx={{
                            mr: 1,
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
                      onClick={handleSave}
                      variant="contained"
                      color="secondary"
                      startIcon={<SaveRoundedIcon />}
                      sx={{
                        width: {
                          xs: "100%",
                          sm: "auto",
                        },
                        px: 3,
                        py: 1.2,
                      }}
                    >
                      Save Changes
                    </Button>
                  </Box>
                </Stack>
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
          sx={{
            width: "100%",
          }}
        >
          Profile updated successfully
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Profile;

//done