import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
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
  Stack,
  Divider,
  Chip,
} from "@mui/material";

import { Link } from "react-router-dom";

import Sidebar from "../../Components/common/Sidebar";
import MedicineCard from "../../Components/cards/MedicineCard";

import MedicationRoundedIcon from "@mui/icons-material/MedicationRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import SortRoundedIcon from "@mui/icons-material/SortRounded";
import WavingHandRoundedIcon from "@mui/icons-material/WavingHandRounded";

import { useUser } from "../../Context/UserContext";

function Dashboard() {
  const { currentUser } = useUser();

  const [medicines, setMedicines] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy, setSortBy] = useState("none");

  const [openEdit, setOpenEdit] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  // =========================================
  // Date
  // =========================================

  const getTodayDate = () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // =========================================
  // Medicine Times
  // =========================================

  const getMedicineTimes = (medicine) => {
    return medicine.times || [medicine.time];
  };

  const getTimesCount = (frequency) => {
    if (frequency === "Once a day") return 1;
    if (frequency === "Twice a day") return 2;
    if (frequency === "Three times a day") return 3;

    return 1;
  };

  // =========================================
  // Current User Medicines
  // =========================================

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

  // =========================================
  // Load Medicines + Daily Reset
  // =========================================

  const loadMedicines = () => {
    const savedMedicines =
      JSON.parse(localStorage.getItem("medicines")) || [];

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

    localStorage.setItem(
      "medicines",
      JSON.stringify(resetMedicines)
    );

    const activeMedicines =
      getActiveMedicinesForCurrentUser(resetMedicines);

    setMedicines(activeMedicines);
  };

  useEffect(() => {
    if (currentUser) {
      loadMedicines();
    }
  }, [currentUser]);

  // =========================================
  // Medicine Reminder
  // =========================================

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      const currentTime = now
        .toTimeString()
        .slice(0, 5);

      const today = getTodayDate();

      medicines.forEach((medicine) => {
        const medicineTimes =
          getMedicineTimes(medicine);

        medicineTimes.forEach((time) => {
          const reminderKey =
            `reminder_${medicine.id}_${today}_${time}`;

          if (
            time === currentTime &&
            medicine.status !== "Taken" &&
            !localStorage.getItem(reminderKey)
          ) {
            alert(
              `Time to take your medicine: ${medicine.name}`
            );

            localStorage.setItem(
              reminderKey,
              "shown"
            );
          }
        });
      });
    }, 10000);

    return () => clearInterval(interval);
  }, [medicines]);

  // =========================================
  // Storage
  // =========================================

  const updateStorage = (updatedAllMedicines) => {
    localStorage.setItem(
      "medicines",
      JSON.stringify(updatedAllMedicines)
    );

    const activeMedicines =
      getActiveMedicinesForCurrentUser(
        updatedAllMedicines
      );

    setMedicines(activeMedicines);
  };

  // =========================================
  // Delete
  // =========================================

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this medicine?"
    );

    if (!confirmDelete) return;

    const allMedicines =
      JSON.parse(localStorage.getItem("medicines")) || [];

    const updatedAllMedicines =
      allMedicines.filter(
        (medicine) =>
          String(medicine.id) !== String(id)
      );

    updateStorage(updatedAllMedicines);
  };

  // =========================================
  // Taken / Undo
  // =========================================

  const handleTaken = (id) => {
    const allMedicines =
      JSON.parse(localStorage.getItem("medicines")) || [];

    const updatedAllMedicines =
      allMedicines.map((medicine) =>
        String(medicine.id) === String(id)
          ? {
              ...medicine,
              status:
                medicine.status === "Taken"
                  ? "Not Taken"
                  : "Taken",
            }
          : medicine
      );

    updateStorage(updatedAllMedicines);
  };

  // =========================================
  // Edit
  // =========================================

  const handleEditOpen = (medicine) => {
    setSelectedMedicine({
      ...medicine,
      times:
        medicine.times ||
        [medicine.time],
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
    const selectedFrequency =
      e.target.value;

    const count =
      getTimesCount(selectedFrequency);

    const currentTimes =
      selectedMedicine.times ||
      [selectedMedicine.time];

    setSelectedMedicine({
      ...selectedMedicine,

      frequency: selectedFrequency,

      times: Array.from(
        { length: count },
        (_, index) =>
          currentTimes[index] || ""
      ),

      time: currentTimes[0] || "",
    });
  };

  const handleEditTimeChange = (
    index,
    value
  ) => {
    const updatedTimes = [
      ...(selectedMedicine.times || []),
    ];

    updatedTimes[index] = value;

    setSelectedMedicine({
      ...selectedMedicine,
      times: updatedTimes,
      time: updatedTimes[0],
    });
  };

  const handleUpdateMedicine = () => {
    const hasEmptyTime =
      selectedMedicine.times.some(
        (time) => time === ""
      );

    if (hasEmptyTime) {
      alert("Please fill all medicine times");
      return;
    }

    if (
      selectedMedicine.endDate &&
      selectedMedicine.startDate &&
      selectedMedicine.endDate <
        selectedMedicine.startDate
    ) {
      alert(
        "End Date cannot be before Start Date"
      );

      return;
    }

    const allMedicines =
      JSON.parse(localStorage.getItem("medicines")) || [];

    const updatedMedicine = {
      ...selectedMedicine,
      time: selectedMedicine.times[0],
    };

    const updatedAllMedicines =
      allMedicines.map((medicine) =>
        String(medicine.id) ===
        String(selectedMedicine.id)
          ? updatedMedicine
          : medicine
      );

    updateStorage(updatedAllMedicines);

    handleEditClose();
  };

  // =========================================
  // Dashboard Statistics
  // =========================================

  const takenCount = medicines.filter(
    (medicine) =>
      medicine.status === "Taken"
  ).length;

  const notTakenCount =
    medicines.length - takenCount;

  const takenPercentage =
    medicines.length > 0
      ? Math.round(
          (takenCount / medicines.length) *
            100
        )
      : 0;

  // =========================================
  // Next Medicine
  // =========================================

  const getNextMedicineTime = () => {
    if (medicines.length === 0) {
      return "--";
    }

    const now = new Date();

    const currentMinutes =
      now.getHours() * 60 +
      now.getMinutes();

    const notTakenTimes = medicines
      .filter(
        (medicine) =>
          medicine.status !== "Taken"
      )
      .flatMap((medicine) => {
        const medicineTimes =
          getMedicineTimes(medicine);

        return medicineTimes
          .filter((time) => time)
          .map((time) => {
            const [hours, minutes] =
              time
                .split(":")
                .map(Number);

            return {
              time,

              medicineMinutes:
                hours * 60 + minutes,
            };
          });
      })
      .sort(
        (a, b) =>
          a.medicineMinutes -
          b.medicineMinutes
      );

    const nextToday =
      notTakenTimes.find(
        (item) =>
          item.medicineMinutes >=
          currentMinutes
      );

    if (nextToday) {
      return nextToday.time;
    }

    const allTimesTomorrow =
      medicines
        .flatMap((medicine) => {
          const medicineTimes =
            getMedicineTimes(medicine);

          return medicineTimes
            .filter((time) => time)
            .map((time) => {
              const [hours, minutes] =
                time
                  .split(":")
                  .map(Number);

              return {
                time,

                medicineMinutes:
                  hours * 60 +
                  minutes,
              };
            });
        })
        .sort(
          (a, b) =>
            a.medicineMinutes -
            b.medicineMinutes
        );

    if (allTimesTomorrow.length > 0) {
      return `Tomorrow ${allTimesTomorrow[0].time}`;
    }

    return "--";
  };

  const nextMedicineValue =
    getNextMedicineTime();

  const nextMedicineTime =
    nextMedicineValue.includes("Tomorrow")
      ? nextMedicineValue.replace(
          "Tomorrow ",
          ""
        )
      : nextMedicineValue;

  const nextMedicineDay =
    nextMedicineValue.includes("Tomorrow")
      ? "Tomorrow"
      : "Today";

  // =========================================
  // Search / Filter / Sort
  // =========================================

  const getFirstTimeMinutes = (
    medicine
  ) => {
    const firstTime =
      getMedicineTimes(medicine)[0];

    if (!firstTime) return 0;

    const [hours, minutes] =
      firstTime
        .split(":")
        .map(Number);

    return hours * 60 + minutes;
  };

  const displayedMedicines =
    medicines
      .filter((medicine) =>
        medicine.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )
      )
      .filter((medicine) => {
        if (filterStatus === "All") {
          return true;
        }

        return (
          medicine.status ===
          filterStatus
        );
      })
      .sort((a, b) => {
        if (sortBy === "name") {
          return a.name.localeCompare(
            b.name
          );
        }

        if (sortBy === "time") {
          return (
            getFirstTimeMinutes(a) -
            getFirstTimeMinutes(b)
          );
        }

        return 0;
      });

  // =========================================
  // Statistics Cards
  // =========================================

  const statistics = [
    {
      title: "Total Medicines",
      value: medicines.length,
      subtitle: "Active medicines",
      icon: <MedicationRoundedIcon />,
      color: "primary.main",
      background: "primary.light",
    },

    {
      title: "Today's Medicines",
      value: medicines.length,
      subtitle: "Scheduled today",
      icon: <CalendarMonthRoundedIcon />,
      color: "secondary.main",
      background: "secondary.light",
    },

    {
      title: "Next Medicine",
      value: nextMedicineTime,
      subtitle:
        nextMedicineValue === "--"
          ? "No upcoming dose"
          : nextMedicineDay,
      icon: <AccessTimeRoundedIcon />,
      color: "#0891B2",
      background: "#E8F8FC",
    },

    {
      title: "Taken Doses",
      value: takenCount,
      subtitle: `${takenPercentage}% completed`,
      icon: <CheckCircleRoundedIcon />,
      color: "secondary.main",
      background: "secondary.light",
    },
  ];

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
      <Container
        maxWidth="xl"
        disableGutters
      >
        <Box
          sx={{
            display: "flex",

            gap: {
              md: 3,
            },

            alignItems: "flex-start",
          }}
        >
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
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
            {/* ============================= */}
            {/* Header */}
            {/* ============================= */}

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

                justifyContent:
                  "space-between",

                alignItems: {
                  xs: "flex-start",
                  sm: "center",
                },

                gap: 2,
              }}
            >
              <Box>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ mb: 0.7 }}
                >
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
                    Welcome back,{" "}
                    {currentUser?.name ||
                      "User"}
                  </Typography>

                  <WavingHandRoundedIcon
                    sx={{
                      color: "warning.main",
                      fontSize: 25,
                    }}
                  />
                </Stack>

                <Typography
                  sx={{
                    fontSize: {
                      xs: 14,
                      sm: 15,
                    },

                    color:
                      "text.secondary",
                  }}
                >
                  Here's your medicine
                  schedule for today.
                </Typography>
              </Box>

              <Button
                component={Link}
                to="/add-medicine"
                variant="contained"
                color="secondary"
                startIcon={
                  <AddRoundedIcon />
                }
                sx={{
                  px: 2.5,
                  py: 1.2,

                  width: {
                    xs: "100%",
                    sm: "auto",
                  },
                }}
              >
                Add Medicine
              </Button>
            </Card>

            {/* ============================= */}
            {/* Statistics */}
            {/* ============================= */}

            <Grid
              container
              spacing={2}
              sx={{ mb: 3 }}
            >
              {statistics.map(
                (stat) => (
                  <Grid
                    item
                    xs={12}
                    sm={6}
                    lg={3}
                    key={stat.title}
                  >
                    <Card
                      sx={{
                        p: 2.5,
                        height: "100%",

                        display: "flex",
                        justifyContent:
                          "space-between",
                        alignItems:
                          "flex-start",

                        gap: 2,
                      }}
                    >
                      <Box>
                        <Typography
                          sx={{
                            fontSize: 13,
                            fontWeight: 600,
                            color:
                              "text.secondary",
                            mb: 1,
                          }}
                        >
                          {stat.title}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: {
                              xs: 27,
                              md: 30,
                            },

                            lineHeight: 1.1,
                            fontWeight: 800,
                            color:
                              "text.primary",
                            mb: 0.8,
                          }}
                        >
                          {stat.value}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: 12.5,
                            color:
                              "text.secondary",
                          }}
                        >
                          {stat.subtitle}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          width: 46,
                          height: 46,

                          flexShrink: 0,

                          borderRadius: 2,

                          bgcolor:
                            stat.background,

                          color: stat.color,

                          display: "flex",
                          alignItems:
                            "center",
                          justifyContent:
                            "center",

                          "& svg": {
                            fontSize: 24,
                          },
                        }}
                      >
                        {stat.icon}
                      </Box>
                    </Card>
                  </Grid>
                )
              )}
            </Grid>

            {/* ============================= */}
            {/* Progress */}
            {/* ============================= */}

            {medicines.length > 0 && (
              <Card
                sx={{
                  p: {
                    xs: 2.5,
                    sm: 3,
                  },

                  mb: 3,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    alignItems: "center",
                    gap: 2,
                    mb: 1.5,
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: 16,
                        fontWeight: 800,
                      }}
                    >
                      Today's Progress
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 13,
                        color:
                          "text.secondary",
                        mt: 0.3,
                      }}
                    >
                      {takenCount} taken,{" "}
                      {notTakenCount} remaining
                    </Typography>
                  </Box>

                  <Chip
                    label={`${takenPercentage}%`}
                    color="success"
                    size="small"
                  />
                </Box>

                <Box
                  sx={{
                    width: "100%",
                    height: 9,

                    bgcolor: "#E8F0F6",

                    borderRadius: 20,
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      width: `${takenPercentage}%`,
                      height: "100%",

                      bgcolor:
                        "secondary.main",

                      borderRadius: 20,

                      transition:
                        "width 0.4s ease",
                    }}
                  />
                </Box>
              </Card>
            )}

            {/* ============================= */}
            {/* Section Header */}
            {/* ============================= */}

            <Box
              sx={{
                display: "flex",

                flexDirection: {
                  xs: "column",
                  sm: "row",
                },

                justifyContent:
                  "space-between",

                alignItems: {
                  xs: "flex-start",
                  sm: "center",
                },

                gap: 1,

                mb: 2,
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: 20,
                    fontWeight: 800,
                    color:
                      "text.primary",
                  }}
                >
                  Today's Medicine Schedule
                </Typography>

                <Typography
                  sx={{
                    fontSize: 13.5,
                    color:
                      "text.secondary",
                    mt: 0.4,
                  }}
                >
                  View and manage your
                  medicines for today.
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontSize: 13,
                  color:
                    "text.secondary",
                }}
              >
                {medicines.length}{" "}
                {medicines.length === 1
                  ? "medicine"
                  : "medicines"}
              </Typography>
            </Box>

            {/* ============================= */}
            {/* Search + Filter */}
            {/* ============================= */}

            <Card
              sx={{
                p: {
                  xs: 2,
                  sm: 2.5,
                },

                mb: 3,
              }}
            >
              <Box
                sx={{
                  display: "grid",

                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "1fr 1fr",
                    lg: "2fr 1fr 1fr",
                  },

                  gap: 2,
                }}
              >
                <TextField
                  placeholder="Search medicine..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(
                      e.target.value
                    )
                  }
                  fullWidth
                  size="small"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchRoundedIcon
                            sx={{
                              color:
                                "text.secondary",
                            }}
                          />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <TextField
                  label="Status"
                  value={filterStatus}
                  onChange={(e) =>
                    setFilterStatus(
                      e.target.value
                    )
                  }
                  select
                  size="small"
                  fullWidth
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <TuneRoundedIcon
                            sx={{
                              color:
                                "text.secondary",
                            }}
                          />
                        </InputAdornment>
                      ),
                    },
                  }}
                >
                  <MenuItem value="All">
                    All
                  </MenuItem>

                  <MenuItem value="Taken">
                    Taken
                  </MenuItem>

                  <MenuItem value="Not Taken">
                    Not Taken
                  </MenuItem>
                </TextField>

                <TextField
                  label="Sort by"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value
                    )
                  }
                  select
                  size="small"
                  fullWidth
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <SortRoundedIcon
                            sx={{
                              color:
                                "text.secondary",
                            }}
                          />
                        </InputAdornment>
                      ),
                    },
                  }}
                >
                  <MenuItem value="none">
                    Default
                  </MenuItem>

                  <MenuItem value="name">
                    Name
                  </MenuItem>

                  <MenuItem value="time">
                    Time
                  </MenuItem>
                </TextField>
              </Box>
            </Card>

            {/* ============================= */}
            {/* Medicines */}
            {/* ============================= */}

            {medicines.length === 0 ? (
              <Card
                sx={{
                  p: {
                    xs: 4,
                    sm: 6,
                  },

                  textAlign: "center",
                }}
              >
                <Box
                  sx={{
                    width: 70,
                    height: 70,

                    mx: "auto",
                    mb: 2,

                    borderRadius: "50%",

                    bgcolor:
                      "primary.light",

                    color:
                      "primary.main",

                    display: "flex",
                    alignItems:
                      "center",
                    justifyContent:
                      "center",
                  }}
                >
                  <MedicationRoundedIcon
                    sx={{
                      fontSize: 34,
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontSize: 20,
                    fontWeight: 800,
                    color:
                      "text.primary",
                  }}
                >
                  No medicines yet
                </Typography>

                <Typography
                  sx={{
                    color:
                      "text.secondary",
                    mt: 1,
                    fontSize: 14,
                  }}
                >
                  Add your first medicine
                  to start organizing your
                  daily schedule.
                </Typography>

                <Button
                  component={Link}
                  to="/add-medicine"
                  variant="contained"
                  color="secondary"
                  startIcon={
                    <AddRoundedIcon />
                  }
                  sx={{
                    mt: 3,
                  }}
                >
                  Add Medicine
                </Button>
              </Card>
            ) : displayedMedicines.length ===
              0 ? (
              <Card
                sx={{
                  p: {
                    xs: 4,
                    sm: 5,
                  },

                  textAlign: "center",
                }}
              >
                <SearchRoundedIcon
                  sx={{
                    fontSize: 42,
                    color:
                      "text.secondary",
                    mb: 1,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 19,
                    fontWeight: 800,
                  }}
                >
                  No matching medicines
                </Typography>

                <Typography
                  sx={{
                    color:
                      "text.secondary",
                    mt: 1,
                  }}
                >
                  Try changing your search,
                  filter, or sort options.
                </Typography>
              </Card>
            ) : (
              <Grid
                container
                spacing={{
                  xs: 2,
                  md: 2.5,
                }}
              >
                {displayedMedicines.map(
                  (medicine) => (
                    <Grid
                      item
                      xs={12}
                      md={6}
                      xl={4}
                      key={medicine.id}
                    >
                      <MedicineCard
                        medicine={
                          medicine
                        }
                        onDelete={
                          handleDelete
                        }
                        onTaken={
                          handleTaken
                        }
                        onEdit={
                          handleEditOpen
                        }
                      />
                    </Grid>
                  )
                )}
              </Grid>
            )}
          </Box>
        </Box>
      </Container>

      {/* ================================= */}
      {/* Edit Dialog */}
      {/* ================================= */}

      <Dialog
        open={openEdit}
        onClose={handleEditClose}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 3,
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 800,
            color: "text.primary",
            pb: 1,
          }}
        >
          Edit Medicine
        </DialogTitle>

        <DialogContent>
          {selectedMedicine && (
            <Stack
              spacing={2}
              sx={{ pt: 1 }}
            >
              <TextField
                label="Medicine Name"
                name="name"
                value={
                  selectedMedicine.name
                }
                onChange={
                  handleEditChange
                }
                fullWidth
              />

              <TextField
                label="Dosage"
                name="dosage"
                value={
                  selectedMedicine.dosage
                }
                onChange={
                  handleEditChange
                }
                fullWidth
              />

              <TextField
                label="Frequency"
                name="frequency"
                value={
                  selectedMedicine.frequency
                }
                onChange={
                  handleEditFrequencyChange
                }
                fullWidth
                select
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

              <Divider>
                <Typography
                  sx={{
                    fontSize: 12,
                    color:
                      "text.secondary",
                  }}
                >
                  Dose Times
                </Typography>
              </Divider>

              {(
                selectedMedicine.times ||
                []
              ).map((time, index) => (
                <TextField
                  key={index}
                  label={`Time ${
                    index + 1
                  }`}
                  type="time"
                  value={time}
                  onChange={(e) =>
                    handleEditTimeChange(
                      index,
                      e.target.value
                    )
                  }
                  fullWidth
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              ))}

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
                  value={
                    selectedMedicine.startDate ||
                    ""
                  }
                  onChange={
                    handleEditChange
                  }
                  fullWidth
                  InputLabelProps={{
                    shrink: true,
                  }}
                />

                <TextField
                  label="End Date"
                  name="endDate"
                  type="date"
                  value={
                    selectedMedicine.endDate ||
                    ""
                  }
                  onChange={
                    handleEditChange
                  }
                  fullWidth
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              </Box>

              <TextField
                label="Notes"
                name="notes"
                value={
                  selectedMedicine.notes ||
                  ""
                }
                onChange={
                  handleEditChange
                }
                fullWidth
                multiline
                rows={3}
              />
            </Stack>
          )}
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            pb: 3,
            pt: 2,

            flexDirection: {
              xs: "column-reverse",
              sm: "row",
            },

            gap: 1,

            "& > :not(style) ~ :not(style)":
              {
                ml: {
                  xs: 0,
                  sm: 1,
                },
              },
          }}
        >
          <Button
            onClick={
              handleEditClose
            }
            variant="outlined"
            color="inherit"
            sx={{
              width: {
                xs: "100%",
                sm: "auto",
              },
            }}
          >
            Cancel
          </Button>

          <Button
            onClick={
              handleUpdateMedicine
            }
            variant="contained"
            color="secondary"
            sx={{
              width: {
                xs: "100%",
                sm: "auto",
              },
            }}
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Dashboard;


//done