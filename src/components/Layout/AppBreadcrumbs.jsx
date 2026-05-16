import React from 'react';
import { Breadcrumbs, Link, Typography, Box } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import HomeIcon from '@mui/icons-material/Home';

const AppBreadcrumbs = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // လက်ရှိ URL ကို '/' တွေဖြတ်ပြီး Array ပြောင်းလိုက်တာပါ (ဥပမာ- '/users/list' -> ['users', 'list'])
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <Box sx={{ mb: 3 }}>
      <Breadcrumbs 
        separator={<NavigateNextIcon fontSize="small" />} 
        aria-label="breadcrumb"
      >
        {/* ၁။ အမြဲတမ်း ပထမဆုံးမှာ ရှိနေမယ့် Dashboard Link */}
        <Link
          underline="hover"
          sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', color: 'text.secondary', fontSize: '0.85rem' }}
          color="inherit"
          onClick={() => navigate('/')}
        >
          <HomeIcon sx={{ mr: 0.5, fontSize: '1.1rem' }} />
          Dashboard
        </Link>

        {/* ၂။ URL Path အလိုက် နောက်က Link တွေကို အလိုအလျောက် ပတ်ထုတ်ပေးခြင်း */}
        {pathnames.map((value, index) => {
          const last = index === pathnames.length - 1;
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;

          // စာသားရဲ့ ပထမဆုံးစာလုံးကို အကြီးပြောင်းပေးတာပါ (ဥပမာ- users -> Users)
          const displayName = value.charAt(0).toUpperCase() + value.slice(1);

          return last ? (
            <Typography 
              key={to} 
              color="text.primary" 
              sx={{ fontWeight: 600, fontSize: '0.85rem' }}
            >
              {displayName}
            </Typography>
          ) : (
            <Link
              key={to}
              underline="hover"
              color="inherit"
              sx={{ cursor: 'pointer', fontSize: '0.85rem' }}
              onClick={() => navigate(to)}
            >
              {displayName}
            </Link>
          );
        })}
      </Breadcrumbs>
    </Box>
  );
};

export default AppBreadcrumbs;