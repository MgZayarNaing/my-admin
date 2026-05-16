import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CastsList from './view/CastsList';
import CastsCreate from './entry/CastsCreate';
import CastsDetail from './view/CastsDetail';
import CastsUpdate from './entry/CastsUpdate';


const CastsRoutes = () => {
  return (
    <Routes>
      <Route index element={<CastsList />} /> 
      
      <Route path="create" element={<CastsCreate />} /> 
      
      <Route path="edit/:id" element={<CastsUpdate />} /> 
      
      <Route path=":id" element={<CastsDetail />} /> 
    </Routes>
  );
};

export default CastsRoutes;