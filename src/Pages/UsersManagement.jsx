import { useEffect, useState } from "react";
import { Box, Container, Typography } from "@mui/material";
import Sidebar from "../Components/Sidebar";
import UserTable from "../Components/UserTable";

function UsersManagement() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(savedUsers);
  }, []);

  const updateStorage = (updatedUsers) => {
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  const handleChangeRole = (id) => {
    const updatedUsers = users.map((user) =>
      user.id === id
        ? { ...user, role: user.role === "admin" ? "user" : "admin" }
        : user
    );

    updateStorage(updatedUsers);
  };

  const handleDelete = (id) => {
    const updatedUsers = users.filter((user) => user.id !== id);
    updateStorage(updatedUsers);
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "#f4fbff", p: 2 }}>
      <Container maxWidth="xl">
        <Box sx={{ display: "flex", gap: 3 }}>
          <Sidebar />

          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" fontWeight="900" color="#145DA0" mb={3}>
              Users Management
            </Typography>

            {users.length === 0 ? (
              <Box
                sx={{
                  background: "white",
                  borderRadius: 4,
                  p: 5,
                  textAlign: "center",
                  boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
                }}
              >
                <Typography variant="h5" fontWeight="900" color="#145DA0">
                  No users registered yet
                </Typography>

                <Typography color="text.secondary" mt={1}>
                  Users will appear here after they create an account.
                </Typography>
              </Box>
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