import { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Tooltip,
  Drawer,
  Divider,
} from "@mui/material";

import { Link, useLocation, useNavigate } from "react-router-dom";

import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import MedicationRoundedIcon from "@mui/icons-material/MedicationRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import MessageRoundedIcon from "@mui/icons-material/MessageRounded";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";

import { useUser } from "../../Context/UserContext";

function Sidebar() {
  const [open, setOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const { currentUser, logout } = useUser();

  const role = currentUser?.role;

  const userLinks = [
    {
      title: "Dashboard",
      icon: <DashboardRoundedIcon />,
      path: "/dashboard",
    },
    {
      title: "Add Medicine",
      icon: <AddRoundedIcon />,
      path: "/add-medicine",
    },
    {
      title: "Messages",
      icon: <MessageRoundedIcon />,
      path: "/contact",
    },
    {
      title: "Profile",
      icon: <PersonRoundedIcon />,
      path: "/profile",
    },
  ];

  const adminLinks = [
    {
      title: "Dashboard",
      icon: <DashboardRoundedIcon />,
      path: "/admin-dashboard",
    },
    {
      title: "Users",
      icon: <PeopleRoundedIcon />,
      path: "/users-management",
    },
    {
      title: "Medicines",
      icon: <MedicationRoundedIcon />,
      path: "/medicines-management",
    },
    {
      title: "Messages",
      icon: <MessageRoundedIcon />,
      path: "/messages-management",
    },
    {
      title: "Reports",
      icon: <BarChartRoundedIcon />,
      path: "/reports",
    },
    {
      title: "Profile",
      icon: <PersonRoundedIcon />,
      path: "/profile",
    },
  ];

  const links = role === "admin" ? adminLinks : userLinks;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  const sidebarContent = (isMobile = false) => {
    const expanded = isMobile || open;

    return (
      <Box
        sx={{
          width: isMobile ? 270 : open ? 255 : 88,
          minHeight: isMobile ? "100vh" : "calc(100vh - 32px)",

          bgcolor: "background.paper",

          border: isMobile ? "none" : "1px solid",
          borderColor: "divider",

          borderRadius: isMobile ? 0 : 3,

          p: expanded ? 2.2 : 1.5,

          display: "flex",
          flexDirection: "column",

          boxShadow: isMobile
            ? "none"
            : "0 8px 30px rgba(20, 93, 160, 0.06)",

          transition: "width 0.25s ease, padding 0.25s ease",

          overflow: "hidden",
        }}
      >
        {/* Logo */}
        <Box
          sx={{
            minHeight: 58,

            display: "flex",
            alignItems: "center",

            justifyContent: expanded
              ? "space-between"
              : "center",

            mb: 2,
          }}
        >
          {expanded && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.2,
              }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,

                  borderRadius: 2.5,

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
                  fontSize: 24,
                  fontWeight: 800,
                  color: "primary.main",
                  whiteSpace: "nowrap",
                }}
              >
                MidTime
              </Typography>
            </Box>
          )}

          {!isMobile && (
            <IconButton
              onClick={() => setOpen((prev) => !prev)}
              size="small"
              sx={{
                color: "text.secondary",

                "&:hover": {
                  bgcolor: "primary.light",
                  color: "primary.main",
                },
              }}
            >
              {open ? (
                <ChevronLeftRoundedIcon />
              ) : (
                <MenuRoundedIcon />
              )}
            </IconButton>
          )}

          {isMobile && (
            <IconButton
              onClick={() => setMobileOpen(false)}
              size="small"
              sx={{
                color: "text.secondary",
              }}
            >
              <ChevronLeftRoundedIcon />
            </IconButton>
          )}
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* Navigation */}
        <Box
          component="nav"
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 0.7,
          }}
        >
          {links.map((link) => {
            const active = isActive(link.path);

            return (
              <Tooltip
                key={link.path}
                title={!expanded ? link.title : ""}
                placement="right"
                arrow
              >
                <Box
                  component={Link}
                  to={link.path}
                  onClick={() => {
                    if (isMobile) {
                      setMobileOpen(false);
                    }
                  }}
                  sx={{
                    minHeight: 48,

                    px: expanded ? 1.5 : 0,
                    py: 1.2,

                    display: "flex",
                    alignItems: "center",

                    justifyContent: expanded
                      ? "flex-start"
                      : "center",

                    gap: expanded ? 1.5 : 0,

                    borderRadius: 2,

                    textDecoration: "none",

                    color: active
                      ? "primary.main"
                      : "text.primary",

                    bgcolor: active
                      ? "primary.light"
                      : "transparent",

                    transition:
                      "background-color 0.2s ease, color 0.2s ease",

                    "& svg": {
                      fontSize: 23,
                    },

                    "&:hover": {
                      bgcolor: active
                        ? "primary.light"
                        : "#F4F8FC",

                      color: "primary.main",
                    },
                  }}
                >
                  {link.icon}

                  {expanded && (
                    <Typography
                      sx={{
                        fontSize: 15,
                        fontWeight: active ? 700 : 600,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {link.title}
                    </Typography>
                  )}
                </Box>
              </Tooltip>
            );
          })}
        </Box>

        {/* Push logout to bottom */}
        <Box sx={{ flex: 1 }} />

        <Divider sx={{ my: 2 }} />

        {/* Small medical reminder */}
        {expanded && (
          <Box
            sx={{
              p: 2,

              bgcolor: "#F7FBFF",

              border: "1px solid",
              borderColor: "divider",

              borderRadius: 2,

              mb: 1.5,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 0.7,
              }}
            >
              <MedicationRoundedIcon
                sx={{
                  color: "secondary.main",
                  fontSize: 21,
                }}
              />

              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                Stay on track
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: 12.5,
                color: "text.secondary",
                lineHeight: 1.6,
              }}
            >
              Take your medicines on time and stay healthy.
            </Typography>
          </Box>
        )}

        {/* Logout */}
        <Tooltip
          title={!expanded ? "Logout" : ""}
          placement="right"
          arrow
        >
          <Box
            onClick={handleLogout}
            sx={{
              minHeight: 48,

              px: expanded ? 1.5 : 0,
              py: 1.2,

              display: "flex",
              alignItems: "center",

              justifyContent: expanded
                ? "flex-start"
                : "center",

              gap: expanded ? 1.5 : 0,

              borderRadius: 2,

              color: "error.main",

              cursor: "pointer",

              transition: "0.2s",

              "&:hover": {
                bgcolor: "error.light",
              },
            }}
          >
            <LogoutRoundedIcon />

            {expanded && (
              <Typography
                sx={{
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                Logout
              </Typography>
            )}
          </Box>
        </Tooltip>
      </Box>
    );
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <IconButton
        onClick={() => setMobileOpen(true)}
        sx={{
          display: {
            xs: "flex",
            md: "none",
          },

          position: "fixed",
          top: 16,
          left: 16,

          zIndex: 1200,

          width: 44,
          height: 44,

          bgcolor: "#FFFFFF",

          border: "1px solid",
          borderColor: "divider",

          boxShadow:
            "0 6px 20px rgba(20, 93, 160, 0.10)",

          "&:hover": {
            bgcolor: "primary.light",
          },
        }}
      >
        <MenuRoundedIcon color="primary" />
      </IconButton>

      {/* Desktop Sidebar */}
      <Box
        sx={{
          display: {
            xs: "none",
            md: "block",
          },

          flexShrink: 0,
        }}
      >
        {sidebarContent(false)}
      </Box>

      {/* Mobile Sidebar */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{
          display: {
            xs: "block",
            md: "none",
          },

          "& .MuiDrawer-paper": {
            border: "none",
          },
        }}
      >
        {sidebarContent(true)}
      </Drawer>
    </>
  );
}

export default Sidebar;