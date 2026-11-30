import {
  Box,
  Container,
  Typography,
  Stack,
  Divider,
} from "@mui/material";

import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import MedicationRoundedIcon from "@mui/icons-material/MedicationRounded";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: { xs: 5, md: 7 },

        // Supervisor request:
        // Footer without rounded corners
        borderRadius: 0,

        bgcolor: "#0B3C6F",
        color: "#FFFFFF",

        borderTop: "1px solid rgba(255,255,255,0.10)",
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            py: {
              xs: 4,
              md: 5,
            },

            display: "flex",

            flexDirection: {
              xs: "column",
              md: "row",
            },

            justifyContent: "space-between",

            alignItems: {
              xs: "flex-start",
              md: "center",
            },

            gap: {
              xs: 3,
              md: 5,
            },
          }}
        >
          {/* Brand */}
          <Box>
            <Stack
              direction="row"
              spacing={1.3}
              alignItems="center"
              sx={{ mb: 1.5 }}
            >
              <Box
                sx={{
                  width: 42,
                  height: 42,

                  borderRadius: 2,

                  bgcolor: "rgba(255,255,255,0.12)",

                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AccessTimeRoundedIcon
                  sx={{
                    fontSize: 26,
                  }}
                />
              </Box>

              <Typography
                sx={{
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                MidTime
              </Typography>
            </Stack>

            <Typography
              sx={{
                maxWidth: 430,

                fontSize: {
                  xs: 13,
                  sm: 14,
                },

                lineHeight: 1.7,

                color: "rgba(255,255,255,0.72)",
              }}
            >
              A simple and reliable way to organize your medicine
              schedule and stay on track with every dose.
            </Typography>
          </Box>

          {/* Message */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,

              px: {
                xs: 0,
                md: 2,
              },
            }}
          >
            <MedicationRoundedIcon
              sx={{
                color: "#5ED6B5",
              }}
            />

            <Box>
              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 700,
                  mb: 0.3,
                }}
              >
                Stay on schedule
              </Typography>

              <Typography
                sx={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.65)",
                }}
              >
                Your medicine schedule, always on time.
              </Typography>
            </Box>
          </Box>
        </Box>

        <Divider
          sx={{
            borderColor: "rgba(255,255,255,0.10)",
          }}
        />

        {/* Bottom */}
        <Box
          sx={{
            py: 2.5,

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

            gap: 1,
          }}
        >
          <Typography
            sx={{
              fontSize: 13,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            © 2026 MidTime. All rights reserved.
          </Typography>

          <Typography
            sx={{
              fontSize: 13,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            Medication Schedule Organizer
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;