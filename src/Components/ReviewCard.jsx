import { Card, Typography, Rating, Box } from "@mui/material";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";

function ReviewCard({ name, text }) {
  return (
    <Card
      sx={{
        minHeight: 190,
        borderRadius: 5,
        p: 3.5,
        textAlign: "left",
        boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
        border: "1px solid #edf3f8",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Box>
        <FormatQuoteIcon sx={{ color: "#10A37F", fontSize: 34, mb: 1 }} />

        <Typography
          color="#173b61"
          sx={{
            fontSize: 16,
            lineHeight: 1.8,
            minHeight: 58,
          }}
        >
          {text}
        </Typography>
      </Box>

      <Box>
        <Typography fontWeight="900" color="#145DA0" mt={2}>
          {name}
        </Typography>

        <Rating value={5} readOnly size="small" sx={{ mt: 0.5 }} />
      </Box>
    </Card>
  );
}

export default ReviewCard;