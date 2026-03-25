import React, { useState } from "react";
import API from "../services/api";
import { Paper, TextField, Button, Typography, Box } from "@mui/material";

function AddEmployee() {

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [role, setRole] = useState("");

  const submitEmployee = () => {

    API.post("/employees", {
      name,
      department,
      role
    }).then(() => {
      alert("Employee Added Successfully");
    });

  };

  return (
    <Paper sx={{ padding: 4, borderRadius: 3, marginBottom: 5 }}>

      <Typography variant="h5" sx={{ marginBottom: 3 }}>
        Add Employee
      </Typography>

      <Box sx={{ display: "flex", gap: 2 }}>

        <TextField
          label="Name"
          fullWidth
          onChange={(e)=>setName(e.target.value)}
        />

        <TextField
          label="Department"
          fullWidth
          onChange={(e)=>setDepartment(e.target.value)}
        />

        <TextField
          label="Role"
          fullWidth
          onChange={(e)=>setRole(e.target.value)}
        />

        <Button
          variant="contained"
          onClick={submitEmployee}
        >
          Add
        </Button>

      </Box>

    </Paper>
  );
}

export default AddEmployee;