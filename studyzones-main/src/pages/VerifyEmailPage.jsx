import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams, Link } from 'react-router'; // Ensure react-router-dom is used
import { Loader2, CheckCircle, XCircle, ArrowRight, Terminal, AlertTriangle } from 'lucide-react';
import axiosClient from '../config/axios';

const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  
  // Ref to prevent useEffect running twice in React Strict Mode
  const verificationAttempted = useRef(false);
  
  const token = searchParams.get('token');

  useEffect(() => {
    // 1. Basic Validation
    if (!token) {
      setStatus('error');
      setErrorMessage('Missing verification token.');
      return;
    }

    // 2. Prevent Double Execution (Strict Mode Fix)
    if (verificationAttempted.current) return;
    verificationAttempted.current = true;

    const verifyToken = async () => {
      try {
        // Backend expects req.body.token
        await axiosClient.post(`/auth/admin/verify-registration-link`, { token });

        setStatus('success');
      } catch (err) {
        console.error("Verification Error:", err);
        setStatus('error');
        
        // 3. CORRECT ERROR EXTRACTION
        // Backend sends { error: "Message" }
        const backendError = err.response?.data?.error;
        const fallbackError = 'Verification failed. Please try again.';
        
        setErrorMessage(backendError || fallbackError);
      }
    };

    verifyToken();
  }, [token]);

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center tech-grid px-6">
      <div className="max-w-xl w-full bevel-card p-12 md:p-20 rounded-[3rem] text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 blur-3xl"></div>

        {/* LOADING STATE */}
        {status === 'loading' && (
          <div className="flex flex-col items-center">
            <div className="h-24 w-24 bg-zinc-50 border border-zinc-100 rounded-3xl flex items-center justify-center mb-12 shadow-sm animate-pulse">
              <Terminal className="w-10 h-10 text-zinc-300" />
            </div>

            <h2 className="text-3xl font-extrabold text-zinc-950 mb-4 tracking-tighter">
              Verifying Node...
            </h2>

            <p className="text-zinc-500 font-medium mb-10">
              Establishing secure connection to system core.
            </p>

            <Loader2 className="w-10 h-10 text-primary animate-spin" />
          </div>
        )}

        {/* SUCCESS STATE */}
        {status === 'success' && (
          <div className="flex flex-col items-center">
            <div className="h-24 w-24 bg-zinc-950 text-primary rounded-3xl flex items-center justify-center mb-12 shadow-2xl accent-glow">
              <CheckCircle className="w-12 h-12" />
            </div>

            <h2 className="text-4xl font-extrabold text-zinc-950 mb-6 tracking-tighter uppercase">
              Email Verified.
            </h2>

            <p className="text-zinc-500 text-lg mb-14 font-medium leading-relaxed">
              System identity confirmed. You are now authorized to initialize your first library node.
            </p>

            <Link
              to="/login" 
              className="w-full bg-zinc-950 text-white py-6 rounded-2xl text-[10px] font-bold uppercase tracking-[0.25em] btn-tactile flex items-center justify-center gap-4"
            >
              Access Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* ERROR STATE */}
        {status === 'error' && (
          <div className="flex flex-col items-center">
            <div className="h-24 w-24 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mb-12 border border-red-100">
              <XCircle className="w-12 h-12" />
            </div>

            <h2 className="text-3xl font-extrabold text-zinc-950 mb-4 tracking-tighter">
              Auth Failed.
            </h2>

            <div className="flex items-center gap-2 mb-10 bg-red-50 px-5 py-3 rounded-xl border border-red-100 w-full justify-center">
              <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
              <p className="text-red-600 font-bold text-xs uppercase tracking-wider">
                {errorMessage}
              </p>
            </div>

            <Link
              to="/register"
              className="w-full bg-zinc-950 text-white py-6 rounded-2xl text-[10px] font-bold uppercase tracking-[0.25em] btn-tactile"
            >
              Restart Signup
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmailPage;