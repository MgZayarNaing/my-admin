import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // navigate သုံးဖို့ ထည့်သွင်းခြင်း
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  IconButton, 
  Box, 
  Menu, 
  MenuItem, 
  Avatar, 
  Divider, 
  ListItemIcon, 
  ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import LogoutIcon from '@mui/icons-material/Logout';

const Navbar = ({ toggleDrawer }) => {
  const navigate = useNavigate(); // hook ကို သတ်မှတ်ခြင်း
  
  // Profile Menu အဖွင့်အပိတ်အတွက် State
  const [anchorEl, setAnchorEl] = useState(null);
  const openMenu = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  // 🚪 Logout စနစ် လုပ်ဆောင်ချက်
  const handleLogout = () => {
    handleClose(); // menu ကို အရင်ပိတ်မယ်
    
    // ၁။ localStorage ထဲက token ကို ဖျက်ချမယ်
    localStorage.removeItem("token");
    
    // ၂။ Login Page ဆီ ချက်ချင်း ပြန်မောင်းထုတ်မယ် (replace: true ခံပြီး)
    navigate('/auth/login', { replace: true });
  };

  return (
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar>
        {/* ၁။ Logo အပိုင်း */}
        <Box
          component="img"
          sx={{
            height: 40,
            width: 40,
            mr: 2,
            borderRadius: '10%',
          }}
          alt="Logo"
          src="/vite.svg" 
        />

        {/* ၂။ Sidebar အဖွင့်အပိတ် Button */}
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={toggleDrawer}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        {/* ၃။ Title စာသား */}
        <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
          Admin Dashboard
        </Typography>

        {/* ၄။ Profile Button နဲ့ Dropdown Arrow */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            onClick={handleClick}
            size="small"
            sx={{ 
              color: 'inherit',
              borderRadius: '8px',
              p: '4px 8px',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)'
              }
            }}
            aria-controls={openMenu ? 'profile-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={openMenu ? 'true' : undefined}
          >
            <Avatar sx={{ width: 32, height: 32, mr: 1, bgcolor: 'secondary.main' }}>Z</Avatar>
            <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' } }}>
              Zayar Naing
            </Typography>
            <KeyboardArrowDownIcon sx={{ ml: 0.5 }} />
          </IconButton>

          {/* ၅။ Dropdown Menu List အပြင်အဆင် */}
          <Menu
            anchorEl={anchorEl}
            id="profile-menu"
            open={openMenu}
            onClose={handleClose}
            onClick={handleClose}
            PaperProps={{
              elevation: 0,
              sx: {
                overflow: 'visible',
                filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.15))',
                mt: 1.5,
                width: 220,
                p: 0,
                borderRadius: '10px',
                '&:before': {
                  content: '""',
                  display: 'block',
                  position: 'absolute',
                  top: 0,
                  right: 14,
                  width: 10,
                  height: 10,
                  bgcolor: 'background.paper',
                  transform: 'translateY(-50%) rotate(45deg)',
                  zIndex: 0,
                },
              },
            }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            {/* User Profile Header */}
            <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar sx={{ width: 40, height: 40, bgcolor: 'secondary.main' }}>Z</Avatar>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Zayar Naing
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  zayar@example.com
                </Typography>
              </Box>
            </Box>
            
            <Divider sx={{ mb: 1 }} />
            
            {/* Menu Items */}
            <MenuItem onClick={handleClose} sx={{ px: 2, py: 1 }}>
              <ListItemIcon>
                <PersonOutlinedIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="My Profile" />
            </MenuItem>

            <MenuItem onClick={handleClose} sx={{ px: 2, py: 1 }}>
              <ListItemIcon>
                <SettingsOutlinedIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Account Setting" />
            </MenuItem>
            
            {/* 🚪 Logout Function ချိတ်ဆက်ပြီးသော နေရာ */}
            <MenuItem 
              onClick={handleLogout} 
              sx={{ px: 2, py: 1, color: 'error.main' }} // စာသားလေးပါ နီသွားအောင် အရောင်ထည့်ပေးထားပါတယ်
            >
              <ListItemIcon>
                <LogoutIcon fontSize="small" color="error" />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;