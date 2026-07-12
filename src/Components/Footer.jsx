import { Box, Typography } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

function Footer() {
  return (
    <Box
      sx={{
        mt: 4,
        background: "linear-gradient(135deg, #145DA0, #0f4c81)",
        color: "white",
        borderRadius: 4,
        p: 4,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 2,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <AccessTimeIcon sx={{ fontSize: 40 }} />
        <Box>
          <Typography variant="h5" fontWeight="900">
            MidTime
          </Typography>
          <Typography fontSize={13} sx={{ opacity: 0.9 }}>
            Your medicine schedule on time
          </Typography>
        </Box>
      </Box>

      <Typography fontSize={14} sx={{ opacity: 0.9 }}>
        Medication schedule organizer © 2026
      </Typography>
    </Box>
  );
}

export default Footer;