import React from 'react';
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Box } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 240;

const Sidebar = ({ open }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Users', icon: <PeopleIcon />, path: '/users' },
    { text: 'Products', icon: <ShoppingCartIcon />, path: '/products' },
  ];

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
        <List sx={{ p: 0 }}> {/* 🛠️ ပိုသန့်သွားအောင် padding ဖြုတ်လိုက်ပါတယ် */}
          {menuItems.map((item) => {
            const isActive = item.path === '/' 
              ? location.pathname === '/' 
              : location.pathname.startsWith(item.path);

            return (
              <ListItemButton
                key={item.text}
                onClick={() => navigate(item.path)}
                sx={{
                  minHeight: 52, // ခလုတ်ကို အနည်းငယ် ပိုမြင့်ပေးထားပါတယ်
                  justifyContent: open ? 'initial' : 'center',
                  px: 2.5,
                  borderRadius: 0, // မျဉ်းဖြောင့်ဒီဇိုင်းဖြစ်လို့ ထောင့်ဝိုင်း ဖြုတ်လိုက်ပါတယ်
                  position: 'relative', // indicator line ရေးဖို့ အောက်ခံပြင်ဆင်ခြင်း
                  
                  // 🛠️ နှိပ်ထားတဲ့ Active ခလုတ်ရဲ့ Background ဒီဇိုင်းအသစ် (အရမ်းဖျော့တဲ့ အရောင်ပြောင်းထားပါတယ်)
                  bgcolor: isActive ? 'action.selected' : 'transparent', 
                  color: isActive ? 'primary.main' : 'text.secondary',
                  
                  '&:hover': {
                    bgcolor: 'action.hover',
                    color: 'text.primary',
                    '& .MuiListItemIcon-root': { color: 'primary.main' } // Hover တင်ရင် Icon လင်းလာမယ်
                  },

                  // 🛠️ ဒါက အဓိက အချက်ပါ - Active ဖြစ်ရင် ဘယ်ဘက်မှာ မျဉ်းကြောင်းလေး ထည့်တဲ့ ဒီဇိုင်း
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: isActive ? '4px' : '0px', // Active ဖြစ်မှ 4px မျဉ်းကြောင်း ပေါ်မယ်
                    bgcolor: 'primary.main', // Theme ရဲ့ အပြာရောင် မျဉ်းကြောင်း
                    transition: '0.2s ease',
                  }
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 3 : 'auto',
                    justifyContent: 'center',
                    // Active ဖြစ်ရင် Icon ကိုပဲ အရောင်လင်းစေမယ်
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
                      fontWeight: isActive ? 600 : 500, // Active ဖြစ်ရင် စာလုံး အနည်းငယ် ထူမယ်
                      fontSize: '0.9rem', // စာလုံး အရွယ်အစားကို သန့်ပြန့်အောင် ညှိထားပါတယ်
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