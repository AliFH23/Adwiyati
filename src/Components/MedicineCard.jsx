import { Card, Typography, Box, Button, Chip } from "@mui/material";

function MedicineCard({ medicine, onDelete, onTaken, onEdit }) {
  const medicineTimes = medicine.times || [medicine.time];

  return (
    <Card
      sx={{
        p: 2.5,
        borderRadius: 4,
        boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
        border: "1px solid #edf3f8",
        position: "relative",
      }}
    >
      <Chip
        label={medicine.status}
        size="small"
        color={medicine.status === "Taken" ? "success" : "warning"}
        sx={{ position: "absolute", top: 14, right: 14, fontWeight: 700 }}
      />

      <Typography variant="h6" fontWeight="900" color="#173b61">
        {medicine.name}
      </Typography>

      <Typography fontSize={14} mt={1}>
        Dosage: {medicine.dosage}
      </Typography>

      <Typography fontSize={14}>
        Times: {medicineTimes.join(" / ")}
      </Typography>

      <Typography fontSize={14}>
        Frequency: {medicine.frequency}
      </Typography>

      <Typography fontSize={14}>
        Start Date: {medicine.startDate}
      </Typography>

      <Typography fontSize={14}>
        End Date: {medicine.endDate}
      </Typography>

      <Typography fontSize={14}>
        Notes: {medicine.notes || "No notes"}
      </Typography>

      <Box sx={{ display: "flex", gap: 1, mt: 2, flexWrap: "wrap" }}>
        <Button
          size="small"
          variant="outlined"
          onClick={() => onEdit(medicine)}
        >
          Edit
        </Button>

        <Button
          size="small"
          color="error"
          variant="outlined"
          onClick={() => onDelete(medicine.id)}
        >
          Delete
        </Button>

        <Button
          size="small"
          color={medicine.status === "Taken" ? "warning" : "secondary"}
          variant="contained"
          sx={{ boxShadow: "none" }}
          onClick={() => onTaken(medicine.id)}
        >
          {medicine.status === "Taken" ? "Undo Taken" : "Mark as Taken"}
        </Button>
      </Box>
    </Card>
  );
}

export default MedicineCard;