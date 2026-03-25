import React, { useEffect, useState } from "react";
import API from "../services/api";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
  Chip
} from "@mui/material";

function TaskTable() {

  const [tasks, setTasks] = useState([]);

  const loadTasks = () => {
    API.get("/tasks").then(res => {
      setTasks(res.data);
    });
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const completeTask = async (id) => {
    try {

      await API.put(`/tasks/${id}/complete`);

      loadTasks();

      window.dispatchEvent(new Event("taskUpdated"));

    } catch (error) {

      console.error("Error completing task:", error);

    }
  };

  return (

    <Paper
      sx={{
        padding: 4,
        borderRadius: 3,
        marginBottom: 5
      }}
    >

      <Typography
        variant="h5"
        sx={{
          marginBottom: 3,
          fontWeight: "bold"
        }}
      >
        Task Management
      </Typography>

      <Table>

        <TableHead>

          <TableRow>

            <TableCell sx={{ fontWeight: "bold" }}>Title</TableCell>

            <TableCell sx={{ fontWeight: "bold" }}>Employee</TableCell>

            <TableCell sx={{ fontWeight: "bold" }}>Difficulty</TableCell>

            <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>

            <TableCell sx={{ fontWeight: "bold" }}>Action</TableCell>

          </TableRow>

        </TableHead>

        <TableBody>

          {tasks.map(task => (

            <TableRow
              key={task.id}
              sx={{
                "&:hover": {
                  backgroundColor: "#f9fafb"
                }
              }}
            >

              <TableCell>{task.title}</TableCell>

              <TableCell>{task.employee?.name}</TableCell>

              <TableCell>{task.difficulty}</TableCell>

              <TableCell>

                <Chip
                  label={task.status}
                  color={task.status === "COMPLETED" ? "success" : "warning"}
                  variant="outlined"
                />

              </TableCell>

              <TableCell>

                {task.status === "PENDING" && (

                  <Button
                    variant="contained"
                    color="success"
                    sx={{
                      borderRadius: 2,
                      textTransform: "none",
                      fontWeight: "bold"
                    }}
                    onClick={() => completeTask(task.id)}
                  >
                    Complete
                  </Button>

                )}

              </TableCell>

            </TableRow>

          ))}

        </TableBody>

      </Table>

    </Paper>

  );
}

export default TaskTable;