import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom'; // 🛠️ Navigate ပါလာပါတယ်
import ProtectedRoute from './ProtectedRoute';
import Login from '../pages/auth/login/Login';
import Layout from '../components/Layout/Layout'; 
import Dashboard from '../pages/dashboard/Dashboard';
import UsersRoutes from '../pages/users/UsersRoutes';
import CastsRoutes from '../pages/casts/CastsRoutes';

const AppRoutes = () => {
  return (
    <Routes>
      {/* 🔓 Public Route */}
      <Route path="/login" element={<Login />} />
      
      {/* 🛠️ /auth/login လို့ ဝင်လာသမျှကို /login ဆီ လမ်းကြောင်းလွှဲ (Redirect) ပေးခြင်း */}
      <Route path="/auth/login" element={<Navigate to="/login" replace />} />

      {/* 🔐 Protected Routes */}
      <Route element={<Layout />}>
        
        {/* Dashboard Page */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
        </Route>

        {/* Users Page */}
        <Route element={<ProtectedRoute requiredPermission="accounts.view_user" />}>
          <Route path="/users/*" element={<UsersRoutes />} /> 
        </Route>


        {/* Casts Page */}
        <Route element={<ProtectedRoute requiredPermission="api.view_cast" />}>
          <Route path="/casts/*" element={<CastsRoutes />} /> 
        </Route>

      </Route>
    </Routes>
  );
};

export default AppRoutes;