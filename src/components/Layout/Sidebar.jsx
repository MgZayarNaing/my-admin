import React from 'react';
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Box } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import MovieIcon from '@mui/icons-material/Movie'; // ရုပ်ရှင်အတွက် icon အသစ်
import { useNavigate, useLocation } from 'react-router-dom';
import TheaterComedyIcon from '@mui/icons-material/TheaterComedy';

const drawerWidth = 240;

const Sidebar = ({ open }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // 🛠️ LocalStorage ထဲက ဝင်ထားတဲ့ အသုံးပြုသူရဲ့ Permissions ကို ဆွဲထုတ်ယူခြင်း
  const userPermissions = JSON.parse(localStorage.getItem("permissions") || "[]");

  // Menu List (ဒီမှာ permission key တွေ တစ်ခါတည်း သတ်မှတ်ထားပါတယ်)
  const menuItems = [
    { 
      text: 'Dashboard', 
      icon: <DashboardIcon />, 
      path: '/',
      permission: null // ဘယ်သူမဆို ဝင်ကြည့်ခွင့်ရှိတယ်
    },
    { 
      text: 'Users', 
      icon: <PeopleIcon />, 
      path: '/users',
      permission: 'accounts.view_user' // ဒီ permission ရှိမှ ပေါ်မယ်
    },
  { 
      text: 'Casts', 
      icon: <TheaterComedyIcon />, // 💡 ဒါမှမဟုတ် PeopleIcon ပြန်သုံးလည်း ရပါတယ်
      path: '/casts', 
      permission: 'api.view_cast' // 🔐 API Response ထဲက တကယ့် permission ဖြစ်ပါတယ်
    },
  ];

  // 🛠️ ယူဇာမှာ ရှိတဲ့ permission အလိုက် Menu Items များကို စစ်ထုတ်ခြင်း
  const allowedMenuItems = menuItems.filter(item => {
    if (!item.permission) return true; // permission စစ်စရာမလိုရင် ပေးပြမယ်
    return userPermissions.includes(item.permission); // ရှိရင် ပြမယ်၊ မရှိရင် ဖျောက်မယ်
  });

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open ? drawerWidth : 64,
        flexShrink: 0,
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        overflowX: 'hidden', 
        transition: (theme) => theme.transitions.create('width', {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen,
        }),
        '& .MuiDrawer-paper': {
          width: open ? drawerWidth : 64,
          overflowX: 'hidden', 
          boxSizing: 'border-box',
          transition: (theme) => theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflowY: 'auto', overflowX: 'hidden' }}> 
        <List sx={{ p: 0 }}>
          {allowedMenuItems.map((item) => {
            const isActive = item.path === '/' 
              ? location.pathname === '/' 
              : location.pathname.startsWith(item.path);

            return (
              <ListItemButton
                key={item.text}
                onClick={() => navigate(item.path)}
                sx={{
                  minHeight: 52,
                  justifyContent: open ? 'initial' : 'center',
                  px: 2.5,
                  borderRadius: 0,
                  position: 'relative',
                  bgcolor: isActive ? 'action.selected' : 'transparent', 
                  color: isActive ? 'primary.main' : 'text.secondary',
                  
                  '&:hover': {
                    bgcolor: 'action.hover',
                    color: 'text.primary',
                    '& .MuiListItemIcon-root': { color: 'primary.main' }
                  },

                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: isActive ? '4px' : '0px',
                    bgcolor: 'primary.main',
                    transition: '0.2s ease',
                  }
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 3 : 'auto',
                    justifyContent: 'center',
                    color: isActive ? 'primary.main' : 'text.secondary', 
                    transition: 'color 0.2s ease',
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                
                <ListItemText 
                  primary={item.text} 
                  sx={{ 
                    opacity: open ? 1 : 0,
                    display: open ? 'block' : 'none', 
                    width: open ? 'auto' : 0, 
                    '& .MuiTypography-root': {
                      fontWeight: isActive ? 600 : 500,
                      fontSize: '0.9rem',
                    }
                  }} 
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;