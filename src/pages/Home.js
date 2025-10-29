// src/pages/Home.js
import React from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  Container,
  useTheme,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Logo from "../components/Logo";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MapIcon from "@mui/icons-material/Map";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ListAltIcon from "@mui/icons-material/ListAlt";

const FeatureCard = ({ icon, title, desc, onClick }) => (
  <Paper
    component={motion.div}
    whileHover={{ y: -6, boxShadow: "0 10px 30px rgba(0,0,0,0.12)" }}
    sx={{ p: 3, borderRadius: 3, textAlign: "center" }}
  >
    <Box sx={{ width: 64, height: 64, mx: "auto", mb: 1, display: "grid", placeItems: "center", bgcolor: "background.paper", borderRadius: 2 }}>
      {icon}
    </Box>
    <Typography variant="h6" sx={{ mt: 1, fontWeight: 700 }}>{title}</Typography>
    <Typography variant="body2" sx={{ mt: 1, mb: 2, color: "text.secondary" }}>{desc}</Typography>
    <Button variant="contained" fullWidth onClick={onClick}>{title}</Button>
  </Paper>
);

export default function Home() {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <>
      {/* Split Hero */}
      <Box sx={{ width: "100%", minHeight: "78vh", display: "flex", alignItems: "center", background: theme.palette.mode === "light" ? "linear-gradient(120deg,#033646 0%, #007b6e 70%)" : "linear-gradient(120deg,#031827 0%, #003a4a 70%)", color: "#fff", px: 2 }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            {/* Left: Text */}
            <Grid item xs={12} md={6}>
              <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.9 }}>
                <Typography variant="h3" sx={{ fontWeight: 900, mb: 2 }}>
                  ORGANLINK
                </Typography>
                <Typography variant="h6" sx={{ color: "rgba(255,255,255,0.9)", mb: 3 }}>
                  Connecting Lives. Delivering Hope.
                </Typography>

                <Typography sx={{ mb: 4, color: "rgba(255,255,255,0.85)" }}>
                  Secure organ transport, real-time monitoring, and an audited chain-of-custody—built for hospitals and certified carriers.
                </Typography>

                <Box sx={{ display: "flex", gap: 2 }}>
                  <Button variant="contained" size="large" onClick={() => navigate("/register-donor")} sx={{ bgcolor: "#D92D2D", "&:hover": { bgcolor: "#b02020" } }}>
                    Become a Donor
                  </Button>
                  <Button variant="outlined" size="large" onClick={() => navigate("/map")} sx={{ color: "#fff", borderColor: "rgba(255,255,255,0.18)" }}>
                    Live Map
                  </Button>
                </Box>
              </motion.div>
            </Grid>

            {/* Right: Logo + Illustration */}
            <Grid item xs={12} md={6}>
              <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9 }}>
                <Paper sx={{ p: 6, borderRadius: 4, textAlign: "center", background: theme.palette.background.paper, color: theme.palette.text.primary }}>
                  <Box sx={{ mb: 2, display: "flex", justifyContent: "center" }}>
                    <Logo width={110} height={110} />
                  </Box>

                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                    Protected & Fast Delivery
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                    Real-time telemetry, temperature monitoring and an auditable custody log for every transport.
                  </Typography>

                  <Box sx={{ mt: 3, display: "flex", gap: 1 }}>
                    <Button variant="contained" fullWidth startIcon={<MapIcon />} onClick={() => navigate("/map")}>Track</Button>
                    <Button variant="outlined" fullWidth startIcon={<LocalHospitalIcon />} onClick={() => navigate("/organs")}>Partners</Button>
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features / Quick Actions */}
      <Container maxWidth="lg" sx={{ mt: 8, mb: 10 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <FeatureCard icon={<FavoriteIcon />} title="Emergency Donor Network" desc="Instantly match donors with recipients for urgent cases." onClick={() => navigate("/register-donor")} />
          </Grid>
          <Grid item xs={12} md={4}>
            <FeatureCard icon={<ListAltIcon />} title="Available Organs" desc="Browse organs available across partner hospitals." onClick={() => navigate("/organs")} />
          </Grid>
          <Grid item xs={12} md={4}>
            <FeatureCard icon={<MapIcon />} title="Live Tracking" desc="Visualize each transport with detailed telemetry." onClick={() => navigate("/map")} />
          </Grid>
        </Grid>
      </Container>

      {/* Footer */}
      <Box sx={{ py: 6, background: theme.palette.background.paper }}>
        <Container maxWidth="lg">
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                ORGANLINK
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                © {new Date().getFullYear()} OrganLink — connecting donors, hospitals and carriers.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6} sx={{ textAlign: { xs: "left", md: "right" } }}>
              <Button component="a" href="/privacy" sx={{ mr: 1 }}>Privacy</Button>
              <Button component="a" href="/terms">Terms</Button>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
