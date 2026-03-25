import React, { useEffect, useState } from "react";
import { Paper, Typography } from "@mui/material";
import API from "../services/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function PerformanceChart() {

  const [data, setData] = useState([]);

  const loadLeaderboard = async () => {
    try {

      const res = await API.get("/leaderboard");

      setData(res.data);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadLeaderboard();
  }, []);

  return (

    <Paper
      elevation={3}
      sx={{
        padding: 4,
        borderRadius: 3,
        marginBottom: 5
      }}
    >

      <Typography
        variant="h6"
        sx={{ marginBottom: 3, fontWeight: "bold" }}
      >
        Employee Performance Analytics
      </Typography>

      <ResponsiveContainer width="100%" height={350}>

        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />

          <XAxis
            dataKey="employeeName"
            tick={{ fontSize: 12 }}
          />

          <YAxis />

          <Tooltip
            cursor={{ fill: "#f3f4f6" }}
          />

          <Bar
            dataKey="score"
            fill="#6366F1"
            radius={[8, 8, 0, 0]}
            animationDuration={1500}
          />

        </BarChart>

      </ResponsiveContainer>

    </Paper>

  );

}

export default PerformanceChart;