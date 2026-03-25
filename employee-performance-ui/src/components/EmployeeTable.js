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
  Button,
  Dialog,
  DialogTitle,
  DialogActions
} from "@mui/material";

function EmployeeTable(){

  const [employees, setEmployees] = useState([]);

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const loadEmployees = () => {
    API.get("/employees").then(res=>{
      setEmployees(res.data);
    });
  };

  useEffect(()=>{
    loadEmployees();
  },[])

  const handleDeleteClick = (id) => {
    setSelectedEmployee(id);
    setOpenDialog(true);
  };

  const handleCancel = () => {
    setOpenDialog(false);
    setSelectedEmployee(null);
  };

  const handleConfirmDelete = async () => {
    try{

      await API.delete(`/employees/${selectedEmployee}`);

      loadEmployees();

      setOpenDialog(false);
      setSelectedEmployee(null);

    }catch(error){
      console.error("Error deleting employee:", error);
    }
  };

  return(

    <Paper sx={{padding:4, borderRadius:3, marginBottom:5}}>

      <Typography variant="h5" sx={{marginBottom:3}}>
        Employees
      </Typography>

      <Table>

        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Department</TableCell>
            <TableCell>Role</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>

          {employees.map(emp=>(
            <TableRow key={emp.id}>
              <TableCell>{emp.id}</TableCell>
              <TableCell>{emp.name}</TableCell>
              <TableCell>{emp.department}</TableCell>
              <TableCell>{emp.role}</TableCell>

              <TableCell>

                <Button
                  variant="contained"
                  color="error"
                  sx={{
                    borderRadius:2,
                    textTransform:"none",
                    fontWeight:"bold"
                  }}
                  onClick={()=>handleDeleteClick(emp.id)}
                >
                  Delete
                </Button>

              </TableCell>

            </TableRow>
          ))}

        </TableBody>

      </Table>

      {/* Delete Confirmation Dialog */}

      <Dialog open={openDialog} onClose={handleCancel}>

        <DialogTitle>
          Are you sure you want to delete this employee?
        </DialogTitle>

        <DialogActions>

          <Button onClick={handleCancel}>
            Cancel
          </Button>

          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
          >
            Delete
          </Button>

        </DialogActions>

      </Dialog>

    </Paper>

  )

}

export default EmployeeTable