import React from 'react';
import { Routes, Route } from 'react-router-dom';
import UsersLists from './view/UsersLists';      // မှန်ကန်သော path
import UsersDetail from './view/UsersDetail';    // မှန်ကန်သော path
import UsersCreate from './entry/UsersCreate';    // မှန်ကန်သော path
import UserUpdate from './entry/UserUpdate';      // မှန်ကန်သော path

const UsersRoutes = () => {
  return (
    <Routes>
      <Route index element={<UsersLists />} />
      <Route path="create" element={<UsersCreate />} />
      <Route path=":id" element={<UsersDetail />} />
      <Route path="edit/:id" element={<UserUpdate />} />
    </Routes>
  );
};

export default UsersRoutes;