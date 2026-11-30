import { useEffect, useState } from "react";

import {
  Box,
  Card,
  Container,
  Grid,
  Typography,
  Stack,
  Chip,
} from "@mui/material";

import Sidebar from "../../Components/common/Sidebar";
import StatCard from "../../Components/cards/StatCard";

import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import MedicationRoundedIcon from "@mui/icons-material/MedicationRounded";
import MessageRoundedIcon from "@mui/icons-material/MessageRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const savedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const savedMedicines =
      JSON.parse(localStorage.getItem("medicines")) || [];

    const savedMessages =
      JSON.parse(localStorage.getItem("messages")) || [];

    setUsers(savedUsers);
    setMedicines(savedMedicines);
    setMessages(savedMessages);
  }, []);

  const approvedMessages = messages.filter(
    (message) => message.status === "Approved"
  );

  const takenMedicines = medicines.filter(
    (medicine) => medicine.status === "Taken"
  );

  const notTakenMedicines = medicines.filter(
    (medicine) => medicine.status !== "Taken"
  );

  const takenPercent =
    medicines.length > 0
      ? Math.round(
          (takenMedicines.length / medicines.length) * 100
        )
      : 0;

  const notTakenPercent =
    medicines.length > 0
      ? Math.round(
          (notTakenMedicines.length / medicines.length) * 100
        )
      : 0;

  const stats = [
    {
      title: "Total Users",
      value: users.length,
      icon: <PeopleRoundedIcon />,
      color: "#145DA0",
    },
    {
      title: "Total Medicines",
      value: medicines.length,
      icon: <MedicationRoundedIcon />,
      color: "#10A37F",
    },
    {
      title: "Total Messages",
      value: messages.length,
      icon: <MessageRoundedIcon />,
      color: "#F59E0B",
    },
    {
      title: "Approved Feedbacks",
      value: approvedMessages.length,
      icon: <CheckCircleRoundedIcon />,
      color: "#10A37F",
    },
  ];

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
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ mb: 0.6 }}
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
                    Admin Dashboard
                  </Typography>

                  <AdminPanelSettingsRoundedIcon
                    sx={{
                      color: "primary.main",
                      fontSize: 26,
                    }}
                  />
                </Stack>

                <Typography
                  sx={{
                    fontSize: 14,
                    color: "text.secondary",
                  }}
                >
                  Manage users, medicines, messages, and system reports.
                </Typography>
              </Box>

              <Chip
                label="Administrator"
                color="primary"
                variant="outlined"
              />
            </Card>

            {/* Stats */}
            <Grid
              container
              spacing={{
                xs: 2,
                md: 2.5,
              }}
              sx={{
                mb: 3,
              }}
            >
              {stats.map((stat) => (
                <Grid
                  item
                  xs={12}
                  sm={6}
                  lg={3}
                  key={stat.title}
                >
                  <StatCard
                    title={stat.title}
                    value={stat.value}
                    icon={stat.icon}
                    color={stat.color}
                  />
                </Grid>
              ))}
            </Grid>

            {/* Overview Section */}
            <Grid
              container
              spacing={{
                xs: 2,
                md: 3,
              }}
            >
              <Grid
                item
                xs={12}
                lg={7}
              >
                <Card
                  sx={{
                    p: {
                      xs: 2.5,
                      sm: 3,
                    },
                    height: "100%",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 2,
                      mb: 3,
                    }}
                  >
                    <Box>
                      <Typography
                        sx={{
                          fontSize: 18,
                          fontWeight: 800,
                          color: "text.primary",
                        }}
                      >
                        Medicines Status Overview
                      </Typography>

                      <Typography
                        sx={{
                          mt: 0.4,
                          fontSize: 13,
                          color: "text.secondary",
                        }}
                      >
                        Current medicine progress across all users.
                      </Typography>
                    </Box>

                    <TrendingUpRoundedIcon
                      sx={{
                        color: "secondary.main",
                      }}
                    />
                  </Box>

                  <Stack spacing={3}>
                    {/* Total */}
                    <Box>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 1,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 14,
                            fontWeight: 700,
                          }}
                        >
                          Total Medicines
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: 14,
                            fontWeight: 800,
                          }}
                        >
                          {medicines.length}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          height: 10,
                          bgcolor: "#E8F0F6",
                          borderRadius: 20,
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          sx={{
                            width:
                              medicines.length > 0
                                ? "100%"
                                : "0%",
                            height: "100%",
                            bgcolor: "primary.main",
                            borderRadius: 20,
                          }}
                        />
                      </Box>
                    </Box>

                    {/* Taken */}
                    <Box>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 1,
                        }}
                      >
                        <Box>
                          <Typography
                            sx={{
                              fontSize: 14,
                              fontWeight: 700,
                            }}
                          >
                            Taken Medicines
                          </Typography>

                          <Typography
                            sx={{
                              fontSize: 12,
                              color: "text.secondary",
                              mt: 0.2,
                            }}
                          >
                            {takenPercent}% completed
                          </Typography>
                        </Box>

                        <Typography
                          sx={{
                            fontSize: 14,
                            fontWeight: 800,
                            color: "secondary.main",
                          }}
                        >
                          {takenMedicines.length}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          height: 10,
                          bgcolor: "#E8F0F6",
                          borderRadius: 20,
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          sx={{
                            width: `${takenPercent}%`,
                            height: "100%",
                            bgcolor: "secondary.main",
                            borderRadius: 20,
                            transition: "width 0.3s ease",
                          }}
                        />
                      </Box>
                    </Box>

                    {/* Not Taken */}
                    <Box>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 1,
                        }}
                      >
                        <Box>
                          <Typography
                            sx={{
                              fontSize: 14,
                              fontWeight: 700,
                            }}
                          >
                            Not Taken Medicines
                          </Typography>

                          <Typography
                            sx={{
                              fontSize: 12,
                              color: "text.secondary",
                              mt: 0.2,
                            }}
                          >
                            {notTakenPercent}% remaining
                          </Typography>
                        </Box>

                        <Typography
                          sx={{
                            fontSize: 14,
                            fontWeight: 800,
                            color: "warning.main",
                          }}
                        >
                          {notTakenMedicines.length}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          height: 10,
                          bgcolor: "#E8F0F6",
                          borderRadius: 20,
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          sx={{
                            width: `${notTakenPercent}%`,
                            height: "100%",
                            bgcolor: "warning.main",
                            borderRadius: 20,
                            transition: "width 0.3s ease",
                          }}
                        />
                      </Box>
                    </Box>
                  </Stack>
                </Card>
              </Grid>

              <Grid
                item
                xs={12}
                lg={5}
              >
                <Card
                  sx={{
                    p: {
                      xs: 2.5,
                      sm: 3,
                    },
                    height: "100%",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: "text.primary",
                    }}
                  >
                    System Overview
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.5,
                      fontSize: 13,
                      color: "text.secondary",
                    }}
                  >
                    Summary of the main MidTime management areas.
                  </Typography>

                  <Stack
                    spacing={1.5}
                    sx={{ mt: 3 }}
                  >
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: "#F8FBFD",
                        border: "1px solid",
                        borderColor: "divider",
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 2,
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: 14,
                          color: "text.secondary",
                        }}
                      >
                        Registered Users
                      </Typography>

                      <Typography
                        sx={{
                          fontWeight: 800,
                        }}
                      >
                        {users.length}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: "#F8FBFD",
                        border: "1px solid",
                        borderColor: "divider",
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 2,
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: 14,
                          color: "text.secondary",
                        }}
                      >
                        Medicine Records
                      </Typography>

                      <Typography
                        sx={{
                          fontWeight: 800,
                        }}
                      >
                        {medicines.length}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: "#F8FBFD",
                        border: "1px solid",
                        borderColor: "divider",
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 2,
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: 14,
                          color: "text.secondary",
                        }}
                      >
                        Feedback Messages
                      </Typography>

                      <Typography
                        sx={{
                          fontWeight: 800,
                        }}
                      >
                        {messages.length}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: "#F8FBFD",
                        border: "1px solid",
                        borderColor: "divider",
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 2,
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: 14,
                          color: "text.secondary",
                        }}
                      >
                        Approved Feedbacks
                      </Typography>

                      <Typography
                        sx={{
                          fontWeight: 800,
                          color: "secondary.main",
                        }}
                      >
                        {approvedMessages.length}
                      </Typography>
                    </Box>
                  </Stack>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default AdminDashboard;

// done