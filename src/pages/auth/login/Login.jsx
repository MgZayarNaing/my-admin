import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ENDPOINT } from '../../../endpoints/endpoints'; // သင့် file path အလိုက် ပြင်ဆင်ပါ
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
  Alert,
  CircularProgress
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

const Login = () => {
  const navigate = useNavigate();
  
  // Input & Status States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleClickShowPassword = () => setShowPassword(!showPassword);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    // Client-side Validation စစ်ဆေးခြင်း
    if (!email.trim() || !password.trim()) {
      setErrorMsg("Username သို့မဟုတ် Password လိုအပ်နေပါသည်");
      return;
    }

    setLoading(true);

    try {
      // Backend API သို့ တောင်းဆိုမှုပြုလုပ်ခြင်း
      // API က email နေရာမှာ username တောင်းတာမျိုးဖြစ်နိုင်လို့ Object ထဲမှာ တိုက်ရိုက်ထည့်ပေးထားပါတယ်
      const response = await axios.post(ENDPOINT.AUTH.LOGIN, {
        email: email.trim(),
        password: password.trim()
      });

      const data = response.data;

      if (data?.tokens?.access) {
        // Token များနှင့် User အချက်အလက်များကို localStorage တွင် သိမ်းဆည်းခြင်း
        localStorage.setItem("token", data.tokens.access);
        localStorage.setItem("refresh_token", data.tokens.refresh);
        localStorage.setItem("user_info", JSON.stringify(data.user));
        localStorage.setItem("permissions", JSON.stringify(data.tokens.user_details.permissions));

        // အောင်မြင်ရင် Dashboard (/) သို့ သွားမည်
        navigate('/', { replace: true });
      } else {
        setErrorMsg("စနစ်အတွင်းသို့ ဝင်ရောက်ရန် တုံ့ပြန်မှု တိုကင်န် မရရှိပါ");
      }

    } catch (error) {
      // API Error တက်လာပါက Response ထဲက စာသားကို ပြပေးခြင်း
      if (error.response && error.response.data) {
        // Backend က ပို့ပေးတဲ့ custom message သို့မဟုတ် error စာသားကို ယူပါတယ်
        const backendError = error.response.data.message || error.response.data.error || "Login တောင်းဆိုမှု မအောင်မြင်ပါ";
        setErrorMsg(backendError);
      } else {
        setErrorMsg("ဆာဗာနှင့် ချိတ်ဆက်မှု မရရှိနိုင်ပါ သို့မဟုတ် ကွန်ရက်ချို့ယွင်းနေပါသည်");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: '#f1f5f9',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Container maxWidth="xs"> 
        <Paper
          elevation={1}
          sx={{
            p: 4,
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
          }}
        >
          <Box
            sx={{
              backgroundColor: '#0f172a',
              color: 'white',
              p: 1,
              borderRadius: '8px',
              mb: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LockOutlinedIcon sx={{ fontSize: 20 }} />
          </Box>

          <Typography component="h1" variant="h6" sx={{ fontWeight: 700, mb: 0.5, color: '#0f172a' }}>
            Sign In
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 2 }}>
            Enter your credentials to access your account
          </Typography>

          {/* 🛠️ Error ပြသရန် Alert Box */}
          {errorMsg && (
            <Alert severity="error" sx={{ width: '100%', mb: 2, py: 0, borderRadius: '6px', fontSize: '0.8rem' }}>
              {errorMsg}
            </Alert>
          )}

          <Box component="form" onSubmit={handleLogin} noValidate sx={{ width: '100%' }}>
            <TextField
              margin="dense"
              required
              fullWidth
              id="email"
              label="Username or Email"
              name="email"
              autoComplete="email"
              autoFocus
              size="small"
              disabled={loading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ 
                mb: 2,
                '& .MuiOutlinedInput-root': { borderRadius: '6px' },
                '& .MuiInputLabel-root': { fontSize: '0.85rem' }
              }}
            />

            <TextField
              margin="dense"
              required
              fullWidth
              name="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              id="password"
              autoComplete="current-password"
              size="small"
              disabled={loading}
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
                      disabled={loading}
                    >
                      {showPassword ? <VisibilityOff sx={{ fontSize: 18 }} /> : <Visibility sx={{ fontSize: 18 }} />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
              <FormControlLabel
                control={
                  <Checkbox 
                    value="remember" 
                    color="primary" 
                    size="small" 
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    disabled={loading}
                    sx={{ p: 0.5 }}
                  />
                }
                label={<Typography variant="caption" color="text.secondary">Remember me</Typography>}
              />
              <Link href="#" variant="caption" sx={{ textDecoration: 'none', fontWeight: 600, color: '#2563eb' }}>
                Forgot password?
              </Link>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="medium"
              disabled={loading} // 🛠️ Loading ဝင်နေချိန် ခလုတ်ထပ်နှိပ်မရအောင် လုပ်ထားခြင်း
              sx={{
                mb: 2,
                py: 1,
                borderRadius: '6px',
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '0.875rem',
                backgroundColor: '#0f172a',
                boxShadow: 'none',
                '&:hover': {
                  backgroundColor: '#1e293b',
                  boxShadow: 'none',
                },
              }}
            >
              {/* 🛠️ Loading ပြေးနေချိန်မှာ စက်ဝိုင်းလည်ပြမယ် */}
              {loading ? <CircularProgress size={24} sx={{ color: '#ffffff' }} /> : "Sign In"}
            </Button>
            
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