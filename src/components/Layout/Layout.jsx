import React, { useState } from 'react';
import { Box, CssBaseline, Toolbar } from '@mui/material';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

// 🛠️ စောစောက ဆောက်ခဲ့တဲ့ Breadcrumbs ကို Import လုပ်ပါတယ်
import AppBreadcrumbs from './AppBreadcrumbs'; 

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

      {/* Main Content Area */}
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          p: 3, 
          bgcolor: '#f8fafc', // Dashboard တွေမှာ အသုံးများတဲ့ Background အရောင်ဖျော့လေး ပြောင်းပေးထားပါတယ်
          minHeight: '100vh' 
        }}
      >
        <Toolbar />
        
        {/* 🛠️ ရောက်နေတဲ့ Page အလိုက် လမ်းကြောင်းပြပေးမယ့် Breadcrumbs Component */}
        <AppBreadcrumbs />

        {/* တကယ့် Page Content များ လာပေါ်မည့်နေရာ */}
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;