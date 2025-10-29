import React, { useState } from "react";
import {
  Paper,
  TextField,
  Button,
  Grid,
  MenuItem,
  Typography,
  Alert,
} from "@mui/material";
import api from "../api";
import { useNavigate } from "react-router-dom";

const organTypes = ["kidney", "liver", "heart", "lung", "pancreas"];
const preservationMethods = ["cold", "normothermic", "static cold storage"];

export default function DonorRegistration() {
  const [form, setForm] = useState({
    organType: "kidney",
    bloodGroup: "O+",
    harvestTime: new Date().toISOString().slice(0, 16),
    preservationMethod: "cold",
    viabilityWindow: 6, // hours
    donorHospitalName: "",
  });
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    setError("");
    setSuccess("");
    try {
      // Backend endpoint: POST /api/organs/add
      const payload = {
        organType: form.organType,
        bloodGroup: form.bloodGroup,
        harvestTime: new Date(form.harvestTime).toISOString(),
        preservationMethod: form.preservationMethod,
        viabilityWindow: Number(form.viabilityWindow),
        donorHospital: form.donorHospitalName,
      };
      await api.post("/api/organs/add", payload);
      setSuccess("Organ registered successfully!");
      setTimeout(() => navigate("/organs"), 1000);
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.msg || "Failed to register organ");
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Donor / Organ Registration
      </Typography>

      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Donor Hospital Name"
            name="donorHospitalName"
            value={form.donorHospitalName}
            onChange={handleChange}
            fullWidth
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            label="Organ Type"
            name="organType"
            select
            value={form.organType}
            onChange={handleChange}
            fullWidth
          >
            {organTypes.map((o) => (
              <MenuItem key={o} value={o}>
                {o}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            label="Blood Group"
            name="bloodGroup"
            value={form.bloodGroup}
            onChange={handleChange}
            fullWidth
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            label="Harvest Time"
            name="harvestTime"
            type="datetime-local"
            value={form.harvestTime}
            onChange={handleChange}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            label="Preservation Method"
            name="preservationMethod"
            select
            value={form.preservationMethod}
            onChange={handleChange}
            fullWidth
          >
            {preservationMethods.map((m) => (
              <MenuItem key={m} value={m}>
                {m}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            label="Viability Window (hours)"
            name="viabilityWindow"
            type="number"
            value={form.viabilityWindow}
            onChange={handleChange}
            fullWidth
          />
        </Grid>

        <Grid item xs={12} sx={{ textAlign: "right" }}>
          <Button variant="contained" onClick={submit}>
            Register Organ
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
}
