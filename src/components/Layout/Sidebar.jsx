import React from 'react';
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Box } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 240;

const Sidebar = ({ open }) => {
  const navigate = useNavigate();

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Users', icon: <PeopleIcon />, path: '/users' },
    { text: 'Products', icon: <ShoppingCartIcon />, path: '/products' },
  ];

  return (
    <Drawer
      variant="permanent" // အမြဲတမ်းရှိနေစေဖို့ permanent ကို ပြန်ပြောင်းပါ
      sx={{
        width: open ? drawerWidth : 64, // open ဖြစ်ရင် ၂၄၀၊ ပိတ်ရင် ၆၄ (icon width)
        flexShrink: 0,
        transition: 'width 0.3s', // animation ချောမွေ့စေရန်
        '& .MuiDrawer-paper': {
          width: open ? drawerWidth : 64, // paper width ကိုပါ လိုက်ပြင်ပေးရမယ်
          overflowX: 'hidden', // width ကျဉ်းသွားရင် စာသားတွေ ပိုမထွက်လာအောင်
          transition: 'width 0.3s',
          boxSizing: 'border-box',
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto' }}>
        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.text}
              onClick={() => navigate(item.path)}
              sx={{
                minHeight: 48,
                justifyContent: open ? 'initial' : 'center',
                px: 2.5,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 3 : 'auto',
                  justifyContent: 'center',
                }}
              >
                {item.icon}
              </ListItemIcon>
              {/* Sidebar ပွင့်နေမှ စာသားပြမယ်၊ ပိတ်ထားရင် ဖျောက်ထားမယ် */}
              <ListItemText 
                primary={item.text} 
                sx={{ opacity: open ? 1 : 0 }} 
              />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;