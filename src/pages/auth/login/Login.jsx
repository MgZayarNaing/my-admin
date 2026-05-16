import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Checkbox,
  FormControlLabel,
  Link,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

const Login = () => {
  const navigate = useNavigate();
  
  // Form State များ
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleClickShowPassword = () => setShowPassword(!showPassword);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim() && password.trim()) {
      localStorage.setItem("token", "mock_admin_token_12345");
      navigate('/', { replace: true });
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: '#f1f5f9', // မျက်စိအေးစေမယ့် Off-white မီးခိုးနုရောင် ပြောင်းထားပါတယ်
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      {/* 🛠️ maxWidth ကို sm ကနေ xs (ပိုသေးကျစ်လျစ်တဲ့ size) သို့ လျှော့ချလိုက်ပါတယ် */}
      <Container maxWidth="xs"> 
        <Paper
          elevation={1} // shadow ကို ခပ်ဖျော့ဖျော့ပဲ ထားပါတယ်
          sx={{
            p: 4, // padding ကို အနေတော်ဖြစ်အောင် လျှော့ချထားပါတယ်
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0', // ပိုသန့်သွားအောင် border အပါးလေး ခံထားပါတယ်
          }}
        >
          {/* Small Logo Icon */}
          <Box
            sx={{
              backgroundColor: '#0f172a', // Deep Slate Color
              color: 'white',
              p: 1, // icon box ကို သေးလိုက်ပါတယ်
              borderRadius: '8px',
              mb: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LockOutlinedIcon sx={{ fontSize: 20 }} />
          </Box>

          {/* စာလုံးကြီးတွေကို ပိုသေးပြီး သပ်ရပ်အောင် ညှိထားပါတယ် */}
          <Typography component="h1" variant="h6" sx={{ fontWeight: 700, mb: 0.5, color: '#0f172a' }}>
            Sign In
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 3 }}>
            Enter your credentials to access your account
          </Typography>

          {/* Login Form */}
          <Box component="form" onSubmit={handleLogin} noValidate sx={{ width: '100%' }}>
            
            {/* Email Input */}
            <TextField
              margin="dense" // အကွာအဝေးကို ကျဉ်းပေးထားပါတယ်
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              size="small" // Input Box ကို Size အသေး ပြောင်းလိုက်ပါတယ်
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ 
                mb: 2,
                '& .MuiOutlinedInput-root': { borderRadius: '6px' },
                '& .MuiInputLabel-root': { fontSize: '0.85rem' } // label code သေးသေးလေး
              }}
            />

            {/* Password Input */}
            <TextField
              margin="dense"
              required
              fullWidth
              name="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              id="password"
              autoComplete="current-password"
              size="small" // Input Box ကို Size အသေး ပြောင်းလိုက်ပါတယ်
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ 
                mb: 1.5,
                '& .MuiOutlinedInput-root': { borderRadius: '6px' },
                '& .MuiInputLabel-root': { fontSize: '0.85rem' }
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={handleClickShowPassword}
                      edge="end"
                      size="small"
                    >
                      {showPassword ? <VisibilityOff sx={{ fontSize: 18 }} /> : <Visibility sx={{ fontSize: 18 }} />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* Remember Me & Forgot Password */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
              <FormControlLabel
                control={
                  <Checkbox 
                    value="remember" 
                    color="primary" 
                    size="small" // checkbox ကို သေးလိုက်ပါတယ်
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    sx={{ p: 0.5 }}
                  />
                }
                label={<Typography variant="caption" color="text.secondary">Remember me</Typography>}
              />
              <Link href="#" variant="caption" sx={{ textDecoration: 'none', fontWeight: 600, color: '#2563eb' }}>
                Forgot password?
              </Link>
            </Box>

            {/* Sign In Button */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="medium" // ခလုတ်ကို အနေတော် size ပြောင်းပါတယ်
              sx={{
                mb: 2,
                py: 1, // အမြင့်ကို လျှော့ချထားပါတယ်
                borderRadius: '6px',
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '0.875rem',
                backgroundColor: '#0f172a', // Deep Slate ခေတ်မီအရောင်
                boxShadow: 'none',
                '&:hover': {
                  backgroundColor: '#1e293b',
                  boxShadow: 'none',
                },
              }}
            >
              Sign In
            </Button>
            
            {/* Footer Text */}
            <Typography variant="caption" color="text.secondary" display="block" align="center">
              Don't have an account?{' '}
              <Link href="#" sx={{ textDecoration: 'none', fontWeight: 600, color: '#2563eb' }}>
                Contact Admin
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;