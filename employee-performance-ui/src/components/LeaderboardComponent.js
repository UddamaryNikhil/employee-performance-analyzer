import React, { useEffect, useState } from "react";
import API from "../services/api";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Chip,
  Box
} from "@mui/material";

function Leaderboard() {

  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    API.get("/leaderboard").then(res => {
      setLeaders(res.data);
    });
  }, []);

  return (
    <Paper
      elevation={4}
      sx={{
        padding: 4,
        borderRadius: 3
      }}
    >

      <Typography
        variant="h4"
        sx={{ marginBottom: 3, fontWeight: 600 }}
      >
        Performance Leaderboard
      </Typography>

      <Table>

        <TableHead>
          <TableRow sx={{ background: "#f1f5f9" }}>
            <TableCell><strong>Rank</strong></TableCell>
            <TableCell><strong>Employee</strong></TableCell>
            <TableCell><strong>Score</strong></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {leaders.map((l, index) => (

            <TableRow key={index} hover>

              <TableCell>
                <Chip
                  label={`#${index + 1}`}
                  color={index === 0 ? "success" : "primary"}
                />
              </TableCell>

              <TableCell>
                <Typography fontWeight={600}>
                  {l.employeeName}
                </Typography>
              </TableCell>

              <TableCell>
                <Box
                  sx={{
                    fontWeight: 700,
                    color: "#2563eb",
                    fontSize: "18px"
                  }}
                >
                  {l.score}
                </Box>
              </TableCell>

            </TableRow>

          ))}
        </TableBody>

      </Table>

    </Paper>
  );
}

export default Leaderboard;