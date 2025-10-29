// src/components/Hero.js
import React from "react";
import { Paper, Typography, Button, Box } from "@mui/material";
import { motion } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";

export default function Hero() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <Paper elevation={6} sx={{ p: 4, borderRadius: 2, textAlign: "center", background: "linear-gradient(180deg,#ffffff,#ecfeff)" }}>
        <Typography variant="h4" gutterBottom sx={{ color: "#064e47" }}>
          OrganLink — Smart Organ Transport & Tracking
        </Typography>
        <Typography variant="body1" sx={{ color: "#0f766e", mb: 3 }}>
          Secure, auditable, and real-time organ movement between hospitals and certified drone operators.
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
          <Button variant="contained" component={RouterLink} to="/register-donor" size="large">
            Register Donor
          </Button>
          <Button variant="outlined" component={RouterLink} to="/organs" size="large">
            View Organs
          </Button>
        </Box>
      </Paper>
    </motion.div>
  );
}

