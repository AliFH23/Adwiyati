import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Card,
  Stack,
  Chip,
} from "@mui/material";

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import Navbar from "../../Components/common/Navbar";
import FeatureCard from "../../Components/cards/FeatureCard";
import ReviewCard from "../../Components/cards/ReviewCard";
import Footer from "../../Components/common/Footer";

import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import NotificationsActiveRoundedIcon from "@mui/icons-material/NotificationsActiveRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import MedicationRoundedIcon from "@mui/icons-material/MedicationRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

function Home() {
  const [approvedReviews, setApprovedReviews] = useState([]);

  const features = [
    {
      title: "Medicine Schedule",
      text: "Organize your daily medicine times in one simple schedule.",
      icon: <CalendarMonthRoundedIcon />,
    },
    {
      title: "Dose Reminders",
      text: "Stay on track with medicine times and daily reminders.",
      icon: <NotificationsActiveRoundedIcon />,
    },
    {
      title: "Dose Tracking",
      text: "Track taken and remaining doses throughout the day.",
      icon: <CheckCircleRoundedIcon />,
    },
    {
      title: "Progress Reports",
      text: "View clear statistics about your medicine routine.",
      icon: <BarChartRoundedIcon />,
    },
  ];

  const defaultReviews = [
    {
      name: "Ali",
      text: "MidTime helped me organize my medicine times.",
    },
    {
      name: "Fatima",
      text: "The app is simple, clean, and very useful.",
    },
    {
      name: "Maha",
      text: "I like the reminders and the easy dashboard.",
    },
  ];

  useEffect(() => {
    const savedMessages =
      JSON.parse(localStorage.getItem("messages")) || [];

    const approvedMessages = savedMessages
      .filter((message) => message.status === "Approved")
      .map((message) => ({
        name: message.name,
        text: message.text,
      }));

    setApprovedReviews(approvedMessages);
  }, []);

  const reviewsToShow =
    approvedReviews.length > 0
      ? approvedReviews
      : defaultReviews;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      <Navbar />

      <Container
        maxWidth="xl"
        sx={{
          py: {
            xs: 3,
            md: 5,
          },
        }}
      >
        {/* Hero */}
        <Card
          component={motion.section}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          sx={{
            minHeight: {
              xs: "auto",
              md: 500,
            },

            display: "grid",

            gridTemplateColumns: {
              xs: "1fr",
              lg: "1.1fr 0.9fr",
            },

            alignItems: "center",

            p: {
              xs: 3,
              sm: 4,
              md: 6,
            },

            overflow: "hidden",
            position: "relative",
          }}
        >
          <Box
            sx={{
              zIndex: 2,

              textAlign: {
                xs: "center",
                lg: "left",
              },
            }}
          >
            <Chip
              icon={<MedicationRoundedIcon />}
              label="Smart Medicine Organizer"
              color="primary"
              variant="outlined"
              sx={{
                mb: 2,
              }}
            />

            <Typography
              sx={{
                fontSize: {
                  xs: 38,
                  sm: 48,
                  md: 58,
                },

                fontWeight: 900,
                lineHeight: 1.1,
                color: "text.primary",

                maxWidth: 650,

                mx: {
                  xs: "auto",
                  lg: 0,
                },
              }}
            >
              Stay on time with every medicine dose.
            </Typography>

            <Typography
              sx={{
                mt: 2.5,

                maxWidth: 600,

                mx: {
                  xs: "auto",
                  lg: 0,
                },

                color: "text.secondary",

                fontSize: {
                  xs: 15,
                  sm: 17,
                },

                lineHeight: 1.8,
              }}
            >
              MidTime helps you organize medicine schedules,
              track daily doses, and manage your treatment
              routine through one simple dashboard.
            </Typography>

            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={1.5}
              sx={{
                mt: 4,

                justifyContent: {
                  xs: "center",
                  lg: "flex-start",
                },
              }}
            >
              <Button
                component={Link}
                to="/register"
                variant="contained"
                color="secondary"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  px: 3,
                  py: 1.3,
                }}
              >
                Create Account
              </Button>

              <Button
                component={Link}
                to="/login"
                variant="outlined"
                sx={{
                  px: 3,
                  py: 1.3,
                }}
              >
                Login
              </Button>
            </Stack>

            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={2.5}
              sx={{
                mt: 4,

                justifyContent: {
                  xs: "center",
                  lg: "flex-start",
                },
              }}
            >
              {[
                "Simple scheduling",
                "Dose tracking",
                "Clear reports",
              ].map((item) => (
                <Box
                  key={item}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.8,
                  }}
                >
                  <CheckCircleRoundedIcon
                    sx={{
                      color: "secondary.main",
                      fontSize: 19,
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize: 13.5,
                      color: "text.secondary",
                    }}
                  >
                    {item}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          {/* Hero Visual */}
          <Box
            sx={{
              mt: {
                xs: 5,
                lg: 0,
              },

              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                width: {
                  xs: 260,
                  sm: 340,
                  md: 390,
                },

                minHeight: {
                  xs: 270,
                  md: 340,
                },

                p: {
                  xs: 2.5,
                  sm: 3,
                },

                borderRadius: 4,

                bgcolor: "#F5FAFF",

                border: "1px solid",
                borderColor: "divider",

                position: "relative",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 3,
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontSize: 13,
                      color: "text.secondary",
                    }}
                  >
                    Today's Schedule
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.5,
                      fontSize: 22,
                      fontWeight: 800,
                    }}
                  >
                    3 Medicines
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: 46,
                    height: 46,
                    borderRadius: 2,
                    bgcolor: "primary.light",
                    color: "primary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <AccessTimeRoundedIcon />
                </Box>
              </Box>

              <Stack spacing={1.5}>
                {[
                  {
                    name: "Morning Dose",
                    time: "08:00",
                    status: "Taken",
                  },
                  {
                    name: "Afternoon Dose",
                    time: "14:00",
                    status: "Next",
                  },
                  {
                    name: "Evening Dose",
                    time: "20:00",
                    status: "Pending",
                  },
                ].map((item) => (
                  <Box
                    key={item.name}
                    sx={{
                      p: 1.7,
                      borderRadius: 2,
                      bgcolor: "#FFFFFF",
                      border: "1px solid",
                      borderColor: "divider",

                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <Box>
                      <Typography
                        sx={{
                          fontSize: 14,
                          fontWeight: 700,
                        }}
                      >
                        {item.name}
                      </Typography>

                      <Typography
                        sx={{
                          mt: 0.3,
                          fontSize: 12,
                          color: "text.secondary",
                        }}
                      >
                        {item.time}
                      </Typography>
                    </Box>

                    <Chip
                      label={item.status}
                      size="small"
                      color={
                        item.status === "Taken"
                          ? "success"
                          : item.status === "Next"
                            ? "primary"
                            : "warning"
                      }
                    />
                  </Box>
                ))}
              </Stack>

              <Box
                sx={{
                  mt: 2.5,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "text.secondary",
                    }}
                  >
                    Today's Progress
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    33%
                  </Typography>
                </Box>

                <Box
                  sx={{
                    height: 8,
                    borderRadius: 10,
                    bgcolor: "#E8F0F6",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      width: "33%",
                      height: "100%",
                      bgcolor: "secondary.main",
                      borderRadius: 10,
                    }}
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        </Card>

        {/* Features */}
        <Box
          id="features"
          sx={{
            mt: {
              xs: 5,
              md: 7,
            },
          }}
        >
          <Box
            sx={{
              textAlign: "center",
              mb: 4,
            }}
          >
            <Typography
              sx={{
                fontSize: {
                  xs: 25,
                  md: 32,
                },
                fontWeight: 800,
              }}
            >
              Everything you need to stay organized
            </Typography>

            <Typography
              sx={{
                mt: 1,
                color: "text.secondary",
                fontSize: 14,
              }}
            >
              Simple tools designed to help manage your
              daily medicine routine.
            </Typography>
          </Box>

          <Grid
            container
            spacing={{
              xs: 2,
              md: 2.5,
            }}
          >
            {features.map((item, index) => (
              <Grid
                item
                xs={12}
                sm={6}
                lg={3}
                key={item.title}
              >
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  style={{
                    height: "100%",
                  }}
                >
                  <FeatureCard {...item} />
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* About */}
        <Card
          id="about"
          sx={{
            mt: {
              xs: 5,
              md: 7,
            },

            p: {
              xs: 3,
              sm: 4,
              md: 5,
            },

            display: "grid",

            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },

            alignItems: "center",

            gap: {
              xs: 4,
              md: 6,
            },
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: {
                  xs: 25,
                  md: 31,
                },
                fontWeight: 800,
              }}
            >
              About MidTime
            </Typography>

            <Typography
              sx={{
                mt: 2,
                color: "text.secondary",
                fontSize: 15,
                lineHeight: 1.9,
              }}
            >
              MidTime is a medicine schedule organizer
              designed to help users add medicines, manage
              dose times, track daily medicine status, and
              view their treatment routine in one clear
              interface.
            </Typography>

            <Typography
              sx={{
                mt: 2,
                color: "text.secondary",
                fontSize: 15,
                lineHeight: 1.9,
              }}
            >
              The platform also provides an administration
              dashboard for managing users, medicines,
              messages, and reports.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
              },
              gap: 2,
            }}
          >
            {[
              {
                value: "24/7",
                label: "Schedule Access",
                icon: <AccessTimeRoundedIcon />,
              },
              {
                value: "Easy",
                label: "Dose Tracking",
                icon: <MedicationRoundedIcon />,
              },
              {
                value: "Clear",
                label: "Progress Reports",
                icon: <BarChartRoundedIcon />,
              },
              {
                value: "Simple",
                label: "Daily Management",
                icon: <FavoriteBorderRoundedIcon />,
              },
            ].map((item) => (
              <Box
                key={item.label}
                sx={{
                  p: 2.5,
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "divider",
                  bgcolor: "#F8FBFD",
                }}
              >
                <Box
                  sx={{
                    color: "primary.main",
                    mb: 1,
                  }}
                >
                  {item.icon}
                </Box>

                <Typography
                  sx={{
                    fontSize: 20,
                    fontWeight: 800,
                  }}
                >
                  {item.value}
                </Typography>

                <Typography
                  sx={{
                    mt: 0.3,
                    fontSize: 12.5,
                    color: "text.secondary",
                  }}
                >
                  {item.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Card>

        {/* Reviews */}
        <Box
          id="reviews"
          sx={{
            mt: {
              xs: 5,
              md: 7,
            },
          }}
        >
          <Typography
            sx={{
              textAlign: "center",
              fontSize: {
                xs: 25,
                md: 31,
              },
              fontWeight: 800,
            }}
          >
            What users say
          </Typography>

          <Typography
            sx={{
              textAlign: "center",
              mt: 1,
              mb: 4,
              color: "text.secondary",
              fontSize: 14,
            }}
          >
            Approved feedback from MidTime users.
          </Typography>

          <Grid container spacing={2.5}>
            {reviewsToShow.map((review, index) => (
              <Grid
                item
                xs={12}
                md={4}
                key={`${review.name}-${index}`}
              >
                <ReviewCard
                  name={review.name}
                  text={review.text}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>

      <Footer />
    </Box>
  );
}

export default Home;

//done