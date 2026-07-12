import { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Tooltip,
  Drawer,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import DashboardIcon from "@mui/icons-material/Dashboard";
import MedicationIcon from "@mui/icons-material/Medication";
import AddIcon from "@mui/icons-material/Add";
import PersonIcon from "@mui/icons-material/Person";
import PeopleIcon from "@mui/icons-material/People";
import MessageIcon from "@mui/icons-material/Message";
import BarChartIcon from "@mui/icons-material/BarChart";
import LogoutIcon from "@mui/icons-material/Logout";
import ContactMailIcon from "@mui/icons-material/ContactMail";

import { useUser } from "../Context/UserContext";

function Sidebar() {
  const [open, setOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const { currentUser, logout } = useUser();
  const role = currentUser?.role;

  const userLinks = [
    { title: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { title: "Add Medicine", icon: <AddIcon />, path: "/add-medicine" },
    { title: "Messages", icon: <ContactMailIcon />, path: "/contact" },
    { title: "Profile", icon: <PersonIcon />, path: "/profile" },
  ];

  const adminLinks = [
    { title: "Dashboard", icon: <DashboardIcon />, path: "/admin-dashboard" },
    { title: "Users", icon: <PeopleIcon />, path: "/users-management" },
    { title: "Medicines", icon: <MedicationIcon />, path: "/medicines-management" },
    { title: "Messages", icon: <MessageIcon />, path: "/messages-management" },
    { title: "Reports", icon: <BarChartIcon />, path: "/reports" },
    { title: "Profile", icon: <PersonIcon />, path: "/profile" },
  ];

  const links = role === "admin" ? adminLinks : userLinks;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const sidebarContent = (isMobile = false) => (
    <Box
      sx={{
        width: isMobile ? 240 : open ? 240 : 75,
        background: "white",
        minHeight: isMobile ? "100vh" : "calc(100vh - 40px)",
        borderRadius: isMobile ? 0 : 5,
        p: 2,
        boxShadow: isMobile
          ? "none"
          : "0 12px 25px rgba(26, 79, 122, 0.08)",
        transition: "0.3s",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: open || isMobile ? "space-between" : "center",
          mb: 3,
        }}
      >
        {(open || isMobile) && (
          <Typography fontWeight="900" color="#145DA0">
            MidTime
          </Typography>
        )}

        {!isMobile && (
          <IconButton onClick={() => setOpen(!open)}>
            {open ? <ChevronLeftIcon /> : <MenuIcon />}
          </IconButton>
        )}

        {isMobile && (
          <IconButton onClick={() => setMobileOpen(false)}>
            <ChevronLeftIcon />
          </IconButton>
        )}
      </Box>

      {links.map((link) => (
        <Tooltip
          title={!open && !isMobile ? link.title : ""}
          placement="right"
          key={link.title}
        >
          <Box
            component={Link}
            to={link.path}
            onClick={() => isMobile && setMobileOpen(false)}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: open || isMobile ? "flex-start" : "center",
              gap: open || isMobile ? 1.5 : 0,
              p: 1.4,
              borderRadius: 3,
              mb: 1,
              color: "#173b61",
              fontWeight: 700,
              transition: "0.2s",
              "&:hover": {
                background: "#eef7ff",
              },
            }}
          >
            {link.icon}

            {(open || isMobile) && (
              <Typography fontSize={15} fontWeight="700">
                {link.title}
              </Typography>
            )}
          </Box>
        </Tooltip>
      ))}

      <Tooltip title={!open && !isMobile ? "Logout" : ""} placement="right">
        <Box
          onClick={handleLogout}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: open || isMobile ? "flex-start" : "center",
            gap: open || isMobile ? 1.5 : 0,
            p: 1.4,
            borderRadius: 3,
            mt: 2,
            color: "#d32f2f",
            fontWeight: 700,
            cursor: "pointer",
            transition: "0.2s",
            "&:hover": {
              background: "#fff1f1",
            },
          }}
        >
          <LogoutIcon />

          {(open || isMobile) && (
            <Typography fontSize={15} fontWeight="700">
              Logout
            </Typography>
          )}
        </Box>
      </Tooltip>
    </Box>
  );

  return (
    <>
      <IconButton
        onClick={() => setMobileOpen(true)}
        sx={{
          display: { xs: "flex", md: "none" },
          position: "fixed",
          top: 16,
          left: 16,
          zIndex: 1300,
          background: "white",
          boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
          "&:hover": {
            background: "#eef7ff",
          },
        }}
      >
        <MenuIcon />
      </IconButton>

      <Box sx={{ display: { xs: "none", md: "block" } }}>
        {sidebarContent(false)}
      </Box>

      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{
          display: { xs: "block", md: "none" },
        }}
      >
        {sidebarContent(true)}
      </Drawer>
    </>
  );
}

export default Sidebar;