import { Card, Typography, Box } from "@mui/material";

function StatCard({ title, value, icon, color = "#145DA0" }) {
  return (
    <Card
      sx={{
        p: 2.5,
        borderRadius: 4,
        boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
        border: "1px solid #edf3f8",
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box>
          <Typography color="text.secondary" fontSize={14} fontWeight="700">
            {title}
          </Typography>
          <Typography variant="h4" fontWeight="900" color="#173b61">
            {value}
          </Typography>
        </Box>

        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: 3,
            background: `${color}15`,
            color,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {icon}
        </Box>
      </Box>
    </Card>
  );
}

export default StatCard;