import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PropertyListing from './pages/PropertyListing';
import PropertyDetail from './pages/PropertyDetail';
import Dashboard from './pages/Dashboard';
import RegistrationPage from './pages/RegistrationPage';
import UserProfile from './pages/UserProfile';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/properties" element={<PropertyListing />} />
      <Route path="/properties/:id" element={<PropertyDetail />} />
      <Route path="/admin/dashboard" element={<Dashboard />} />
      <Route path="/register" element={<RegistrationPage />} />
      <Route path="/profile/:id" element={<UserProfile />} />
    </Routes>
  );
}

export default App;