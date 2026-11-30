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

import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import MedicationRoundedIcon from "@mui/icons-material/MedicationRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";
import MessageRoundedIcon from "@mui/icons-material/MessageRounded";
import ThumbUpRoundedIcon from "@mui/icons-material/ThumbUpRounded";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";

function Reports() {
  const [users, setUsers] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    setUsers(
      JSON.parse(localStorage.getItem("users")) || []
    );

    setMedicines(
      JSON.parse(localStorage.getItem("medicines")) || []
    );

    setMessages(
      JSON.parse(localStorage.getItem("messages")) || []
    );
  }, []);

  const taken = medicines.filter(
    (medicine) => medicine.status === "Taken"
  ).length;

  const notTaken = medicines.filter(
    (medicine) => medicine.status !== "Taken"
  ).length;

  const approved = messages.filter(
    (message) => message.status === "Approved"
  ).length;

  const pending = messages.filter(
    (message) => message.status === "Pending"
  ).length;

  const rejected = messages.filter(
    (message) => message.status === "Rejected"
  ).length;

  const takenPercent =
    medicines.length > 0
      ? Math.round((taken / medicines.length) * 100)
      : 0;

  const notTakenPercent =
    medicines.length > 0
      ? Math.round((notTaken / medicines.length) * 100)
      : 0;

  const reportCards = [
    {
      title: "Total Users",
      value: users.length,
      icon: <PeopleRoundedIcon />,
      color: "primary.main",
      background: "primary.light",
    },
    {
      title: "Total Medicines",
      value: medicines.length,
      icon: <MedicationRoundedIcon />,
      color: "secondary.main",
      background: "secondary.light",
    },
    {
      title: "Taken Medicines",
      value: taken,
      icon: <CheckCircleRoundedIcon />,
      color: "secondary.main",
      background: "secondary.light",
    },
    {
      title: "Not Taken Medicines",
      value: notTaken,
      icon: <CancelRoundedIcon />,
      color: "warning.main",
      background: "warning.light",
    },
    {
      title: "Total Messages",
      value: messages.length,
      icon: <MessageRoundedIcon />,
      color: "primary.main",
      background: "primary.light",
    },
    {
      title: "Approved Messages",
      value: approved,
      icon: <ThumbUpRoundedIcon />,
      color: "secondary.main",
      background: "secondary.light",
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

                alignItems: {
                  xs: "flex-start",
                  sm: "center",
                },

                justifyContent: "space-between",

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
                  Reports
                </Typography>

                <Typography
                  sx={{
                    mt: 0.5,
                    fontSize: 14,
                    color: "text.secondary",
                  }}
                >
                  View system statistics, medicine progress,
                  and message activity.
                </Typography>
              </Box>

              <Chip
                icon={<BarChartRoundedIcon />}
                label="System Reports"
                color="primary"
                variant="outlined"
              />
            </Card>

            {/* Report Cards */}
            <Grid
              container
              spacing={{
                xs: 2,
                sm: 2.5,
                md: 3,
              }}
              sx={{
                mb: 4,
              }}
            >
              {reportCards.map((card) => (
                <Grid
                  item
                  xs={12}
                  sm={6}
                  lg={4}
                  xl={2}
                  key={card.title}
                >
                  <Card
                    sx={{
                      p: 2.5,
                      height: "100%",
                      minHeight: 125,

                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",

                      gap: 2,
                    }}
                  >
                    <Box>
                      <Typography
                        sx={{
                          fontSize: 13,
                          color: "text.secondary",
                          mb: 0.8,
                        }}
                      >
                        {card.title}
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: 28,
                          fontWeight: 800,
                          color: "text.primary",
                        }}
                      >
                        {card.value}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        width: 44,
                        height: 44,

                        borderRadius: 2,

                        bgcolor: card.background,
                        color: card.color,

                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",

                        flexShrink: 0,
                      }}
                    >
                      {card.icon}
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Details Section */}
            <Grid
              container
              spacing={{
                xs: 3,
                md: 4,
              }}
              sx={{
                alignItems: "stretch",
              }}
            >
              {/* Medicines Status */}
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
                  <Typography
                    sx={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: "text.primary",
                    }}
                  >
                    Medicines Status
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.4,
                      mb: 3,

                      fontSize: 13,
                      color: "text.secondary",
                    }}
                  >
                    Overview of taken and remaining medicines.
                  </Typography>

                  <Stack spacing={3}>
                    {/* Taken */}
                    <Box>
                      <Box
                        sx={{
                          display: "flex",

                          flexDirection: {
                            xs: "column",
                            sm: "row",
                          },

                          justifyContent: "space-between",

                          gap: {
                            xs: 0.5,
                            sm: 2,
                          },

                          mb: 1,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 14,
                            fontWeight: 700,
                          }}
                        >
                          Taken
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: 14,
                            fontWeight: 800,
                            color: "secondary.main",
                          }}
                        >
                          {taken} / {medicines.length} ({takenPercent}%)
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          height: 11,

                          bgcolor: "#E8F0F6",

                          borderRadius: 20,

                          overflow: "hidden",
                        }}
                      >
                        <Box
                          sx={{
                            height: "100%",
                            width: `${takenPercent}%`,

                            bgcolor: "secondary.main",

                            borderRadius: 20,

                            transition: "width 0.35s ease",
                          }}
                        />
                      </Box>
                    </Box>

                    {/* Not Taken */}
                    <Box>
                      <Box
                        sx={{
                          display: "flex",

                          flexDirection: {
                            xs: "column",
                            sm: "row",
                          },

                          justifyContent: "space-between",

                          gap: {
                            xs: 0.5,
                            sm: 2,
                          },

                          mb: 1,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 14,
                            fontWeight: 700,
                          }}
                        >
                          Not Taken
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: 14,
                            fontWeight: 800,
                            color: "warning.main",
                          }}
                        >
                          {notTaken} / {medicines.length} ({notTakenPercent}%)
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          height: 11,

                          bgcolor: "#E8F0F6",

                          borderRadius: 20,

                          overflow: "hidden",
                        }}
                      >
                        <Box
                          sx={{
                            height: "100%",
                            width: `${notTakenPercent}%`,

                            bgcolor: "warning.main",

                            borderRadius: 20,

                            transition: "width 0.35s ease",
                          }}
                        />
                      </Box>
                    </Box>
                  </Stack>

                  {/* Extra Medicine Summary */}
                  <Box
                    sx={{
                      mt: 4,

                      display: "grid",

                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "1fr 1fr",
                      },

                      gap: 2,
                    }}
                  >
                    <Box
                      sx={{
                        p: 2,

                        borderRadius: 2,

                        bgcolor: "#F8FBFD",

                        border: "1px solid",
                        borderColor: "divider",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: 12,
                          color: "text.secondary",
                        }}
                      >
                        Total Medicines
                      </Typography>

                      <Typography
                        sx={{
                          mt: 0.5,
                          fontSize: 22,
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
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: 12,
                          color: "text.secondary",
                        }}
                      >
                        Completion Rate
                      </Typography>

                      <Typography
                        sx={{
                          mt: 0.5,
                          fontSize: 22,
                          fontWeight: 800,
                          color: "secondary.main",
                        }}
                      >
                        {takenPercent}%
                      </Typography>
                    </Box>
                  </Box>
                </Card>
              </Grid>

              {/* Messages Report */}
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
                    Messages Report
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.4,
                      mb: 3,

                      fontSize: 13,
                      color: "text.secondary",
                    }}
                  >
                    Current status of user feedback messages.
                  </Typography>

                  <Stack spacing={1.5}>
                    {[
                      {
                        title: "Total Messages",
                        value: messages.length,
                        color: "text.primary",
                      },
                      {
                        title: "Approved Messages",
                        value: approved,
                        color: "secondary.main",
                      },
                      {
                        title: "Pending Messages",
                        value: pending,
                        color: "warning.main",
                      },
                      {
                        title: "Rejected Messages",
                        value: rejected,
                        color: "error.main",
                      },
                    ].map((item) => (
                      <Box
                        key={item.title}
                        sx={{
                          p: 2,

                          borderRadius: 2,

                          bgcolor: "#F8FBFD",

                          border: "1px solid",
                          borderColor: "divider",

                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",

                          gap: 2,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 14,
                            color: "text.secondary",
                          }}
                        >
                          {item.title}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: 16,
                            fontWeight: 800,
                            color: item.color,
                          }}
                        >
                          {item.value}
                        </Typography>
                      </Box>
                    ))}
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

export default Reports;

//done