import {
  Box,
  Button,
  Card,
  Chip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import MedicationRoundedIcon from "@mui/icons-material/MedicationRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

function MedicineTable({ medicines, onDelete }) {
  const getMedicineTimes = (medicine) => {
    return medicine.times || [medicine.time];
  };

  return (
    <Card
      sx={{
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: {
            xs: 2,
            sm: 2.5,
          },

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

          gap: 1.5,

          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 800,
              color: "text.primary",
            }}
          >
            All Medicines
          </Typography>

          <Typography
            sx={{
              mt: 0.3,
              fontSize: 13,
              color: "text.secondary",
            }}
          >
            View and manage medicines added by all users.
          </Typography>
        </Box>

        <Chip
          icon={<MedicationRoundedIcon />}
          label={`${medicines.length} Medicines`}
          color="primary"
          variant="outlined"
          size="small"
        />
      </Box>

      {/* Responsive Table */}
      <Box
        sx={{
          width: "100%",
          overflowX: "auto",
        }}
      >
        <Table
          sx={{
            minWidth: 1200,

            "& .MuiTableCell-root": {
              px: {
                xs: 1.5,
                sm: 2,
              },

              py: 1.7,

              whiteSpace: "nowrap",
            },
          }}
        >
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
              <TableCell align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {medicines.map((medicine) => {
              const status =
                medicine.status || "Not Taken";

              const medicineTimes =
                getMedicineTimes(medicine)
                  .filter(Boolean)
                  .join(" / ");

              return (
                <TableRow
                  key={medicine.id}
                  hover
                  sx={{
                    "&:last-child td": {
                      borderBottom: 0,
                    },
                  }}
                >
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: "text.primary",
                      }}
                    >
                      {medicine.name || "-"}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Box>
                      <Typography
                        sx={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: "text.primary",
                        }}
                      >
                        {medicine.userName || "Unknown"}
                      </Typography>

                      <Typography
                        sx={{
                          mt: 0.2,
                          fontSize: 12,
                          color: "text.secondary",
                        }}
                      >
                        {medicine.userEmail || "No email"}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13.5,
                      }}
                    >
                      {medicine.dosage || "-"}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13.5,
                        fontWeight: 600,
                      }}
                    >
                      {medicineTimes || "-"}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13.5,
                      }}
                    >
                      {medicine.frequency || "-"}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13.5,
                      }}
                    >
                      {medicine.startDate || "-"}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13.5,
                      }}
                    >
                      {medicine.endDate || "-"}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={status}
                      color={
                        status === "Taken"
                          ? "success"
                          : "warning"
                      }
                      size="small"
                    />
                  </TableCell>

                  <TableCell align="right">
                    <Stack
                      direction="row"
                      justifyContent="flex-end"
                    >
                      <Button
                        size="small"
                        color="error"
                        variant="outlined"
                        startIcon={
                          <DeleteOutlineRoundedIcon />
                        }
                        onClick={() =>
                          onDelete(medicine.id)
                        }
                      >
                        Delete
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Box>
    </Card>
  );
}

export default MedicineTable;