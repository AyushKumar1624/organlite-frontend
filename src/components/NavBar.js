// src/components/NavBar.js
import React, { useContext } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Switch,
} from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";
import MapIcon from "@mui/icons-material/Map";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import ListAltIcon from "@mui/icons-material/ListAlt";
import LoginIcon from "@mui/icons-material/Login";
import Logo from "./Logo";
import { ColorModeContext } from "../index";

export default function NavBar() {
  const { toggleColorMode, mode } = useContext(ColorModeContext);
  const location = useLocation();

  const navItems = [
    { label: "Home", to: "/" },
    { label: "Live Map", to: "/map", icon: <MapIcon fontSize="small" /> },
    { label: "Donor Register", to: "/register-donor", icon: <PersonAddAlt1Icon fontSize="small" /> },
    { label: "Available Organs", to: "/organs", icon: <ListAltIcon fontSize="small" /> },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={4}
      sx={{
        background:
          mode === "light"
            ? "linear-gradient(90deg, rgba(2,74,68,0.95), rgba(0,110,102,0.95))"
            : "linear-gradient(90deg, rgba(0,40,60,0.98), rgba(0,70,90,0.98))",
        borderBottom: "1px solid rgba(255,255,255,0.06)"
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{ display: "flex", alignItems: "center", textDecoration: "none", color: "inherit" }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Logo width={40} height={40} />
              <Typography variant="h6" sx={{ fontWeight: 700, ml: 0.5 }}>
                ORGANLINK
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {navItems.map((item) => (
            <Button
              key={item.to}
              component={RouterLink}
              to={item.to}
              color="inherit"
              startIcon={item.icon ? item.icon : null}
              sx={{
                textTransform: "none",
                fontWeight: location.pathname === item.to ? 700 : 500,
                opacity: location.pathname === item.to ? 1 : 0.95,
              }}
            >
              {item.label}
            </Button>
          ))}

          <IconButton
            component={RouterLink}
            to="/login"
            color="inherit"
            sx={{ ml: 1 }}
          >
            <LoginIcon />
          </IconButton>

          <Switch
            checked={mode === "dark"}
            onChange={toggleColorMode}
            color="default"
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
