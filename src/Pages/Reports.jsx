import { useEffect, useState } from "react";
import {
  Box,
  Card,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import Sidebar from "../Components/Sidebar";

import PeopleIcon from "@mui/icons-material/People";
import MedicationIcon from "@mui/icons-material/Medication";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import MessageIcon from "@mui/icons-material/Message";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";

function Reports() {
  const [users, setUsers] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    setUsers(JSON.parse(localStorage.getItem("users")) || []);
    setMedicines(JSON.parse(localStorage.getItem("medicines")) || []);
    setMessages(JSON.parse(localStorage.getItem("messages")) || []);
  }, []);

  const taken = medicines.filter((m) => m.status === "Taken").length;
  const notTaken = medicines.filter((m) => m.status !== "Taken").length;
  const approved = messages.filter((m) => m.status === "Approved").length;
  const pending = messages.filter((m) => m.status === "Pending").length;

  const takenPercent =
    medicines.length > 0 ? Math.round((taken / medicines.length) * 100) : 0;

  const notTakenPercent =
    medicines.length > 0
      ? Math.round((notTaken / medicines.length) * 100)
      : 0;

  const reportCards = [
    {
      title: "Total Users",
      value: users.length,
      icon: <PeopleIcon />,
      color: "#145DA0",
    },
    {
      title: "Total Medicines",
      value: medicines.length,
      icon: <MedicationIcon />,
      color: "#10A37F",
    },
    {
      title: "Taken Medicines",
      value: taken,
      icon: <CheckCircleIcon />,
      color: "#10A37F",
    },
    {
      title: "Not Taken Medicines",
      value: notTaken,
      icon: <CancelIcon />,
      color: "#f59e0b",
    },
    {
      title: "Total Messages",
      value: messages.length,
      icon: <MessageIcon />,
      color: "#145DA0",
    },
    {
      title: "Approved Messages",
      value: approved,
      icon: <ThumbUpIcon />,
      color: "#10A37F",
    },
  ];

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
                Reports
              </Typography>

              <Typography color="text.secondary" mt={1}>
                View system statistics and medicine progress.
              </Typography>
            </Box>

            <Grid container spacing={2} mb={3}>
              {reportCards.map((card, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card
                    sx={{
                      p: 3,
                      borderRadius: 4,
                      minHeight: 130,
                      boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <Box>
                      <Typography color="text.secondary" fontWeight="700">
                        {card.title}
                      </Typography>

                      <Typography variant="h4" fontWeight="900" mt={1}>
                        {card.value}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        background: `${card.color}18`,
                        color: card.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {card.icon}
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card
                  sx={{
                    p: 4,
                    borderRadius: 4,
                    boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
                  }}
                >
                  <Typography variant="h6" fontWeight="900" mb={3}>
                    Medicines Status
                  </Typography>

                  <Box sx={{ mb: 3 }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        mb: 1,
                      }}
                    >
                      <Typography fontWeight="700">Taken</Typography>
                      <Typography fontWeight="900">
                        {taken} / {medicines.length} ({takenPercent}%)
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        height: 14,
                        background: "#e8f0f6",
                        borderRadius: 10,
                        overflow: "hidden",
                      }}
                    >
                      <Box
                        sx={{
                          height: "100%",
                          width: `${takenPercent}%`,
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
                      <Typography fontWeight="700">Not Taken</Typography>
                      <Typography fontWeight="900">
                        {notTaken} / {medicines.length} ({notTakenPercent}%)
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        height: 14,
                        background: "#e8f0f6",
                        borderRadius: 10,
                        overflow: "hidden",
                      }}
                    >
                      <Box
                        sx={{
                          height: "100%",
                          width: `${notTakenPercent}%`,
                          background: "#f59e0b",
                          borderRadius: 10,
                        }}
                      />
                    </Box>
                  </Box>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card
                  sx={{
                    p: 4,
                    borderRadius: 4,
                    boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
                  }}
                >
                  <Typography variant="h6" fontWeight="900" mb={3}>
                    Messages Report
                  </Typography>

                  <Box sx={{ display: "grid", gap: 2 }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        borderBottom: "1px solid #edf3f8",
                        pb: 1,
                      }}
                    >
                      <Typography>Total Messages</Typography>
                      <Typography fontWeight="900">{messages.length}</Typography>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        borderBottom: "1px solid #edf3f8",
                        pb: 1,
                      }}
                    >
                      <Typography>Approved Messages</Typography>
                      <Typography fontWeight="900">{approved}</Typography>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <Typography>Pending Messages</Typography>
                      <Typography fontWeight="900">{pending}</Typography>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Reports;