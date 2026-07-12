import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  MenuItem,
} from "@mui/material";

import Sidebar from "../Components/Sidebar";
import MedicineTable from "../Components/MedicineTable";

function MedicinesManagement() {
  const [medicines, setMedicines] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy, setSortBy] = useState("none");

  useEffect(() => {
    const savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];
    setMedicines(savedMedicines);
  }, []);

  const updateStorage = (updatedMedicines) => {
    setMedicines(updatedMedicines);
    localStorage.setItem("medicines", JSON.stringify(updatedMedicines));
  };

  const handleDelete = (id) => {
    const updatedMedicines = medicines.filter((medicine) => medicine.id !== id);
    updateStorage(updatedMedicines);
  };

  const getMedicineTimes = (medicine) => {
    return medicine.times || [medicine.time];
  };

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

      if (sortBy === "user") {
        return (a.userName || "").localeCompare(b.userName || "");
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
                background: "white",
                borderRadius: 4,
                p: 3,
                mb: 3,
                boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
              }}
            >
              <Typography variant="h4" fontWeight="900" color="#145DA0">
                Medicines Management
              </Typography>

              <Typography color="text.secondary" mt={1}>
                View, search, filter, sort, and manage all medicines.
              </Typography>
            </Box>

            <Box
              sx={{
                background: "white",
                borderRadius: 4,
                p: 3,
                mb: 3,
                boxShadow: "0 12px 25px rgba(26, 79, 122, 0.08)",
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "2fr 1fr 1fr",
                },
                gap: 2,
              }}
            >
              <TextField
                label="Search medicine"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                fullWidth
              />

              <TextField
                label="Filter by status"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                fullWidth
                select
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
              >
                <MenuItem value="none">Default</MenuItem>
                <MenuItem value="name">Name</MenuItem>
                <MenuItem value="time">Time</MenuItem>
                <MenuItem value="user">User Name</MenuItem>
              </TextField>
            </Box>

            {medicines.length === 0 ? (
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
                  No medicines available
                </Typography>

                <Typography color="text.secondary" mt={1}>
                  Medicines added by users will appear here.
                </Typography>
              </Box>
            ) : displayedMedicines.length === 0 ? (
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