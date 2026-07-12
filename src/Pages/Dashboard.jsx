import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  InputAdornment,
} from "@mui/material";
import { Link } from "react-router-dom";

import Sidebar from "../Components/Sidebar";
import MedicineCard from "../Components/MedicineCard";

import MedicationIcon from "@mui/icons-material/Medication";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";

import { useUser } from "../Context/UserContext";

function Dashboard() {
  const { currentUser } = useUser();

  const [medicines, setMedicines] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy, setSortBy] = useState("none");

  const [openEdit, setOpenEdit] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const getMedicineTimes = (medicine) => {
    return medicine.times || [medicine.time];
  };

  const getTimesCount = (frequency) => {
    if (frequency === "Once a day") return 1;
    if (frequency === "Twice a day") return 2;
    if (frequency === "Three times a day") return 3;
    return 1;
  };

  const getActiveMedicinesForCurrentUser = (allMedicines) => {
    const today = getTodayDate();

    return allMedicines.filter((medicine) => {
      const sameUser =
        medicine.userId === currentUser?.id ||
        medicine.userEmail === currentUser?.email;

      const activeByDate =
        (!medicine.startDate || medicine.startDate <= today) &&
        (!medicine.endDate || medicine.endDate >= today);

      return sameUser && activeByDate;
    });
  };

  const loadMedicines = () => {
  const savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];
  const today = getTodayDate();

  const resetMedicines = savedMedicines.map((medicine) => {
    if (!medicine.lastResetDate) {
      return {
        ...medicine,
        lastResetDate: today,
      };
    }

    if (medicine.lastResetDate !== today) {
      return {
        ...medicine,
        status: "Not Taken",
        lastResetDate: today,
      };
    }

    return medicine;
  });

  localStorage.setItem("medicines", JSON.stringify(resetMedicines));

  const activeMedicines = getActiveMedicinesForCurrentUser(resetMedicines);
  setMedicines(activeMedicines);
};

  useEffect(() => {
    if (currentUser) {
      loadMedicines();
    }
  }, [currentUser]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = now.toTimeString().slice(0, 5);
      const today = getTodayDate();

      medicines.forEach((medicine) => {
        const medicineTimes = getMedicineTimes(medicine);

        medicineTimes.forEach((time) => {
          const reminderKey = `reminder_${medicine.id}_${today}_${time}`;

          if (
            time === currentTime &&
            medicine.status !== "Taken" &&
            !localStorage.getItem(reminderKey)
          ) {
            alert(`Time to take your medicine: ${medicine.name}`);
            localStorage.setItem(reminderKey, "shown");
          }
        });
      });
    }, 10000);

    return () => clearInterval(interval);
  }, [medicines]);

  const updateStorage = (updatedAllMedicines) => {
    localStorage.setItem("medicines", JSON.stringify(updatedAllMedicines));

    const activeMedicines =
      getActiveMedicinesForCurrentUser(updatedAllMedicines);

    setMedicines(activeMedicines);
  };

  const handleDelete = (id) => {
    const allMedicines = JSON.parse(localStorage.getItem("medicines")) || [];

    const updatedAllMedicines = allMedicines.filter(
      (medicine) => medicine.id !== id
    );

    updateStorage(updatedAllMedicines);
  };

  const handleTaken = (id) => {
    const allMedicines = JSON.parse(localStorage.getItem("medicines")) || [];

    const updatedAllMedicines = allMedicines.map((medicine) =>
      medicine.id === id
        ? {
            ...medicine,
            status: medicine.status === "Taken" ? "Not Taken" : "Taken",
          }
        : medicine
    );

    updateStorage(updatedAllMedicines);
  };

  const handleEditOpen = (medicine) => {
    setSelectedMedicine({
      ...medicine,
      times: medicine.times || [medicine.time],
    });
    setOpenEdit(true);
  };

  const handleEditClose = () => {
    setOpenEdit(false);
    setSelectedMedicine(null);
  };

  const handleEditChange = (e) => {
    setSelectedMedicine({
      ...selectedMedicine,
      [e.target.name]: e.target.value,
    });
  };

  const handleEditFrequencyChange = (e) => {
    const selectedFrequency = e.target.value;
    const count = getTimesCount(selectedFrequency);
    const currentTimes = selectedMedicine.times || [selectedMedicine.time];

    setSelectedMedicine({
      ...selectedMedicine,
      frequency: selectedFrequency,
      times: Array.from(
        { length: count },
        (_, index) => currentTimes[index] || ""
      ),
      time: currentTimes[0] || "",
    });
  };

  const handleEditTimeChange = (index, value) => {
    const updatedTimes = [...(selectedMedicine.times || [])];
    updatedTimes[index] = value;

    setSelectedMedicine({
      ...selectedMedicine,
      times: updatedTimes,
      time: updatedTimes[0],
    });
  };

  const handleUpdateMedicine = () => {
    const hasEmptyTime = selectedMedicine.times.some((time) => time === "");

    if (hasEmptyTime) {
      alert("Please fill all medicine times");
      return;
    }

    if (
      selectedMedicine.endDate &&
      selectedMedicine.startDate &&
      selectedMedicine.endDate < selectedMedicine.startDate
    ) {
      alert("End Date cannot be before Start Date");
      return;
    }

    const allMedicines = JSON.parse(localStorage.getItem("medicines")) || [];

    const updatedMedicine = {
      ...selectedMedicine,
      time: selectedMedicine.times[0],
    };

    const updatedAllMedicines = allMedicines.map((medicine) =>
      medicine.id === selectedMedicine.id ? updatedMedicine : medicine
    );

    updateStorage(updatedAllMedicines);
    handleEditClose();
  };

  const takenCount = medicines.filter(
    (medicine) => medicine.status === "Taken"
  ).length;

  const getNextMedicineTime = () => {
    if (medicines.length === 0) return "--";

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const notTakenTimes = medicines
      .filter((medicine) => medicine.status !== "Taken")
      .flatMap((medicine) => {
        const medicineTimes = getMedicineTimes(medicine);

        return medicineTimes
          .filter((time) => time)
          .map((time) => {
            const [hours, minutes] = time.split(":").map(Number);

            return {
              time,
              medicineMinutes: hours * 60 + minutes,
            };
          });
      })
      .sort((a, b) => a.medicineMinutes - b.medicineMinutes);

    const nextToday = notTakenTimes.find(
      (item) => item.medicineMinutes >= currentMinutes
    );

    if (nextToday) {
      return nextToday.time;
    }

    const allTimesTomorrow = medicines
      .flatMap((medicine) => {
        const medicineTimes = getMedicineTimes(medicine);

        return medicineTimes
          .filter((time) => time)
          .map((time) => {
            const [hours, minutes] = time.split(":").map(Number);

            return {
              time,
              medicineMinutes: hours * 60 + minutes,
            };
          });
      })
      .sort((a, b) => a.medicineMinutes - b.medicineMinutes);

    if (allTimesTomorrow.length > 0) {
      return `Tomorrow ${allTimesTomorrow[0].time}`;
    }

    return "--";
  };

  const nextMedicineValue = getNextMedicineTime();

  const nextMedicineTime = nextMedicineValue.includes("Tomorrow")
    ? nextMedicineValue.replace("Tomorrow ", "")
    : nextMedicineValue;

  const nextMedicineDay = nextMedicineValue.includes("Tomorrow")
    ? "Tomorrow"
    : "Today";

  const getFirstTimeMinutes = (medicine) => {
    const firstTime = getMedicineTimes(medicine)[0];

    if (!firstTime) return 0;

    const [hours, minutes] = firstTime.split(":").map(Number);
    return hours * 60 + minutes;
  };

  const displayedMedicines = medicines
    .filter((medicine) =>
      medicine.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((medicine) => {
      if (filterStatus === "All") return true;
      return medicine.status === filterStatus;
    })
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }

      if (sortBy === "time") {
        return getFirstTimeMinutes(a) - getFirstTimeMinutes(b);
      }

      return 0;
    });

  return (
    <Box sx={{ minHeight: "100vh", background: "#f4fbff", p: 2 }}>
      <Container maxWidth="xl">
        <Box sx={{ display: "flex", gap: 3 }}>
          <Sidebar />

          <Box sx={{ flex: 1 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2,
                mb: 3,
              }}
            >
              <Box>
                <Typography variant="h4" fontWeight="900" color="#102a43">
                  Welcome, {currentUser?.name || "User"}
                </Typography>

                <Typography color="text.secondary">
                  Manage your medicine schedule easily.
                </Typography>
              </Box>

              <Button
                component={Link}
                to="/add-medicine"
                variant="contained"
                color="secondary"
                startIcon={<AddIcon />}
                sx={{
                  textTransform: "none",
                  fontWeight: 900,
                  borderRadius: 3,
                  px: 3,
                  py: 1,
                  boxShadow: "0 10px 20px rgba(16, 163, 127, 0.25)",
                }}
              >
                Add Medicine
              </Button>
            </Box>

            <Grid container spacing={2} mb={2}>
              <Grid item xs={12} sm={6} md={3}>
                <Box
                  sx={{
                    background: "white",
                    borderRadius: 3,
                    p: 2,
                    minHeight: 110,
                    boxShadow: "0 10px 25px rgba(26, 79, 122, 0.08)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Box>
                    <Typography variant="h4" fontWeight="900">
                      {medicines.length}
                    </Typography>
                    <Typography>Total Medicines</Typography>
                  </Box>

                  <MedicationIcon
                    sx={{
                      color: "#145DA0",
                      background: "#eef7ff",
                      borderRadius: "50%",
                      p: 1,
                      fontSize: 38,
                    }}
                  />
                </Box>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Box
                  sx={{
                    background: "white",
                    borderRadius: 3,
                    p: 2,
                    minHeight: 110,
                    boxShadow: "0 10px 25px rgba(26, 79, 122, 0.08)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Box>
                    <Typography variant="h4" fontWeight="900">
                      {medicines.length}
                    </Typography>
                    <Typography>Today's Medicines</Typography>
                  </Box>

                  <CalendarMonthIcon
                    sx={{
                      color: "#10A37F",
                      background: "#e9fbf5",
                      borderRadius: "50%",
                      p: 1,
                      fontSize: 38,
                    }}
                  />
                </Box>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Box
                  sx={{
                    background: "white",
                    borderRadius: 3,
                    p: 2,
                    minHeight: 110,
                    boxShadow: "0 10px 25px rgba(26, 79, 122, 0.08)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Box>
                    <Typography fontSize={14}>Next Medicine</Typography>

                    <Typography variant="h4" fontWeight="900">
                      {nextMedicineTime}
                    </Typography>

                    {nextMedicineValue !== "--" && (
                      <Typography fontSize={14}>{nextMedicineDay}</Typography>
                    )}
                  </Box>

                  <AccessTimeIcon
                    sx={{
                      color: "#0aa6a6",
                      background: "#e9fbf8",
                      borderRadius: "50%",
                      p: 1,
                      fontSize: 38,
                    }}
                  />
                </Box>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Box
                  sx={{
                    background: "white",
                    borderRadius: 3,
                    p: 2,
                    minHeight: 110,
                    boxShadow: "0 10px 25px rgba(26, 79, 122, 0.08)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Box>
                    <Typography variant="h4" fontWeight="900">
                      {takenCount}
                    </Typography>
                    <Typography>Taken Doses</Typography>
                  </Box>

                  <CheckCircleIcon
                    sx={{
                      color: "#10A37F",
                      background: "#e9fbf5",
                      borderRadius: "50%",
                      p: 1,
                      fontSize: 38,
                    }}
                  />
                </Box>
              </Grid>
            </Grid>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "2fr 1fr 1fr",
                },
                gap: 2,
                mb: 3,
              }}
            >
              <TextField
                placeholder="Search medicine"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                fullWidth
                size="small"
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{
                  background: "white",
                  borderRadius: 3,
                  boxShadow: "0 8px 20px rgba(26, 79, 122, 0.06)",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                  },
                }}
              />

              <TextField
                label="Filter by status"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                fullWidth
                select
                size="small"
                sx={{
                  background: "white",
                  borderRadius: 3,
                  boxShadow: "0 8px 20px rgba(26, 79, 122, 0.06)",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                  },
                }}
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Taken">Taken</MenuItem>
                <MenuItem value="Not Taken">Not Taken</MenuItem>
              </TextField>

              <TextField
                label="Sort by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                fullWidth
                select
                size="small"
                sx={{
                  background: "white",
                  borderRadius: 3,
                  boxShadow: "0 8px 20px rgba(26, 79, 122, 0.06)",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                  },
                }}
              >
                <MenuItem value="none">Default</MenuItem>
                <MenuItem value="name">Name</MenuItem>
                <MenuItem value="time">Time</MenuItem>
              </TextField>
            </Box>

            <Grid container spacing={2}>
              {medicines.length === 0 ? (
                <Grid item xs={12}>
                  <Box
                    sx={{
                      background: "white",
                      borderRadius: 4,
                      p: 5,
                      textAlign: "center",
                      boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
                    }}
                  >
                    <Typography variant="h5" fontWeight="900" color="#145DA0">
                      No medicines yet
                    </Typography>

                    <Typography color="text.secondary" mt={1}>
                      Add your first medicine to start organizing your schedule.
                    </Typography>

                    <Button
                      component={Link}
                      to="/add-medicine"
                      variant="contained"
                      color="secondary"
                      sx={{ mt: 3, textTransform: "none", fontWeight: 900 }}
                    >
                      Add Medicine
                    </Button>
                  </Box>
                </Grid>
              ) : displayedMedicines.length === 0 ? (
                <Grid item xs={12}>
                  <Box
                    sx={{
                      background: "white",
                      borderRadius: 4,
                      p: 5,
                      textAlign: "center",
                      boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
                    }}
                  >
                    <Typography variant="h5" fontWeight="900" color="#145DA0">
                      No matching medicines
                    </Typography>

                    <Typography color="text.secondary" mt={1}>
                      Try changing the search, filter, or sort options.
                    </Typography>
                  </Box>
                </Grid>
              ) : (
                displayedMedicines.map((medicine) => (
                  <Grid item xs={12} md={6} lg={4} key={medicine.id}>
                    <MedicineCard
                      medicine={medicine}
                      onDelete={handleDelete}
                      onTaken={handleTaken}
                      onEdit={handleEditOpen}
                    />
                  </Grid>
                ))
              )}
            </Grid>
          </Box>
        </Box>
      </Container>

      <Dialog open={openEdit} onClose={handleEditClose} fullWidth maxWidth="sm">
        <DialogTitle>Edit Medicine</DialogTitle>

        <DialogContent>
          {selectedMedicine && (
            <>
              <TextField
                label="Medicine Name"
                name="name"
                value={selectedMedicine.name}
                onChange={handleEditChange}
                fullWidth
                margin="normal"
              />

              <TextField
                label="Dosage"
                name="dosage"
                value={selectedMedicine.dosage}
                onChange={handleEditChange}
                fullWidth
                margin="normal"
              />

              <TextField
                label="Frequency"
                name="frequency"
                value={selectedMedicine.frequency}
                onChange={handleEditFrequencyChange}
                fullWidth
                margin="normal"
                select
              >
                <MenuItem value="Once a day">Once a day</MenuItem>
                <MenuItem value="Twice a day">Twice a day</MenuItem>
                <MenuItem value="Three times a day">
                  Three times a day
                </MenuItem>
              </TextField>

              {(selectedMedicine.times || []).map((time, index) => (
                <TextField
                  key={index}
                  label={`Time ${index + 1}`}
                  type="time"
                  value={time}
                  onChange={(e) => handleEditTimeChange(index, e.target.value)}
                  fullWidth
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                />
              ))}

              <TextField
                label="Start Date"
                name="startDate"
                type="date"
                value={selectedMedicine.startDate || ""}
                onChange={handleEditChange}
                fullWidth
                margin="normal"
                InputLabelProps={{ shrink: true }}
              />

              <TextField
                label="End Date"
                name="endDate"
                type="date"
                value={selectedMedicine.endDate || ""}
                onChange={handleEditChange}
                fullWidth
                margin="normal"
                InputLabelProps={{ shrink: true }}
              />

              <TextField
                label="Notes"
                name="notes"
                value={selectedMedicine.notes}
                onChange={handleEditChange}
                fullWidth
                margin="normal"
                multiline
                rows={3}
              />
            </>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={handleEditClose}>Cancel</Button>

          <Button
            onClick={handleUpdateMedicine}
            variant="contained"
            color="secondary"
            sx={{ textTransform: "none", fontWeight: 800 }}
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Dashboard;