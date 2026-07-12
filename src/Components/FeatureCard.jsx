import { Card, Typography, Box } from "@mui/material";

function FeatureCard({ icon, title, text }) {
  return (
    <Card
      sx={{
        minHeight: 125,
        borderRadius: 4,
        p: 2.5,
        textAlign: "center",
        boxShadow: "0 14px 30px rgba(26, 79, 122, 0.11)",
        border: "1px solid #edf3f8",
      }}
    >
      <Box
        sx={{
          width: 48,
          height: 48,
          background: "#e9fbf5",
          color: "#10A37F",
          borderRadius: 3,
          mx: "auto",
          mb: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </Box>

      <Typography fontWeight="900" color="#173b61">
        {title}
      </Typography>

      <Typography color="text.secondary" fontSize={13} mt={1}>
        {text}
      </Typography>
    </Card>
  );
}

export default FeatureCard;