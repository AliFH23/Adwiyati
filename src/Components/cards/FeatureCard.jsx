import {
  Box,
  Card,
  Typography,
} from "@mui/material";

function FeatureCard({ icon, title, text }) {
  return (
    <Card
      sx={{
        height: "100%",
        minHeight: 175,

        p: {
          xs: 2.5,
          sm: 3,
        },

        textAlign: "center",

        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",

        transition: "transform 0.25s ease, box-shadow 0.25s ease",

        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 16px 35px rgba(26, 79, 122, 0.12)",
        },
      }}
    >
      {/* Icon */}
      <Box
        sx={{
          width: 54,
          height: 54,

          mb: 2,

          bgcolor: "secondary.light",
          color: "secondary.main",

          borderRadius: 2.5,

          display: "flex",
          alignItems: "center",
          justifyContent: "center",

          "& svg": {
            fontSize: 28,
          },
        }}
      >
        {icon}
      </Box>

      {/* Title */}
      <Typography
        sx={{
          fontSize: 16,
          fontWeight: 800,
          color: "text.primary",
        }}
      >
        {title}
      </Typography>

      {/* Description */}
      <Typography
        sx={{
          mt: 0.8,

          maxWidth: 230,

          fontSize: 13.5,
          lineHeight: 1.65,

          color: "text.secondary",
        }}
      >
        {text}
      </Typography>
    </Card>
  );
}

export default FeatureCard;