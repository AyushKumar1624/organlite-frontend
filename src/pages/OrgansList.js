import React, { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableHead,
  TableCell,
  TableRow,
  TableContainer,
  Button,
  Alert,
} from "@mui/material";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function OrgansList() {
  const [organs, setOrgans] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchOrgans = async () => {
    try {
      // GET /api/organs
      const res = await api.get("/api/organs");
      setOrgans(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch organs");
    }
  };

  useEffect(() => {
    fetchOrgans();
  }, []);

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Available Organs
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <TableContainer sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Organ</TableCell>
              <TableCell>Blood Group</TableCell>
              <TableCell>Harvest Time</TableCell>
              <TableCell>Preservation</TableCell>
              <TableCell>Viability (hrs)</TableCell>
              <TableCell>Donor Hospital</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {organs.map((o) => (
              <TableRow key={o._id}>
                <TableCell>{o.organType || o.organ_type || "-"}</TableCell>
                <TableCell>{o.bloodGroup || o.blood_group || "-"}</TableCell>
                <TableCell>
                  {o.harvestTime ? new Date(o.harvestTime).toLocaleString() : "-"}
                </TableCell>
                <TableCell>{o.preservationMethod || o.preservation_method || "-"}</TableCell>
                <TableCell>{o.viabilityWindow || o.viability_window || "-"}</TableCell>
                <TableCell>{o.donorHospital || (o.donor_hospital && o.donor_hospital.name) || "-"}</TableCell>
                <TableCell>
                  <Button variant="outlined" size="small" onClick={() => {
                    // navigate to request-organ but pre-fill organ id via state
                    navigate("/request-organ", { state: { organId: o._id } });
                  }}>
                    Request
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
