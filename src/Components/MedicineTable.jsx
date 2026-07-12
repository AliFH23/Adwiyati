import {
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Chip,
  Typography,
  Box,
} from "@mui/material";

function MedicineTable({ medicines, onDelete }) {
  const getMedicineTimes = (medicine) => {
    return medicine.times || [medicine.time];
  };

  return (
    <Card
      sx={{
        borderRadius: 4,
        p: 3,
        boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
        overflowX: "auto",
      }}
    >
      <Typography variant="h6" fontWeight="900" mb={2}>
        All Medicines Management
      </Typography>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Medicine</TableCell>
            <TableCell>User</TableCell>
            <TableCell>Dosage</TableCell>
            <TableCell>Times</TableCell>
            <TableCell>Frequency</TableCell>
            <TableCell>Start Date</TableCell>
            <TableCell>End Date</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {medicines.map((medicine) => (
            <TableRow key={medicine.id}>
              <TableCell>{medicine.name}</TableCell>

              <TableCell>
                <Box>
                  <Typography fontWeight="700" fontSize={14}>
                    {medicine.userName || "Unknown"}
                  </Typography>
                  <Typography fontSize={12} color="text.secondary">
                    {medicine.userEmail || "No email"}
                  </Typography>
                </Box>
              </TableCell>

              <TableCell>{medicine.dosage}</TableCell>

              <TableCell>
                {getMedicineTimes(medicine).join(" / ")}
              </TableCell>

              <TableCell>{medicine.frequency}</TableCell>

              <TableCell>{medicine.startDate || "-"}</TableCell>

              <TableCell>{medicine.endDate || "-"}</TableCell>

              <TableCell>
                <Chip
                  label={medicine.status}
                  color={medicine.status === "Taken" ? "success" : "warning"}
                  size="small"
                />
              </TableCell>

              <TableCell>
                <Button
                  size="small"
                  color="error"
                  onClick={() => onDelete(medicine.id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}

export default MedicineTable;