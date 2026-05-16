import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import Dashboard from '../pages/dashboard/Dashboard';
import UsersRoutes from '../pages/users/UsersRoutes';
import Products from '../pages/products/Products';
import AuthRoutes from '../pages/auth/AuthRoutes';
import ProtectedRoute from './ProtectedRoute';

const AppRoutes = () => {
  const isAuthenticated = localStorage.getItem("token");

  return (
    <Routes>
      {/* Login ဝင်ထားပြီးသားလူဆိုရင် /auth/login သွားရင် Dashboard (/) ဆီ ပြန်ပို့မယ် */}
      <Route 
        path="auth/*" 
        element={isAuthenticated ? <Navigate to="/" replace /> : <AuthRoutes />} 
      />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="users/*" element={<UsersRoutes />} />
          <Route path="products" element={<Products />} />
        </Route>
      </Route>

      {/* ကျန်တဲ့ URL အမှားတွေအားလုံးကို စစ်ဆေးမယ် */}
      <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/auth/login"} replace />} />
    </Routes>
  );
};

export default AppRoutes;