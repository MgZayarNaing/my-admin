import React, { useState } from 'react';
import { Box, CssBaseline, Toolbar } from '@mui/material';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  // Sidebar အဖွင့်အပိတ်အတွက် state
  const [open, setOpen] = useState(true);

  const toggleDrawer = () => {
    setOpen(!open);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      {/* Navbar ဆီသို့ toggle function ပို့ပေးခြင်း */}
      <Navbar toggleDrawer={toggleDrawer} />
      
      {/* Sidebar ဆီသို့ open state ပို့ပေးခြင်း */}
      <Sidebar open={open} />

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;