import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router'; // Added Navigate

import LandingPage from './pages/LandingPage';
import RegistrationPage from './pages/RegistrationPage';
import LoginPage from './pages/LoginPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import CreateLibraryPage from './pages/CreateLibraryPage';
import AdminDashboard from './pages/AdminDashboard';
import LibraryDetailsPage from './pages/LibraryDetailsPage';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import axiosClient from './config/axios';
import { Loader2 } from 'lucide-react';

const App = () => {
  const [loading, setLoading] = useState(true);
  const [adminData, setAdminData] = useState(null); 
  
  useEffect(() => {
    const authenticateUser = async () => {
      try {
        const { data } = await axiosClient.get("/auth/admin/check");
        setAdminData(data.data);
      } catch(err) {
        console.log("User not authenticated or session expired");
        setAdminData(null);
      } finally {
        setLoading(false);
      }
    }
    authenticateUser();
  }, []);

  if(loading) {
    return (
      <div className='flex min-h-screen justify-center items-center bg-zinc-50'>
        <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Loading Workspace...</p>
        </div>
      </div>
    );
  }

  // Helper to check if logged in
  const isLoggedIn = !!adminData;
    
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar adminData={adminData} />

      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          
          {/* PUBLIC ROUTES (Redirect to Dashboard if already logged in) */}
          <Route 
            path="/register" 
            element={isLoggedIn ? <Navigate to="/admin/dashboard" replace /> : <RegistrationPage />} 
          />
          <Route 
            path="/login" 
            element={isLoggedIn ? <Navigate to="/admin/dashboard" replace /> : <LoginPage setAdminData={setAdminData}/>} 
          />
          <Route path="/register/verify-email" element={<VerifyEmailPage />} />
          
          
          {/* PROTECTED ROUTES (Redirect to Login if NOT logged in) */}
          {/* Note: AdminDashboard handles its own redirect internally via props check, but good to have safety here too */}
          <Route 
            path="/setup-library" 
            element={isLoggedIn ? <CreateLibraryPage /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/admin/dashboard" 
            element={isLoggedIn ? <AdminDashboard adminData={adminData}/> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/admin/library/:slug" 
            element={isLoggedIn ? <LibraryDetailsPage adminData={adminData}/> : <Navigate to="/login" replace />} 
          />
        </Routes>
      </div>

      <Footer />
    </div>
  );
};

export default App;