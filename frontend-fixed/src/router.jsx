import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Auth from './pages/Auth';
import AddRecipe from './pages/AddRecipe';
import Search from './pages/Search';
import ProtectedRoute from './components/ProtectedRoute';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/auth" element={<Auth />} />
    <Route path="/search" element={<Search />} />
    <Route
      path="/add"
      element={
        <ProtectedRoute>
          <AddRecipe />
        </ProtectedRoute>
      }
    />
  </Routes>
);

export default AppRoutes;
