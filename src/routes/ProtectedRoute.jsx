import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // localStorage ထဲမှာ token ရှိ၊ မရှိ စစ်တာပါ (သင့်စနစ်အလိုက် ပြင်နိုင်ပါတယ်)
  const isAuthenticated = localStorage.getItem("token"); 

  // Login ဝင်ထားရင် Outlet (အောက်က Page တွေ) ကို ပေးဝင်မယ်
  // Login မဝင်ရသေးရင် /login Page ဆီ ပြန်မောင်းထုတ်မယ် (Redirect)
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;