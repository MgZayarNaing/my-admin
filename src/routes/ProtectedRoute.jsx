import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

/**
 * @param {string} requiredPermission - ဒီ Route စာမျက်နှာထဲဝင်ဖို့ လိုအပ်တဲ့ ခွင့်ပြုချက်ချက်ကုဒ် (Optional)
 */
const ProtectedRoute = ({ requiredPermission }) => {
  // localStorage ထဲက API ကပေးလိုက်တဲ့ တkယ့် access token ကို စစ်ဆေးခြင်း
  const isAuthenticated = localStorage.getItem("token"); 

  // ၁။ Login လုံးဝမဝင်ရသေးရင် /login Page ဆီ ပြန်မောင်းထုတ်မယ်
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // ၂။ အကယ်၍ ဝင်မယ့် Route စာမျက်နှာက Permission တောင်းခံထားရင် ထပ်စစ်မယ်
  if (requiredPermission) {
    const userPermissions = JSON.parse(localStorage.getItem("permissions") || "[]");
    const hasAccess = userPermissions.includes(requiredPermission);

    // ခွင့်ပြုချက် လုံးဝမရှိရင် Dashboard (/) ဆီကို ပြန်ပို့ပစ်လိုက်မယ်
    if (!hasAccess) {
      return <Navigate to="/" replace />;
    }
  }

  // အားလုံးကိုက်ညီရင် သက်ဆိုင်ရာ Page ဆီ ဆက်သွားခွင့်ပြုမယ်
  return <Outlet />;
};

export default ProtectedRoute;