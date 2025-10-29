// src/App.js
import React from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import TelemetryMap from "./pages/TelemetryMap";
import Home from "./pages/Home";
import DonorRegistration from "./pages/DonorRegistration";
import OrgansList from "./pages/OrgansList";
import RequestOrgan from "./pages/RequestOrgan";
import Login from "./pages/Login";
import { Container, CssBaseline } from "@mui/material";

function App() {
  return (
    <>
      <CssBaseline />
      <NavBar />
      <Container maxWidth="xl" sx={{ mt: 0, p: 0 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<TelemetryMap />} />
          <Route path="/register-donor" element={<DonorRegistration />} />
          <Route path="/organs" element={<OrgansList />} />
          <Route path="/request-organ" element={<RequestOrgan />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Container>
    </>
  );
}

export default App;
