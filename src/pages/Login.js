import React, { useState } from "react";
import { Paper, TextField, Button, Typography, Alert } from "@mui/material";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setError("");
    try {
      const res = await api.post("/api/users/login", form);
      // If backend returns token use it. For demo we store token or endpoint data
      const token = res.data.token || "demo-token";
      localStorage.setItem("organlink_token", token);
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.msg || "Login failed");
    }
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 480, margin: "0 auto" }}>
      <Typography variant="h6" gutterBottom>Login</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <TextField label="Email" name="email" value={form.email} onChange={change} fullWidth sx={{ mb: 2 }} />
      <TextField label="Password" name="password" type="password" value={form.password} onChange={change} fullWidth sx={{ mb: 2 }} />
      <Button variant="contained" fullWidth onClick={submit}>Login</Button>
    </Paper>
  );
}
