import {
  Box,
  Card,
  Rating,
  Typography,
} from "@mui/material";

import FormatQuoteRoundedIcon from "@mui/icons-material/FormatQuoteRounded";

function ReviewCard({ name, text }) {
  return (
    <Card
      sx={{
        height: "100%",
        minHeight: 210,

        p: {
          xs: 2.5,
          sm: 3,
        },

        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",

        transition: "transform 0.25s ease, box-shadow 0.25s ease",

        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 14px 30px rgba(20, 93, 160, 0.10)",
        },
      }}
    >
      <Box>
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: 2,
            bgcolor: "secondary.light",
            color: "secondary.main",

            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            mb: 2,
          }}
        >
          <FormatQuoteRoundedIcon
            sx={{
              fontSize: 24,
            }}
          />
        </Box>

        <Typography
          sx={{
            fontSize: 15,
            lineHeight: 1.8,
            color: "text.primary",
          }}
        >
          {text}
        </Typography>
      </Box>

      <Box sx={{ mt: 3 }}>
        <Typography
          sx={{
            fontSize: 14,
            fontWeight: 800,
            color: "primary.main",
          }}
        >
          {name}
        </Typography>

        <Rating
          value={5}
          readOnly
          size="small"
          sx={{
            mt: 0.5,
          }}
        />
      </Box>
    </Card>
  );
}

export default ReviewCard;