import { useEffect, useState } from "react";

import {
  Box,
  Card,
  Container,
  Typography,
  TextField,
  MenuItem,
  InputAdornment,
  Chip,
} from "@mui/material";

import Sidebar from "../../Components/common/Sidebar";
import MedicineTable from "../../Components/tables/MedicineTable";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import SortRoundedIcon from "@mui/icons-material/SortRounded";
import MedicationRoundedIcon from "@mui/icons-material/MedicationRounded";

function MedicinesManagement() {
  const [medicines, setMedicines] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy, setSortBy] = useState("none");

  useEffect(() => {
    const savedMedicines =
      JSON.parse(localStorage.getItem("medicines")) || [];

    setMedicines(savedMedicines);
  }, []);

  const updateStorage = (updatedMedicines) => {
    setMedicines(updatedMedicines);

    localStorage.setItem(
      "medicines",
      JSON.stringify(updatedMedicines)
    );
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this medicine?"
    );

    if (!confirmDelete) return;

    const updatedMedicines = medicines.filter(
      (medicine) =>
        String(medicine.id) !== String(id)
    );

    updateStorage(updatedMedicines);
  };

  const getMedicineTimes = (medicine) => {
    return medicine.times || [medicine.time];
  };

  const getFirstTimeMinutes = (medicine) => {
    const firstTime =
      getMedicineTimes(medicine)[0];

    if (!firstTime) return 0;

    const [hours, minutes] =
      firstTime.split(":").map(Number);

    return hours * 60 + minutes;
  };

  const displayedMedicines = medicines
    .filter((medicine) =>
      medicine.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
    .filter((medicine) => {
      if (filterStatus === "All") {
        return true;
      }

      return medicine.status === filterStatus;
    })
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }

      if (sortBy === "time") {
        return (
          getFirstTimeMinutes(a) -
          getFirstTimeMinutes(b)
        );
      }

      if (sortBy === "user") {
        return (a.userName || "").localeCompare(
          b.userName || ""
        );
      }

      return 0;
    });

  const takenCount = medicines.filter(
    (medicine) => medicine.status === "Taken"
  ).length;

  const notTakenCount =
    medicines.length - takenCount;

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

                alignItems: {
                  xs: "flex-start",
                  sm: "center",
                },

                justifyContent: "space-between",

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
                  Medicines Management
                </Typography>

                <Typography
                  sx={{
                    mt: 0.5,
                    fontSize: 14,
                    color: "text.secondary",
                  }}
                >
                  View, search, filter, sort, and manage
                  medicines added by users.
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 52,
                  height: 52,

                  borderRadius: 2,

                  bgcolor: "primary.light",
                  color: "primary.main",

                  display: {
                    xs: "none",
                    sm: "flex",
                  },

                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <MedicationRoundedIcon />
              </Box>
            </Card>

            {/* Summary */}
            <Box
              sx={{
                display: "grid",

                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(3, 1fr)",
                },

                gap: 2,

                mb: 3,
              }}
            >
              <Card
                sx={{
                  p: 2.5,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "text.secondary",
                  }}
                >
                  Total Medicines
                </Typography>

                <Typography
                  sx={{
                    mt: 0.6,
                    fontSize: 28,
                    fontWeight: 800,
                  }}
                >
                  {medicines.length}
                </Typography>
              </Card>

              <Card
                sx={{
                  p: 2.5,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "text.secondary",
                  }}
                >
                  Taken
                </Typography>

                <Typography
                  sx={{
                    mt: 0.6,
                    fontSize: 28,
                    fontWeight: 800,
                    color: "secondary.main",
                  }}
                >
                  {takenCount}
                </Typography>
              </Card>

              <Card
                sx={{
                  p: 2.5,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "text.secondary",
                  }}
                >
                  Not Taken
                </Typography>

                <Typography
                  sx={{
                    mt: 0.6,
                    fontSize: 28,
                    fontWeight: 800,
                    color: "warning.main",
                  }}
                >
                  {notTakenCount}
                </Typography>
              </Card>
            </Box>

            {/* Filters */}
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
                    setSearchTerm(e.target.value)
                  }
                  fullWidth
                  size="small"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchRoundedIcon
                            sx={{
                              color: "text.secondary",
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
                    setFilterStatus(e.target.value)
                  }
                  fullWidth
                  select
                  size="small"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <TuneRoundedIcon
                            sx={{
                              color: "text.secondary",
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
                    setSortBy(e.target.value)
                  }
                  fullWidth
                  select
                  size="small"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <SortRoundedIcon
                            sx={{
                              color: "text.secondary",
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

                  <MenuItem value="user">
                    User Name
                  </MenuItem>
                </TextField>
              </Box>
            </Card>

            {/* Table */}
            {medicines.length === 0 ? (
              <Card
                sx={{
                  p: {
                    xs: 4,
                    sm: 5,
                  },

                  textAlign: "center",
                }}
              >
                <Box
                  sx={{
                    width: 68,
                    height: 68,

                    mx: "auto",
                    mb: 2,

                    borderRadius: "50%",

                    bgcolor: "primary.light",
                    color: "primary.main",

                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <MedicationRoundedIcon
                    sx={{
                      fontSize: 32,
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontSize: 20,
                    fontWeight: 800,
                  }}
                >
                  No medicines available
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    fontSize: 14,
                    color: "text.secondary",
                  }}
                >
                  Medicines added by users will appear
                  here.
                </Typography>
              </Card>
            ) : displayedMedicines.length === 0 ? (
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
                    color: "text.secondary",
                    mb: 1,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 20,
                    fontWeight: 800,
                  }}
                >
                  No matching medicines
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    fontSize: 14,
                    color: "text.secondary",
                  }}
                >
                  Try changing the search, filter, or
                  sort options.
                </Typography>
              </Card>
            ) : (
              <MedicineTable
                medicines={displayedMedicines}
                onDelete={handleDelete}
              />
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default MedicinesManagement;

// done 