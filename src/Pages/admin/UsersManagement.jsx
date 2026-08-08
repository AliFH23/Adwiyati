import { useEffect, useState } from "react";

import {
  Box,
  Card,
  Container,
  Typography,
  Chip,
} from "@mui/material";

import Sidebar from "../../Components/common/Sidebar";
import UserTable from "../../Components/tables/UserTable";

import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";

function UsersManagement() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const savedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    setUsers(savedUsers);
  }, []);

  const updateStorage = (updatedUsers) => {
    setUsers(updatedUsers);

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );
  };

  const handleChangeRole = (id) => {
    const updatedUsers = users.map((user) =>
      String(user.id) === String(id)
        ? {
            ...user,
            role:
              user.role === "admin"
                ? "user"
                : "admin",
          }
        : user
    );

    updateStorage(updatedUsers);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    const updatedUsers = users.filter(
      (user) =>
        String(user.id) !== String(id)
    );

    updateStorage(updatedUsers);
  };

  const adminCount = users.filter(
    (user) => user.role === "admin"
  ).length;

  const regularUsersCount = users.filter(
    (user) => user.role === "user"
  ).length;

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

                display: "flex",
                flexDirection: {
                  xs: "column",
                  sm: "row",
                },
                justifyContent: "space-between",
                alignItems: {
                  xs: "flex-start",
                  sm: "center",
                },
                gap: 2,
              }}
            >
              <Box>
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
                  Users Management
                </Typography>

                <Typography
                  sx={{
                    mt: 0.5,
                    fontSize: 14,
                    color: "text.secondary",
                  }}
                >
                  View, manage, and update registered users.
                </Typography>
              </Box>

              <Chip
                icon={<PeopleRoundedIcon />}
                label={`${users.length} Users`}
                color="primary"
                variant="outlined"
              />
            </Card>

            {/* Summary */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(3, 1fr)",
                },
                gap: 2,
                mb: 3,
              }}
            >
              <Card
                sx={{
                  p: 2.5,
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontSize: 13,
                      color: "text.secondary",
                    }}
                  >
                    Total Users
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.6,
                      fontSize: 28,
                      fontWeight: 800,
                    }}
                  >
                    {users.length}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    bgcolor: "primary.light",
                    color: "primary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <PeopleRoundedIcon />
                </Box>
              </Card>

              <Card
                sx={{
                  p: 2.5,
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontSize: 13,
                      color: "text.secondary",
                    }}
                  >
                    Regular Users
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.6,
                      fontSize: 28,
                      fontWeight: 800,
                      color: "secondary.main",
                    }}
                  >
                    {regularUsersCount}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    bgcolor: "secondary.light",
                    color: "secondary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <PersonRoundedIcon />
                </Box>
              </Card>

              <Card
                sx={{
                  p: 2.5,
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontSize: 13,
                      color: "text.secondary",
                    }}
                  >
                    Admin Users
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.6,
                      fontSize: 28,
                      fontWeight: 800,
                      color: "primary.main",
                    }}
                  >
                    {adminCount}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    bgcolor: "primary.light",
                    color: "primary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <AdminPanelSettingsRoundedIcon />
                </Box>
              </Card>
            </Box>

            {/* Content */}
            {users.length === 0 ? (
              <Card
                sx={{
                  p: {
                    xs: 4,
                    sm: 5,
                  },
                  textAlign: "center",
                }}
              >
                <Box
                  sx={{
                    width: 68,
                    height: 68,
                    mx: "auto",
                    mb: 2,
                    borderRadius: "50%",
                    bgcolor: "primary.light",
                    color: "primary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <PeopleRoundedIcon
                    sx={{
                      fontSize: 32,
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: "text.primary",
                  }}
                >
                  No users registered yet
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    fontSize: 14,
                    color: "text.secondary",
                  }}
                >
                  Users will appear here after they create an account.
                </Typography>
              </Card>
            ) : (
              <UserTable
                users={users}
                onChangeRole={handleChangeRole}
                onDelete={handleDelete}
              />
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default UsersManagement;

// done 