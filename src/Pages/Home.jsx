import { Box, Button, Container, Grid, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import Navbar from "../Components/Navbar";
import FeatureCard from "../Components/FeatureCard";
import ReviewCard from "../Components/ReviewCard";
import Footer from "../Components/Footer";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import BarChartIcon from "@mui/icons-material/BarChart";
import MedicationIcon from "@mui/icons-material/Medication";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

function Home() {
  const [approvedReviews, setApprovedReviews] = useState([]);

  const features = [
    {
      title: "Medicine Schedule",
      text: "Organize daily medicine times easily.",
      icon: <CalendarMonthIcon />,
    },
    {
      title: "Dose Tracking",
      text: "Track taken and remaining doses.",
      icon: <NotificationsActiveIcon />,
    },
    {
      title: "Health Follow-up",
      text: "Keep your medicine routine organized.",
      icon: <FavoriteBorderIcon />,
    },
    {
      title: "Statistics",
      text: "View simple medicine progress reports.",
      icon: <BarChartIcon />,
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
    const savedMessages = JSON.parse(localStorage.getItem("messages")) || [];

    const approvedMessages = savedMessages
      .filter((message) => message.status === "Approved")
      .map((message) => ({
        name: message.name,
        text: message.text,
      }));

    setApprovedReviews(approvedMessages);
  }, []);

  const reviewsToShow =
    approvedReviews.length > 0 ? approvedReviews : defaultReviews;

  return (
    <Box sx={{ minHeight: "100vh", background: "#f4fbff", py: 2 }}>
      <Container maxWidth="xl">
        <Navbar />

        <Box
          component={motion.section}
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          sx={{
            minHeight: 430,
            background: "white",
            borderRadius: 4,
            boxShadow: "0 18px 35px rgba(26, 79, 122, 0.08)",
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" },
            alignItems: "center",
            p: { xs: 4, md: 7 },
            overflow: "hidden",
            position: "relative",
          }}
        >
          <Box sx={{ zIndex: 2, textAlign: { xs: "center", md: "left" } }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                justifyContent: { xs: "center", md: "flex-start" },
              }}
            >
              <AccessTimeIcon sx={{ fontSize: 65, color: "#10A37F" }} />
              <Typography variant="h2" fontWeight="900" color="#145DA0">
                MidTime
              </Typography>
            </Box>

            <Typography variant="h5" fontWeight="900" color="#10A37F" mt={1}>
              Your medicine schedule on time
            </Typography>

            <Typography
              sx={{
                maxWidth: 500,
                mt: 2,
                color: "#263b4e",
                fontSize: 18,
                lineHeight: 1.8,
                mx: { xs: "auto", md: 0 },
              }}
            >
              MidTime helps you organize medicine appointments, track daily
              doses, and manage your health routine easily.
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 2,
                mt: 3,
                justifyContent: { xs: "center", md: "flex-start" },
              }}
            >
              <Button
                component={Link}
                to="/register"
                variant="contained"
                color="secondary"
                sx={{ px: 4, py: 1.2, textTransform: "none", fontWeight: 800 }}
              >
                Create Account
              </Button>

              <Button
                component={Link}
                to="/login"
                variant="outlined"
                sx={{ px: 4, py: 1.2, textTransform: "none", fontWeight: 800 }}
              >
                Login
              </Button>
            </Box>
          </Box>

          <Box
            sx={{
              width: { xs: 260, md: 340 },
              height: { xs: 220, md: 270 },
              background: "linear-gradient(145deg, #effbff, #dff3ff)",
              borderRadius: 8,
              mx: "auto",
              mt: { xs: 4, md: 0 },
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MedicationIcon sx={{ fontSize: 155, color: "#10A37F" }} />
            <AccessTimeIcon
              sx={{
                position: "absolute",
                left: -30,
                bottom: 20,
                fontSize: 90,
                color: "#145DA0",
                background: "white",
                borderRadius: "50%",
                p: 1.2,
                boxShadow: "0 10px 25px rgba(20, 93, 160, 0.15)",
              }}
            />
          </Box>
        </Box>

        <Grid
          container
          spacing={2}
          sx={{
            mt: -4,
            px: { xs: 0, md: 5 },
            position: "relative",
            zIndex: 5,
          }}
        >
          {features.map((item, index) => (
            <Grid item xs={12} sm={6} md={3} key={item.title}>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
              >
                <FeatureCard {...item} />
              </motion.div>
            </Grid>
          ))}
        </Grid>

        <Box
          sx={{
            background: "white",
            borderRadius: 4,
            p: 5,
            mt: 4,
            boxShadow: "0 14px 30px rgba(26, 79, 122, 0.08)",
          }}
        >
          <Typography variant="h4" fontWeight="900" mb={2}>
            About MidTime
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ lineHeight: 1.9, fontSize: 17 }}
          >
            MidTime is a React web application designed to help users organize
            medicine schedules, add medicines, track doses, and view daily
            medicine appointments in a clean and simple dashboard.
          </Typography>
        </Box>

        <Box
          sx={{
            background: "white",
            borderRadius: 4,
            p: 5,
            mt: 4,
            boxShadow: "0 14px 30px rgba(26, 79, 122, 0.08)",
          }}
        >
          <Typography variant="h4" fontWeight="900" mb={1}>
            User Reviews
          </Typography>

          <Typography color="text.secondary" mb={3}>
            Approved feedback from MidTime users.
          </Typography>

          <Grid container spacing={3}>
            {reviewsToShow.map((review, index) => (
              <Grid item xs={12} md={4} key={index}>
                <ReviewCard name={review.name} text={review.text} />
              </Grid>
            ))}
          </Grid>
        </Box>

        <Footer />
      </Container>
    </Box>
  );
}

export default Home;