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
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import { motion } from "framer-motion";
import { useUser } from "../Context/UserContext";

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

    const savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];

    if (
      medicine.endDate &&
      medicine.startDate &&
      medicine.endDate < medicine.startDate
    ) {
      showMessage("End Date cannot be before Start Date", "error");
      return;
    }

    const hasEmptyTime = medicine.times.some((time) => time === "");

    if (hasEmptyTime) {
      showMessage("Please fill all medicine times", "error");
      return;
    }

    const isDuplicate = savedMedicines.some(
      (item) =>
        item.userId === currentUser.id &&
        item.name.toLowerCase() === medicine.name.toLowerCase() &&
        (item.times || [item.time]).some((time) =>
          medicine.times.includes(time)
        )
    );

    if (isDuplicate) {
      showMessage("This medicine already exists at one of these times.", "error");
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
      JSON.stringify([...savedMedicines, newMedicine])
    );

    showMessage("Medicine added successfully", "success");

    setTimeout(() => {
      navigate("/dashboard");
    }, 900);
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "#f4fbff", p: 2 }}>
      <Container maxWidth="xl">
        <Box sx={{ display: "flex", gap: 3 }}>
          <Sidebar />

          <Box sx={{ flex: 1 }}>
            <Card
              component={motion.div}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              sx={{
                maxWidth: 760,
                mx: "auto",
                mt: 5,
                p: { xs: 3, md: 5 },
                borderRadius: 6,
                boxShadow: "0 18px 35px rgba(26, 79, 122, 0.12)",
              }}
            >
              <Typography
                variant="h4"
                fontWeight="900"
                color="#145DA0"
                mb={3}
              >
                Add Medicine
              </Typography>

              <Box component="form" onSubmit={handleSubmit}>
                <TextField
                  label="Medicine Name"
                  name="name"
                  value={medicine.name}
                  onChange={handleChange}
                  fullWidth
                  margin="normal"
                  required
                />

                <TextField
                  label="Dosage"
                  name="dosage"
                  value={medicine.dosage}
                  onChange={handleChange}
                  fullWidth
                  margin="normal"
                  required
                />

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                    gap: 2,
                    mt: 2,
                  }}
                >
                  <Box>
                    <Typography fontWeight="700" color="#173b61" mb={1}>
                      Frequency
                    </Typography>

                    <TextField
                      name="frequency"
                      value={medicine.frequency}
                      onChange={handleFrequencyChange}
                      fullWidth
                      select
                      required
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 3,
                        },
                      }}
                    >
                      <MenuItem value="Once a day">Once a day</MenuItem>
                      <MenuItem value="Twice a day">Twice a day</MenuItem>
                      <MenuItem value="Three times a day">
                        Three times a day
                      </MenuItem>
                    </TextField>
                  </Box>

                  <Box>
                    <Typography fontWeight="700" color="#173b61" mb={1}>
                      Dose Times
                    </Typography>

                    <Box sx={{ display: "grid", gap: 1 }}>
                      {medicine.times.map((time, index) => (
                        <TextField
                          key={index}
                          label={`Time ${index + 1}`}
                          type="time"
                          value={time}
                          onChange={(e) =>
                            handleTimeChange(index, e.target.value)
                          }
                          fullWidth
                          required
                          InputLabelProps={{ shrink: true }}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 3,
                            },
                          }}
                        />
                      ))}
                    </Box>
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                    gap: 2,
                    mt: 2,
                  }}
                >
                  <Box>
                    <Typography fontWeight="700" color="#173b61" mb={1}>
                      Start Date
                    </Typography>

                    <TextField
                      name="startDate"
                      type="date"
                      value={medicine.startDate}
                      onChange={handleChange}
                      fullWidth
                      required
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 3,
                        },
                      }}
                    />
                  </Box>

                  <Box>
                    <Typography fontWeight="700" color="#173b61" mb={1}>
                      End Date
                    </Typography>

                    <TextField
                      name="endDate"
                      type="date"
                      value={medicine.endDate}
                      onChange={handleChange}
                      fullWidth
                      required
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 3,
                        },
                      }}
                    />
                  </Box>
                </Box>

                <TextField
                  label="Notes"
                  name="notes"
                  value={medicine.notes}
                  onChange={handleChange}
                  fullWidth
                  margin="normal"
                  multiline
                  rows={4}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                    },
                  }}
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  color="secondary"
                  sx={{
                    py: 1.5,
                    mt: 2,
                    borderRadius: 3,
                    textTransform: "none",
                    fontWeight: 900,
                    fontSize: 16,
                  }}
                >
                  Add Medicine
                </Button>
              </Box>
            </Card>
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
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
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
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default AddMedicine;