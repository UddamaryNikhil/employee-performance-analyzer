import React, { useState, useEffect } from "react";
import { Box, Paper, Typography } from "@mui/material";
import API from "../services/api";

import PeopleIcon from "@mui/icons-material/People";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

function Card({ title, value, icon, color }) {
  return (
    <Paper
      elevation={3}
      sx={{
        padding: 3,
        borderRadius: 3,
        flex: 1,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: 6
        }
      }}
    >
      <Box>
        <Typography color="text.secondary">{title}</Typography>

        <Typography variant="h4" sx={{ fontWeight: "bold" }}>
          {value}
        </Typography>
      </Box>

      <Box sx={{ fontSize: 40, color: color }}>
        {icon}
      </Box>
    </Paper>
  );
}

function AnalyticsCards() {

  const [totalEmployees, setTotalEmployees] = useState(0);
  const [completedTasks, setCompletedTasks] = useState(0);
  const [pendingTasks, setPendingTasks] = useState(0);
  const [topPerformer, setTopPerformer] = useState("-");

  const loadData = async () => {

    try {

      const employeesRes = await API.get("/employees");
      const tasksRes = await API.get("/tasks");
      const leaderboardRes = await API.get("/leaderboard");

      const employees = employeesRes.data;
      const tasks = tasksRes.data;
      const leaderboard = leaderboardRes.data;

      setTotalEmployees(employees.length);

      const completed = tasks.filter(t => t.status === "COMPLETED").length;
      const pending = tasks.filter(t => t.status === "PENDING").length;

      setCompletedTasks(completed);
      setPendingTasks(pending);

      if (leaderboard.length > 0) {
        setTopPerformer(leaderboard[0].employeeName);
      }

    } catch (error) {
      console.error(error);
    }

  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        gap: 3,
        marginBottom: 5
      }}
    >
      <Card
        title="Total Employees"
        value={totalEmployees}
        icon={<PeopleIcon />}
        color="#6366F1"
      />

      <Card
        title="Completed Tasks"
        value={completedTasks}
        icon={<CheckCircleIcon />}
        color="#16A34A"
      />

      <Card
        title="Pending Tasks"
        value={pendingTasks}
        icon={<PendingActionsIcon />}
        color="#F59E0B"
      />

      <Card
        title="Top Performer"
        value={topPerformer}
        icon={<EmojiEventsIcon />}
        color="#9333EA"
      />
    </Box>
  );
}

export default AnalyticsCards;