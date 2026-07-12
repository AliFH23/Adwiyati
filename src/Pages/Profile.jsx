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
} from "@mui/material";
import Sidebar from "../Components/Sidebar";
import { useUser } from "../Context/UserContext";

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
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setUser({
        ...user,
        image: reader.result,
      });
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
      name: user.name,
      email: user.email,
      password: user.password,
      image: user.image,
    };

    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    if (updatedUser.role === "user") {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const updatedUsers = users.map((item) =>
        item.id === updatedUser.id ? updatedUser : item
      );

      localStorage.setItem("users", JSON.stringify(updatedUsers));
    }

    if (updatedUser.role === "admin") {
      localStorage.setItem("adminAccount", JSON.stringify(updatedUser));
    }

    login(updatedUser);
    setOpenSnackbar(true);
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "#f4fbff", p: 2 }}>
      <Container maxWidth="xl">
        <Box sx={{ display: "flex", gap: 3 }}>
          <Sidebar />

          <Box sx={{ flex: 1 }}>
            <Card
              sx={{
                maxWidth: 700,
                mx: "auto",
                mt: 5,
                p: { xs: 3, md: 5 },
                borderRadius: 6,
                boxShadow: "0 18px 35px rgba(26, 79, 122, 0.12)",
                textAlign: "center",
              }}
            >
              <Avatar
                src={user.image}
                sx={{
                  width: 120,
                  height: 120,
                  mx: "auto",
                  mb: 2,
                  background: "#145DA0",
                  fontSize: 48,
                }}
              >
                {!user.image && user.name.charAt(0).toUpperCase()}
              </Avatar>

              <Button
                variant="outlined"
                component="label"
                sx={{
                  mb: 3,
                  textTransform: "none",
                  fontWeight: 800,
                  borderRadius: 3,
                }}
              >
                Upload Image
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </Button>

              <Typography variant="h4" fontWeight="900" color="#145DA0" mb={3}>
                Profile
              </Typography>

              <TextField
                label="Full Name"
                name="name"
                value={user.name}
                onChange={handleChange}
                fullWidth
                margin="normal"
              />

              <TextField
                label="Email"
                name="email"
                value={user.email}
                onChange={handleChange}
                fullWidth
                margin="normal"
              />

              <TextField
                label="Password"
                name="password"
                type="password"
                value={user.password}
                onChange={handleChange}
                fullWidth
                margin="normal"
              />

              <TextField
                label="Role"
                name="role"
                value={user.role}
                fullWidth
                margin="normal"
                disabled
              />

              <Button
                onClick={handleSave}
                fullWidth
                variant="contained"
                color="secondary"
                sx={{
                  mt: 2,
                  py: 1.4,
                  textTransform: "none",
                  fontWeight: 900,
                  borderRadius: 3,
                  fontSize: 16,
                }}
              >
                Save Changes
              </Button>
            </Card>
          </Box>
        </Box>
      </Container>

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
          Profile updated successfully
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Profile;