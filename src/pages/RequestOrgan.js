import React, { useState } from "react";
import { Paper, TextField, Button, Typography, Alert, Grid } from "@mui/material";
import api from "../api";
import { useLocation } from "react-router-dom";

export default function RequestOrgan() {
  const location = useLocation();
  const prefillOrganId = location.state?.organId || "";

  const [form, setForm] = useState({
    organId: prefillOrganId,
    requesterHospital: "",
    notes: "",
  });
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setError("");
    setSuccess("");
    try {
      const payload = {
        organ: form.organId,
        requesterHospital: form.requesterHospital,
      };
      await api.post("/api/requests/create", payload);
      setSuccess("Request submitted. Waiting for approval.");
    } catch (err) {
      console.error(err);
      setError("Failed to submit request");
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Request Organ
      </Typography>
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField label="Organ ID (auto from list)" name="organId" value={form.organId} onChange={change} fullWidth />
        </Grid>
        <Grid item xs={12}>
          <TextField label="Requester Hospital" name="requesterHospital" value={form.requesterHospital} onChange={change} fullWidth />
        </Grid>
        <Grid item xs={12}>
          <TextField label="Notes" name="notes" value={form.notes} onChange={change} fullWidth multiline rows={3} />
        </Grid>
        <Grid item xs={12} sx={{ textAlign: "right" }}>
          <Button variant="contained" onClick={submit}>Submit Request</Button>
        </Grid>
      </Grid>
    </Paper>
  );
}
