import {
  Card,
  Typography,
  Box,
  Button,
  Chip,
  Stack,
  Divider,
} from "@mui/material";

import MedicationRoundedIcon from "@mui/icons-material/MedicationRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import NotesRoundedIcon from "@mui/icons-material/NotesRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import UndoRoundedIcon from "@mui/icons-material/UndoRounded";

function MedicineCard({ medicine, onDelete, onTaken, onEdit }) {
  const medicineTimes = medicine.times || [medicine.time];

  const isTaken = medicine.status === "Taken";

  return (
    <Card
      sx={{
        height: "100%",
        p: {
          xs: 2,
          sm: 2.5,
        },

        position: "relative",

        display: "flex",
        flexDirection: "column",

        border: "1px solid",
        borderColor: "divider",

        transition: "0.2s ease",

        "&:hover": {
          transform: {
            xs: "none",
            md: "translateY(-4px)",
          },
          boxShadow: "0 12px 28px rgba(20, 93, 160, 0.10)",
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 2,
          mb: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.3,
            minWidth: 0,
          }}
        >
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: 2,

              bgcolor: "primary.light",
              color: "primary.main",

              display: "flex",
              alignItems: "center",
              justifyContent: "center",

              flexShrink: 0,
            }}
          >
            <MedicationRoundedIcon />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: 17,
                fontWeight: 800,
                color: "text.primary",

                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {medicine.name}
            </Typography>

            <Typography
              sx={{
                fontSize: 13,
                color: "text.secondary",
                mt: 0.3,
              }}
            >
              {medicine.dosage}
            </Typography>
          </Box>
        </Box>

        <Chip
          label={medicine.status}
          size="small"
          color={isTaken ? "success" : "warning"}
          sx={{
            fontWeight: 700,
            flexShrink: 0,
          }}
        />
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Medicine Details */}
      <Stack spacing={1.4} sx={{ flex: 1 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            gap: 1.2,
          }}
        >
          <AccessTimeRoundedIcon
            sx={{
              fontSize: 20,
              color: "primary.main",
              mt: 0.1,
            }}
          />

          <Box>
            <Typography
              sx={{
                fontSize: 12,
                color: "text.secondary",
                mb: 0.3,
              }}
            >
              Dose Times
            </Typography>

            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 700,
                color: "text.primary",
              }}
            >
              {medicineTimes.filter(Boolean).join(" / ") || "-"}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            gap: 1.2,
          }}
        >
          <MedicationRoundedIcon
            sx={{
              fontSize: 20,
              color: "secondary.main",
              mt: 0.1,
            }}
          />

          <Box>
            <Typography
              sx={{
                fontSize: 12,
                color: "text.secondary",
                mb: 0.3,
              }}
            >
              Frequency
            </Typography>

            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {medicine.frequency || "-"}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            gap: 1.2,
          }}
        >
          <CalendarMonthRoundedIcon
            sx={{
              fontSize: 20,
              color: "warning.main",
              mt: 0.1,
            }}
          />

          <Box>
            <Typography
              sx={{
                fontSize: 12,
                color: "text.secondary",
                mb: 0.3,
              }}
            >
              Duration
            </Typography>

            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {medicine.startDate || "-"} → {medicine.endDate || "-"}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            gap: 1.2,
          }}
        >
          <NotesRoundedIcon
            sx={{
              fontSize: 20,
              color: "text.secondary",
              mt: 0.1,
            }}
          />

          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: 12,
                color: "text.secondary",
                mb: 0.3,
              }}
            >
              Notes
            </Typography>

            <Typography
              sx={{
                fontSize: 14,
                color: "text.primary",
                lineHeight: 1.6,

                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {medicine.notes || "No notes"}
            </Typography>
          </Box>
        </Box>
      </Stack>

      <Divider sx={{ my: 2 }} />

      {/* Actions */}
      <Box
        sx={{
          display: "grid",

          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(3, 1fr)",
          },

          gap: 1,
        }}
      >
        <Button
          size="small"
          variant="outlined"
          startIcon={<EditRoundedIcon />}
          onClick={() => onEdit(medicine)}
        >
          Edit
        </Button>

        <Button
          size="small"
          color="error"
          variant="outlined"
          startIcon={<DeleteOutlineRoundedIcon />}
          onClick={() => onDelete(medicine.id)}
        >
          Delete
        </Button>

        <Button
          size="small"
          color={isTaken ? "warning" : "secondary"}
          variant="contained"
          startIcon={
            isTaken ? (
              <UndoRoundedIcon />
            ) : (
              <CheckCircleOutlineRoundedIcon />
            )
          }
          onClick={() => onTaken(medicine.id)}
        >
          {isTaken ? "Undo" : "Taken"}
        </Button>
      </Box>
    </Card>
  );
}

export default MedicineCard;

// done