import { useEffect, useState } from "react";
import { Box, Container, Grid, Typography } from "@mui/material";

import Sidebar from "../Components/Sidebar";
import StatCard from "../Components/StatCard";

import PeopleIcon from "@mui/icons-material/People";
import MedicationIcon from "@mui/icons-material/Medication";
import MessageIcon from "@mui/icons-material/Message";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];
    const savedMessages = JSON.parse(localStorage.getItem("messages")) || [];

    setUsers(savedUsers);
    setMedicines(savedMedicines);
    setMessages(savedMessages);
  }, []);

  const approvedMessages = messages.filter(
    (msg) => msg.status === "Approved"
  );

  const takenMedicines = medicines.filter(
    (medicine) => medicine.status === "Taken"
  );

  const notTakenMedicines = medicines.filter(
    (medicine) => medicine.status !== "Taken"
  );

  return (
    <Box sx={{ minHeight: "100vh", background: "#f4fbff", p: 2 }}>
      <Container maxWidth="xl">
        <Box sx={{ display: "flex", gap: 3 }}>
          <Sidebar />

          <Box sx={{ flex: 1 }}>
            <Box
              sx={{
                background: "white",
                borderRadius: 4,
                p: 3,
                mb: 3,
                boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
              }}
            >
              <Typography variant="h4" fontWeight="900" color="#145DA0">
                Admin Dashboard
              </Typography>

              <Typography color="text.secondary">
                Manage users, medicines, messages, and reports.
              </Typography>
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <StatCard
                  title="Total Users"
                  value={users.length}
                  icon={<PeopleIcon />}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <StatCard
                  title="Total Medicines"
                  value={medicines.length}
                  icon={<MedicationIcon />}
                  color="#10A37F"
                />
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <StatCard
                  title="Total Messages"
                  value={messages.length}
                  icon={<MessageIcon />}
                  color="#f59e0b"
                />
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <StatCard
                  title="Approved Feedbacks"
                  value={approvedMessages.length}
                  icon={<CheckCircleIcon />}
                  color="#10A37F"
                />
              </Grid>
            </Grid>

            <Grid container spacing={3} mt={1}>
              <Grid item xs={12} md={6}>
                <Box
                  sx={{
                    background: "white",
                    borderRadius: 4,
                    p: 3,
                    boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
                  }}
                >
                  <Typography variant="h6" fontWeight="900" mb={3}>
                    Medicines Status Overview
                  </Typography>

                  <Box sx={{ display: "grid", gap: 2 }}>
                    <Box>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          mb: 1,
                        }}
                      >
                        <Typography fontWeight="700">
                          Total Medicines
                        </Typography>
                        <Typography fontWeight="900">
                          {medicines.length}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          height: 12,
                          background: "#e8f0f6",
                          borderRadius: 10,
                        }}
                      >
                        <Box
                          sx={{
                            height: "100%",
                            width: medicines.length > 0 ? "100%" : "5%",
                            background: "#145DA0",
                            borderRadius: 10,
                          }}
                        />
                      </Box>
                    </Box>

                    <Box>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          mb: 1,
                        }}
                      >
                        <Typography fontWeight="700">
                          Taken Medicines
                        </Typography>
                        <Typography fontWeight="900">
                          {takenMedicines.length}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          height: 12,
                          background: "#e8f0f6",
                          borderRadius: 10,
                        }}
                      >
                        <Box
                          sx={{
                            height: "100%",
                            width:
                              medicines.length > 0
                                ? `${
                                    (takenMedicines.length /
                                      medicines.length) *
                                    100
                                  }%`
                                : "5%",
                            background: "#10A37F",
                            borderRadius: 10,
                          }}
                        />
                      </Box>
                    </Box>

                    <Box>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          mb: 1,
                        }}
                      >
                        <Typography fontWeight="700">
                          Not Taken Medicines
                        </Typography>
                        <Typography fontWeight="900">
                          {notTakenMedicines.length}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          height: 12,
                          background: "#e8f0f6",
                          borderRadius: 10,
                        }}
                      >
                        <Box
                          sx={{
                            height: "100%",
                            width:
                              medicines.length > 0
                                ? `${
                                    (notTakenMedicines.length /
                                      medicines.length) *
                                    100
                                  }%`
                                : "5%",
                            background: "#f59e0b",
                            borderRadius: 10,
                          }}
                        />
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box
                  sx={{
                    background: "white",
                    borderRadius: 4,
                    p: 3,
                    boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
                  }}
                >
                  <Typography variant="h6" fontWeight="900" mb={2}>
                    System Overview
                  </Typography>

                  <Typography color="text.secondary">
                    The system contains users, medicines, and messages. Admin
                    can manage all data, approve feedback, and view reports.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default AdminDashboard;