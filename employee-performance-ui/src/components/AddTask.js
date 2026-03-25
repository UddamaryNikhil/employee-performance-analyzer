import React, { useState } from "react";
import API from "../services/api";
import { Paper, TextField, Button, Typography, Box } from "@mui/material";

function AddTask() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [employeeId, setEmployeeId] = useState("");

  const assignTask = () => {

    API.post("/tasks", {
      title,
      description,
      difficulty,
      status: "PENDING",
      employee: { id: employeeId }
    }).then(()=>{
      alert("Task Assigned");
    });

  };

  return (
    <Paper sx={{ padding: 4, borderRadius: 3, marginBottom: 5 }}>

      <Typography variant="h5" sx={{ marginBottom: 3 }}>
        Assign Task
      </Typography>

      <Box sx={{ display:"flex", gap:2 }}>

        <TextField
          label="Title"
          fullWidth
          onChange={(e)=>setTitle(e.target.value)}
        />

        <TextField
          label="Description"
          fullWidth
          onChange={(e)=>setDescription(e.target.value)}
        />

        <TextField
          label="Difficulty"
          type="number"
          onChange={(e)=>setDifficulty(e.target.value)}
        />

        <TextField
          label="Employee ID"
          type="number"
          onChange={(e)=>setEmployeeId(e.target.value)}
        />

        <Button
          variant="contained"
          onClick={assignTask}
        >
          Assign
        </Button>

      </Box>

    </Paper>
  );
}

export default AddTask;