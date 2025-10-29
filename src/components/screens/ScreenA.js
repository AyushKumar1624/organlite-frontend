// src/screens/ScreenA.js
import React from "react";
import { Button, Typography, Box } from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import AddCircleIcon from "@mui/icons-material/AddCircle";

export default function ScreenA({ onSelectRole }) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      bgcolor="#E3F2FD"
    >
      <AddCircleIcon sx={{ fontSize: 90, color: "#D32F2F", mb: 2 }} />
      <Typography variant="h3" fontWeight="bold" gutterBottom>
        OrganLink
      </Typography>
      <Typography variant="h6" color="gray" gutterBottom textAlign="center">
        Smarter, Faster, Life-Saving Deliveries
      </Typography>

      <Button
        variant="contained"
        color="error"
        startIcon={<LocalHospitalIcon />}
        sx={{ width: 250, mt: 4 }}
        onClick={() => onSelectRole("hospital")}
      >
        Hospital Login
      </Button>

      <Button
        variant="outlined"
        startIcon={<AdminPanelSettingsIcon />}
        sx={{ width: 250, mt: 2 }}
        onClick={() => onSelectRole("admin")}
      >
        Admin Login
      </Button>
    </Box>
  );
}
