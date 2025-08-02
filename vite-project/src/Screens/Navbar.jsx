
import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import AddBoxIcon from '@mui/icons-material/AddBox';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
const navigate = useNavigate();

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color="warning">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          {/* Logo or title */}
          <Typography variant="h4" component="div">
            Manage Employees
          </Typography>

          {/* Action buttons */}
          <Box>
            <Button startIcon={<DeleteIcon />} color="white" sx={{ mr: 4 }}>
              Delete
            </Button>
            <Button onClick={()=>navigate("/createuser")} startIcon={<AddBoxIcon />} color="gray" variant="outlined">
              Add New Employee
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
