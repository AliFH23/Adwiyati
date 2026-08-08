import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Typography,
  IconButton,
  Drawer,
  Stack,
} from "@mui/material";

import { useState } from "react";

import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

import { useUser } from "../../Context/UserContext";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const { currentUser, logout } = useUser();

  const homePath = currentUser
    ? currentUser.role === "admin"
      ? "/admin-dashboard"
      : "/dashboard"
    : "/";

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate("/");
  };

  const publicLinks = [
    {
      title: "Home",
      path: "/",
    },
    {
      title: "About",
      path: "/#about",
    },
    {
      title: "Features",
      path: "/#features",
    },
    {
      title: "Reviews",
      path: "/#reviews",
    },
  ];

  const userLinks = [
    {
      title: "Home",
      path: homePath,
    },
    ...(currentUser?.role === "user"
      ? [
          {
            title: "Add Medicine",
            path: "/add-medicine",
          },
        ]
      : []),
    {
      title: "Profile",
      path: "/profile",
    },
  ];

  const links = currentUser ? userLinks : publicLinks;

  const isActive = (path) => {
    if (path.includes("#")) return false;

    return location.pathname === path;
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          top: 0,
          bgcolor: "rgba(255, 255, 255, 0.96)",
          color: "text.primary",
          borderBottom: "1px solid",
          borderColor: "divider",
          backdropFilter: "blur(12px)",
          zIndex: 1100,
        }}
      >
        <Toolbar
          sx={{
            minHeight: {
              xs: 64,
              md: 72,
            },

            px: {
              xs: 2,
              sm: 3,
              md: 5,
            },

            display: "flex",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          {/* Logo */}
          <Box
            component={Link}
            to={homePath}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.2,
              textDecoration: "none",
              color: "inherit",
              flexShrink: 0,
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2,
                bgcolor: "primary.main",
                color: "#FFFFFF",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <AccessTimeRoundedIcon />
            </Box>

            <Typography
              sx={{
                fontSize: {
                  xs: 20,
                  md: 23,
                },
                fontWeight: 800,
                color: "primary.main",
              }}
            >
              MidTime
            </Typography>
          </Box>

          {/* Desktop Navigation */}
          <Stack
            direction="row"
            spacing={0.5}
            sx={{
              display: {
                xs: "none",
                md: "flex",
              },
              alignItems: "center",
            }}
          >
            {links.map((link) => {
              const active = isActive(link.path);

              return (
                <Button
                  key={link.title}
                  component={Link}
                  to={link.path}
                  sx={{
                    px: 1.6,
                    color: active ? "primary.main" : "text.secondary",
                    bgcolor: active ? "primary.light" : "transparent",
                    fontWeight: active ? 700 : 600,

                    "&:hover": {
                      bgcolor: "primary.light",
                      color: "primary.main",
                    },
                  }}
                >
                  {link.title}
                </Button>
              );
            })}
          </Stack>

          {/* Desktop Actions */}
          <Box
            sx={{
              display: {
                xs: "none",
                md: "flex",
              },
              alignItems: "center",
              gap: 1,
            }}
          >
            {!currentUser ? (
              <>
                <Button
                  component={Link}
                  to="/login"
                  variant="outlined"
                  color="primary"
                >
                  Login
                </Button>

                <Button
                  component={Link}
                  to="/register"
                  variant="contained"
                  color="secondary"
                >
                  Register
                </Button>
              </>
            ) : (
              <Button
                onClick={handleLogout}
                variant="outlined"
                color="error"
              >
                Logout
              </Button>
            )}
          </Box>

          {/* Mobile Menu */}
          <IconButton
            onClick={() => setMobileOpen(true)}
            sx={{
              display: {
                xs: "flex",
                md: "none",
              },

              border: "1px solid",
              borderColor: "divider",
              bgcolor: "#FFFFFF",

              "&:hover": {
                bgcolor: "primary.light",
              },
            }}
          >
            <MenuRoundedIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: {
            width: {
              xs: "82%",
              sm: 340,
            },

            maxWidth: 360,

            p: 2.5,
            bgcolor: "#FFFFFF",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Box
            component={Link}
            to={homePath}
            onClick={closeMobileMenu}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              textDecoration: "none",
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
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
                fontSize: 21,
                fontWeight: 800,
                color: "primary.main",
              }}
            >
              MidTime
            </Typography>
          </Box>

          <IconButton onClick={closeMobileMenu}>
            <CloseRoundedIcon />
          </IconButton>
        </Box>

        <Stack spacing={1}>
          {links.map((link) => {
            const active = isActive(link.path);

            return (
              <Button
                key={link.title}
                component={Link}
                to={link.path}
                onClick={closeMobileMenu}
                fullWidth
                sx={{
                  justifyContent: "flex-start",
                  px: 2,
                  py: 1.3,

                  color: active
                    ? "primary.main"
                    : "text.primary",

                  bgcolor: active
                    ? "primary.light"
                    : "transparent",

                  fontWeight: active ? 700 : 600,

                  "&:hover": {
                    bgcolor: "primary.light",
                  },
                }}
              >
                {link.title}
              </Button>
            );
          })}
        </Stack>

        <Box sx={{ mt: 3 }}>
          {!currentUser ? (
            <Stack spacing={1.5}>
              <Button
                component={Link}
                to="/login"
                onClick={closeMobileMenu}
                fullWidth
                variant="outlined"
              >
                Login
              </Button>

              <Button
                component={Link}
                to="/register"
                onClick={closeMobileMenu}
                fullWidth
                variant="contained"
                color="secondary"
              >
                Register
              </Button>
            </Stack>
          ) : (
            <Button
              onClick={handleLogout}
              fullWidth
              variant="outlined"
              color="error"
            >
              Logout
            </Button>
          )}
        </Box>
      </Drawer>
    </>
  );
}

export default Navbar;