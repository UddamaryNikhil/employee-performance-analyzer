import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./components/Dashboard";
import Leaderboard from "./components/LeaderboardComponent";
import AnalyticsCards from "./components/AnalyticsCards";
import PerformanceChart from "./components/PerformanceChart";
import AddEmployee from "./components/AddEmployee";
import AddTask from "./components/AddTask";
import EmployeeTable from "./components/EmployeeTable";
import ExportReport from "./components/ExportReport";
import TaskTable from "./components/TaskTable";
function Home(){
  return(
    <>
      <ExportReport/>
      <AnalyticsCards/>
      <PerformanceChart/>
      <Leaderboard/>
    </>
  )
}

function Employees(){
  return(
    <>
      <AddEmployee/>
      <EmployeeTable/>
    </>
  )
}

function Tasks(){
  return(
    <>
      <AddTask/>
    </>
  )
}

function App(){

  return(

    <Router>

      <Dashboard>

        <Routes>

          <Route path="/" element={<Home/>} />

          <Route path="/employees" element={<Employees/>} />

          <Route path="/tasks" element={<Tasks/>} />

          <Route path="/leaderboard" element={<Leaderboard/>} />

        </Routes>

        <TaskTable/>3

      </Dashboard>

    </Router>

  )

}

export default App;