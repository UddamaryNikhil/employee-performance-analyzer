import React, { useState, useEffect } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { Link, useLocation } from "react-router-dom";
import API from "../services/api";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import AssignmentIcon from "@mui/icons-material/Assignment";
import LeaderboardIcon from "@mui/icons-material/Leaderboard";

function Dashboard({ children }) {

  const [darkMode, setDarkMode] = useState(false);

  const [totalEmployees, setTotalEmployees] = useState(0);
  const [completedTasks, setCompletedTasks] = useState(0);
  const [pendingTasks, setPendingTasks] = useState(0);
  const [topPerformer, setTopPerformer] = useState("");

  const location = useLocation();

  const toggleMode = () => {
    setDarkMode(!darkMode);
  };

  const loadDashboardData = async () => {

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

      console.error("Dashboard loading error:", error);

    }

  };

  useEffect(() => {

    loadDashboardData();

    const refresh = () => loadDashboardData();

    window.addEventListener("taskUpdated", refresh);

    return () => {
      window.removeEventListener("taskUpdated", refresh);
    };

  }, []);

  const linkStyle = (path) => ({
    color: "white",
    textDecoration: "none",
    padding: "10px",
    borderRadius: "6px",
    background: location.pathname === path ? "#1f2937" : "transparent"
  });

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        background: darkMode ? "#111827" : "#f5f7fb",
        color: darkMode ? "white" : "black"
      }}
    >

      {/* Sidebar */}

      <Box
        sx={{
          width: "240px",
          background: "#111827",
          color: "white",
          padding: "25px"
        }}
      >

        <Typography variant="h5" sx={{ fontWeight: "bold", marginBottom: 4 }}>
          EP Analyzer
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

  <Link to="/" style={linkStyle("/")}>
    <Box sx={{display:"flex", alignItems:"center", gap:1}}>
      <DashboardIcon/>
      Dashboard
    </Box>
  </Link>

  <Link to="/employees" style={linkStyle("/employees")}>
    <Box sx={{display:"flex", alignItems:"center", gap:1}}>
      <PeopleIcon/>
      Employees
    </Box>
  </Link>

  <Link to="/tasks" style={linkStyle("/tasks")}>
    <Box sx={{display:"flex", alignItems:"center", gap:1}}>
      <AssignmentIcon/>
      Tasks
    </Box>
  </Link>

  <Link to="/leaderboard" style={linkStyle("/leaderboard")}>
    <Box sx={{display:"flex", alignItems:"center", gap:1}}>
      <LeaderboardIcon/>
      Leaderboard
    </Box>
  </Link>

</Box>

      </Box>

      {/* Main Content */}

      <Box sx={{ flex: 1 }}>

        {/* Top Header */}

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px",
            background: darkMode ? "#1f2937" : "white",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}
        >

          <Typography variant="h6">
            Employee Performance Dashboard
          </Typography>

          <IconButton onClick={toggleMode}>
            <DarkModeIcon />
          </IconButton>

        </Box>

        {/* Page Content */}

        <Box sx={{ padding: "40px" }}>
          {children}
        </Box>

      </Box>

    </Box>
  );
}

export default Dashboard;