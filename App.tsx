
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import RegistrationPage from './pages/RegistrationPage';
import LoginPage from './pages/LoginPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import CreateLibraryPage from './pages/CreateLibraryPage';
import AdminDashboard from './pages/AdminDashboard';
import LibraryDetailsPage from './pages/LibraryDetailsPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register/verify-email" element={<VerifyEmailPage />} />
          <Route path="/setup-library" element={<CreateLibraryPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/library/:id" element={<LibraryDetailsPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default App;
