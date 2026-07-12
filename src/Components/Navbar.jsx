import { Link, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Typography,
  useMediaQuery,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useUser } from "../Context/UserContext";

function Navbar() {
  const isMobile = useMediaQuery("(max-width:700px)");
  const navigate = useNavigate();

  const { currentUser, logout } = useUser();

  const homePath = currentUser
    ? currentUser.role === "admin"
      ? "/admin-dashboard"
      : "/dashboard"
    : "/";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "rgba(255,255,255,0.95)",
        color: "#173b61",
        borderRadius: "16px",
        border: "1px solid #e8f0f6",
        boxShadow: "0 10px 30px rgba(26, 79, 122, 0.08)",
        mb: 2,
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", minHeight: "58px" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <AccessTimeIcon sx={{ color: "#10A37F" }} />
          <Typography fontWeight="900">MidTime</Typography>
        </Box>

        {!isMobile && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Typography
              component={Link}
              to={homePath}
              fontWeight="700"
              fontSize={14}
            >
              Home
            </Typography>

            {!currentUser && (
              <>
                <Typography fontWeight="700" fontSize={14}>
                  About
                </Typography>

                <Typography fontWeight="700" fontSize={14}>
                  Features
                </Typography>

                <Typography fontWeight="700" fontSize={14}>
                  Reviews
                </Typography>
              </>
            )}

            {currentUser && (
              <>
                {currentUser.role === "user" && (
                  <Typography
                    component={Link}
                    to="/add-medicine"
                    fontWeight="700"
                    fontSize={14}
                  >
                    Add Medicine
                  </Typography>
                )}

                <Typography
                  component={Link}
                  to="/profile"
                  fontWeight="700"
                  fontSize={14}
                >
                  Profile
                </Typography>
              </>
            )}
          </Box>
        )}

        <Box sx={{ display: "flex", gap: 1 }}>
          {!currentUser ? (
            <>
              <Button
                component={Link}
                to="/login"
                variant="outlined"
                size="small"
                sx={{
                  textTransform: "none",
                  borderRadius: 2,
                  fontWeight: 700,
                }}
              >
                Login
              </Button>

              <Button
                component={Link}
                to="/register"
                variant="contained"
                size="small"
                color="secondary"
                sx={{
                  textTransform: "none",
                  borderRadius: 2,
                  fontWeight: 700,
                  boxShadow: "none",
                }}
              >
                Register
              </Button>
            </>
          ) : (
            <Button
              onClick={handleLogout}
              variant="contained"
              color="error"
              size="small"
              sx={{
                textTransform: "none",
                borderRadius: 2,
                fontWeight: 700,
                boxShadow: "none",
              }}
            >
              Logout
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;