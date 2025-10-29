// src/screens/ScreenB.js
import React from "react";
import { Button, Card, CardContent, Typography, Grid } from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import HistoryIcon from "@mui/icons-material/History";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";

const HospitalDashboard = ({ onNavigate }) => {
  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)",
        padding: "40px",
      }}
    >
      <Typography
        variant="h3"
        fontWeight="bold"
        textAlign="center"
        style={{ marginBottom: "30px" }}
      >
        🏥 Hospital Dashboard
      </Typography>

      <Grid container spacing={3}>
        {/* Track Organ Delivery */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              cursor: "pointer",
              transition: "0.3s",
              borderRadius: "18px",
              "&:hover": { transform: "scale(1.06)" },
            }}
            onClick={() => onNavigate("map")}
          >
            <CardContent style={{ textAlign: "center" }}>
              <RocketLaunchIcon style={{ fontSize: 50 }} />
              <Typography variant="h6" fontWeight="bold" mt={1}>
                Track Organ Transport
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Live drone tracking with ETA + battery
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Request New Organ */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              cursor: "pointer",
              transition: "0.3s",
              borderRadius: "18px",
              "&:hover": { transform: "scale(1.06)" },
            }}
            onClick={() => onNavigate("request")}
          >
            <CardContent style={{ textAlign: "center" }}>
              <LocalHospitalIcon style={{ fontSize: 50 }} />
              <Typography variant="h6" fontWeight="bold" mt={1}>
                Request New Organ
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Register urgent organ requirement
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Delivery History */}
        <Grid item xs={12}>
          <Card
            sx={{
              cursor: "pointer",
              borderRadius: "18px",
              transition: "0.3s",
              "&:hover": { transform: "scale(1.04)" },
            }}
            onClick={() => onNavigate("history")}
          >
            <CardContent style={{ textAlign: "center" }}>
              <HistoryIcon style={{ fontSize: 45 }} />
              <Typography variant="h6" fontWeight="bold" mt={1}>
                Delivery History
              </Typography>
              <Typography variant="body2" color="textSecondary">
                View previous tracked missions
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Button
        variant="outlined"
        fullWidth
        style={{
          marginTop: "40px",
          borderRadius: "14px",
          height: "48px",
          fontWeight: "bold",
        }}
        onClick={() => onNavigate("home")}
      >
        ⬅ Back to Home
      </Button>
    </div>
  );
};

export default HospitalDashboard;
