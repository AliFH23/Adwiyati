import {
  Box,
  Card,
  Typography,
} from "@mui/material";

function StatCard({
  title,
  value,
  icon,
  color = "#145DA0",
}) {
  return (
    <Card
      sx={{
        height: "100%",
        minHeight: 125,

        p: {
          xs: 2,
          sm: 2.5,
        },

        display: "flex",
        alignItems: "center",

        transition:
          "transform 0.25s ease, box-shadow 0.25s ease",

        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow:
            "0 14px 30px rgba(20, 93, 160, 0.10)",
        },
      }}
    >
      <Box
        sx={{
          width: "100%",

          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",

          gap: 2,
        }}
      >
        {/* Information */}
        <Box
          sx={{
            minWidth: 0,
          }}
        >
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 600,
              color: "text.secondary",

              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {title}
          </Typography>

          <Typography
            sx={{
              mt: 0.7,

              fontSize: {
                xs: 26,
                sm: 30,
              },

              lineHeight: 1.2,
              fontWeight: 800,

              color: "text.primary",
            }}
          >
            {value}
          </Typography>
        </Box>

        {/* Icon */}
        <Box
          sx={{
            width: 46,
            height: 46,

            flexShrink: 0,

            borderRadius: 2,

            backgroundColor: `${color}14`,
            color,

            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            "& svg": {
              fontSize: 24,
            },
          }}
        >
          {icon}
        </Box>
      </Box>
    </Card>
  );
}

export default StatCard;