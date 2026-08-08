import { useState } from "react";

import {
  Box,
  Button,
  Card,
  Container,
  MenuItem,
  TextField,
  Typography,
  Snackbar,
  Alert,
  Stack,
  Divider,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import Sidebar from "../../Components/common/Sidebar";

import MedicationRoundedIcon from "@mui/icons-material/MedicationRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import NotesRoundedIcon from "@mui/icons-material/NotesRounded";
import MedicalServicesRoundedIcon from "@mui/icons-material/MedicalServicesRounded";

import { motion } from "framer-motion";
import { useUser } from "../../Context/UserContext";

function AddMedicine() {
  const navigate = useNavigate();
  const { currentUser } = useUser();

  const [medicine, setMedicine] = useState({
    name: "",
    dosage: "",
    times: [""],
    frequency: "Once a day",
    startDate: "",
    endDate: "",
    notes: "",
    status: "Not Taken",
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showMessage = (message, severity = "success") => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };

  const getTimesCount = (frequency) => {
    if (frequency === "Once a day") return 1;
    if (frequency === "Twice a day") return 2;
    if (frequency === "Three times a day") return 3;

    return 1;
  };

  const handleChange = (e) => {
    setMedicine({
      ...medicine,
      [e.target.name]: e.target.value,
    });
  };

  const handleFrequencyChange = (e) => {
    const selectedFrequency = e.target.value;
    const count = getTimesCount(selectedFrequency);

    setMedicine({
      ...medicine,
      frequency: selectedFrequency,

      times: Array.from(
        { length: count },
        (_, index) => medicine.times[index] || ""
      ),
    });
  };

  const handleTimeChange = (index, value) => {
    const updatedTimes = [...medicine.times];

    updatedTimes[index] = value;

    setMedicine({
      ...medicine,
      times: updatedTimes,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!currentUser) {
      showMessage("Please login first", "error");
      return;
    }

    const savedMedicines =
      JSON.parse(localStorage.getItem("medicines")) || [];

    if (
      medicine.endDate &&
      medicine.startDate &&
      medicine.endDate < medicine.startDate
    ) {
      showMessage(
        "End Date cannot be before Start Date",
        "error"
      );

      return;
    }

    const hasEmptyTime = medicine.times.some(
      (time) => time === ""
    );

    if (hasEmptyTime) {
      showMessage(
        "Please fill all medicine times",
        "error"
      );

      return;
    }

    const isDuplicate = savedMedicines.some(
      (item) =>
        item.userId === currentUser.id &&
        item.name.toLowerCase() ===
          medicine.name.toLowerCase() &&
        (item.times || [item.time]).some((time) =>
          medicine.times.includes(time)
        )
    );

    if (isDuplicate) {
      showMessage(
        "This medicine already exists at one of these times.",
        "error"
      );

      return;
    }

    const newMedicine = {
      ...medicine,

      id: Date.now(),

      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,

      time: medicine.times[0],

      status: "Not Taken",
    };

    localStorage.setItem(
      "medicines",
      JSON.stringify([
        ...savedMedicines,
        newMedicine,
      ])
    );

    showMessage(
      "Medicine added successfully",
      "success"
    );

    setTimeout(() => {
      navigate("/dashboard");
    }, 900);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",

        bgcolor: "background.default",

        p: {
          xs: 1.5,
          sm: 2,
        },
      }}
    >
      <Container maxWidth="xl" disableGutters>
        <Box
          sx={{
            display: "flex",

            gap: {
              md: 3,
            },

            alignItems: "flex-start",
          }}
        >
          <Sidebar />

          <Box
            component="main"
            sx={{
              flex: 1,
              minWidth: 0,

              pt: {
                xs: 7,
                md: 0,
              },
            }}
          >
            {/* Header */}

            <Card
              sx={{
                p: {
                  xs: 2.5,
                  sm: 3,
                },

                mb: 3,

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

                gap: 2,
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: {
                      xs: 24,
                      sm: 28,
                    },

                    fontWeight: 800,
                    color: "text.primary",
                  }}
                >
                  Add Medicine
                </Typography>

                <Typography
                  sx={{
                    mt: 0.5,

                    fontSize: 14,

                    color: "text.secondary",
                  }}
                >
                  Add a medicine and create your daily
                  dose schedule.
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 52,
                  height: 52,

                  borderRadius: 2,

                  bgcolor: "secondary.light",
                  color: "secondary.main",

                  display: {
                    xs: "none",
                    sm: "flex",
                  },

                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <MedicationRoundedIcon
                  sx={{
                    fontSize: 27,
                  }}
                />
              </Box>
            </Card>

            {/* Content */}

            <Box
              sx={{
                display: "grid",

                gridTemplateColumns: {
                  xs: "1fr",
                  lg: "300px minmax(0, 1fr)",
                },

                gap: 3,

                alignItems: "start",
              }}
            >
              {/* Information Card */}

              <Card
                sx={{
                  p: {
                    xs: 2.5,
                    sm: 3,
                  },
                }}
              >
                <Box
                  sx={{
                    width: 50,
                    height: 50,

                    borderRadius: 2,

                    bgcolor: "primary.light",
                    color: "primary.main",

                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",

                    mb: 2,
                  }}
                >
                  <MedicalServicesRoundedIcon />
                </Box>

                <Typography
                  sx={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: "text.primary",
                  }}
                >
                  Medicine Schedule
                </Typography>

                <Typography
                  sx={{
                    mt: 1,

                    fontSize: 13.5,
                    lineHeight: 1.7,

                    color: "text.secondary",
                  }}
                >
                  Enter your medicine details and select
                  the correct dose times. MidTime will
                  organize the medicine in your daily
                  schedule.
                </Typography>

                <Divider sx={{ my: 2.5 }} />

                <Stack spacing={2}>
                  <Box
                    sx={{
                      display: "flex",
                      gap: 1.3,
                    }}
                  >
                    <AccessTimeRoundedIcon
                      sx={{
                        fontSize: 21,
                        color: "secondary.main",
                      }}
                    />

                    <Box>
                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: 700,
                        }}
                      >
                        Dose Times
                      </Typography>

                      <Typography
                        sx={{
                          mt: 0.3,
                          fontSize: 12,
                          color: "text.secondary",
                        }}
                      >
                        Choose the exact time for each
                        dose.
                      </Typography>
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      gap: 1.3,
                    }}
                  >
                    <CalendarMonthRoundedIcon
                      sx={{
                        fontSize: 21,
                        color: "warning.main",
                      }}
                    />

                    <Box>
                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: 700,
                        }}
                      >
                        Treatment Period
                      </Typography>

                      <Typography
                        sx={{
                          mt: 0.3,
                          fontSize: 12,
                          color: "text.secondary",
                        }}
                      >
                        Select the start and end date of
                        your treatment.
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </Card>

              {/* Form */}

              <Card
                component={motion.div}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.4,
                }}
                sx={{
                  p: {
                    xs: 2.5,
                    sm: 3,
                    md: 4,
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: "text.primary",
                  }}
                >
                  Medicine Details
                </Typography>

                <Typography
                  sx={{
                    mt: 0.4,
                    mb: 3,

                    fontSize: 13,
                    color: "text.secondary",
                  }}
                >
                  Fill in the information below to add
                  the medicine.
                </Typography>

                <Box
                  component="form"
                  onSubmit={handleSubmit}
                >
                  <Stack spacing={2.5}>
                    {/* Basic Information */}

                    <Box
                      sx={{
                        display: "grid",

                        gridTemplateColumns: {
                          xs: "1fr",
                          sm: "1fr 1fr",
                        },

                        gap: 2,
                      }}
                    >
                      <TextField
                        label="Medicine Name"
                        name="name"
                        value={medicine.name}
                        onChange={handleChange}
                        fullWidth
                        required
                      />

                      <TextField
                        label="Dosage"
                        name="dosage"
                        value={medicine.dosage}
                        onChange={handleChange}
                        fullWidth
                        required
                      />
                    </Box>

                    <Divider>
                      <Typography
                        sx={{
                          px: 1,

                          fontSize: 12,
                          fontWeight: 600,

                          color: "text.secondary",
                        }}
                      >
                        Schedule
                      </Typography>
                    </Divider>

                    {/* Frequency */}

                    <Box
                      sx={{
                        display: "grid",

                        gridTemplateColumns: {
                          xs: "1fr",
                          md: "1fr 1fr",
                        },

                        gap: 2,
                        alignItems: "start",
                      }}
                    >
                      <TextField
                        label="Frequency"
                        name="frequency"
                        value={medicine.frequency}
                        onChange={
                          handleFrequencyChange
                        }
                        fullWidth
                        select
                        required
                      >
                        <MenuItem value="Once a day">
                          Once a day
                        </MenuItem>

                        <MenuItem value="Twice a day">
                          Twice a day
                        </MenuItem>

                        <MenuItem value="Three times a day">
                          Three times a day
                        </MenuItem>
                      </TextField>

                      <Stack spacing={1.5}>
                        {medicine.times.map(
                          (time, index) => (
                            <TextField
                              key={index}
                              label={`Dose Time ${
                                index + 1
                              }`}
                              type="time"
                              value={time}
                              onChange={(e) =>
                                handleTimeChange(
                                  index,
                                  e.target.value
                                )
                              }
                              fullWidth
                              required
                              InputLabelProps={{
                                shrink: true,
                              }}
                            />
                          )
                        )}
                      </Stack>
                    </Box>

                    <Divider>
                      <Typography
                        sx={{
                          px: 1,

                          fontSize: 12,
                          fontWeight: 600,

                          color: "text.secondary",
                        }}
                      >
                        Treatment Period
                      </Typography>
                    </Divider>

                    {/* Dates */}

                    <Box
                      sx={{
                        display: "grid",

                        gridTemplateColumns: {
                          xs: "1fr",
                          sm: "1fr 1fr",
                        },

                        gap: 2,
                      }}
                    >
                      <TextField
                        label="Start Date"
                        name="startDate"
                        type="date"
                        value={medicine.startDate}
                        onChange={handleChange}
                        fullWidth
                        required
                        InputLabelProps={{
                          shrink: true,
                        }}
                      />

                      <TextField
                        label="End Date"
                        name="endDate"
                        type="date"
                        value={medicine.endDate}
                        onChange={handleChange}
                        fullWidth
                        required
                        InputLabelProps={{
                          shrink: true,
                        }}
                      />
                    </Box>

                    {/* Notes */}

                    <TextField
                      label="Notes"
                      name="notes"
                      value={medicine.notes}
                      onChange={handleChange}
                      fullWidth
                      multiline
                      rows={4}
                      placeholder="Add any instructions or notes..."
                      InputProps={{
                        startAdornment: (
                          <NotesRoundedIcon
                            sx={{
                              mr: 1,
                              mt: 1.2,

                              alignSelf: "flex-start",

                              color: "text.secondary",
                            }}
                          />
                        ),
                      }}
                    />

                    {/* Submit */}

                    <Box
                      sx={{
                        display: "flex",

                        justifyContent: "flex-end",

                        pt: 0.5,
                      }}
                    >
                      <Button
                        type="submit"
                        variant="contained"
                        color="secondary"
                        startIcon={<AddRoundedIcon />}
                        sx={{
                          width: {
                            xs: "100%",
                            sm: "auto",
                          },

                          px: 3,
                          py: 1.2,
                        }}
                      >
                        Add Medicine
                      </Button>
                    </Box>
                  </Stack>
                </Box>
              </Card>
            </Box>
          </Box>
        </Box>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() =>
          setSnackbar({
            ...snackbar,
            open: false,
          })
        }
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          onClose={() =>
            setSnackbar({
              ...snackbar,
              open: false,
            })
          }
          sx={{
            width: "100%",
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default AddMedicine;


//done