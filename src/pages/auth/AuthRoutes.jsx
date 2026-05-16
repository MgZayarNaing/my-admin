import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './login/Login';

const AuthRoutes = () => {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      {/* ⚠️ အဟောင်း: <Route path="*" element={<Navigate to="login" replace />} /> */}
      {/*  အတိအကျ ပြင်ရန်: */}
      <Route path="*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  );
};

export default AuthRoutes;