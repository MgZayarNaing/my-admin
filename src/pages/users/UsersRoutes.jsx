import React from 'react';
import { Routes, Route } from 'react-router-dom';
import UsersLists from './view/UsersLists';
import UsersCreate from './entry/UsersCreate';
import UserUpdate from './entry/UserUpdate';
import UsersDetail from './view/UsersDetail';

const UsersRoutes = () => {
  return (
    <Routes>
      {/* URL: /users ဖြစ်ရင် ပြမယ့် Component */}
      <Route index element={<UsersLists />} /> 
      
      {/* URL: /users/create ဖြစ်ရင် ပြမယ့် Component */}
      <Route path="create" element={<UsersCreate />} /> 
      
      {/* URL: /users/edit/:id ဖြစ်ရင် ပြမယ့် Component */}
      <Route path="edit/:id" element={<UserUpdate />} /> 
      
      {/* URL: /users/:id ဖြစ်ရင် ပြမယ့် Component */}
      <Route path=":id" element={<UsersDetail />} /> 
    </Routes>
  );
};

export default UsersRoutes;