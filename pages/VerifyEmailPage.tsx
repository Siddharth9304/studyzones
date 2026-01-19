
import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Loader2, CheckCircle, XCircle, ArrowRight, Terminal, Shield } from 'lucide-react';

const VerifyEmailPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const token = searchParams.get('token');

  useEffect(() => {
    const verifyToken = async () => {
      // Simulation of verification logic
      await new Promise(resolve => setTimeout(resolve, 2000));
      if (!token) {
        setStatus('error');
      } else {
        setStatus('success');
      }
    };
    verifyToken();
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center tech-grid px-6">
      <div className="max-w-xl w-full bevel-card p-12 md:p-20 rounded-[3rem] text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 blur-3xl"></div>
        
        {status === 'loading' && (
          <div className="flex flex-col items-center">
            <div className="h-24 w-24 bg-zinc-50 border border-zinc-100 rounded-3xl flex items-center justify-center mb-12 shadow-sm animate-pulse">
                <Shield className="w-10 h-10 text-zinc-300" />
            </div>
            <h2 className="text-3xl font-extrabold text-zinc-950 mb-4 tracking-tighter">Verifying Node...</h2>
            <p className="text-zinc-500 font-medium mb-10">Establishing secure connection to system core.</p>
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
          </div>
        )}

        {status === 'success' && (
          <div className="flex flex-col items-center">
            <div className="h-24 w-24 bg-zinc-950 text-primary rounded-3xl flex items-center justify-center mb-12 shadow-2xl accent-glow">
                <CheckCircle className="w-12 h-12" />
            </div>
            <h2 className="text-4xl font-extrabold text-zinc-950 mb-6 tracking-tighter text-zinc-950 uppercase">Email Verified.</h2>
            <p className="text-zinc-500 text-lg mb-14 font-medium leading-relaxed">System identity confirmed. You are now authorized to initialize your first library node.</p>
            <Link 
              to="/setup-library" 
              className="w-full bg-zinc-950 text-white py-6 rounded-2xl text-[10px] font-bold uppercase tracking-[0.25em] btn-tactile flex items-center justify-center gap-4"
            >
              Initialize Workspace <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center">
            <div className="h-24 w-24 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mb-12 border border-red-100">
                <XCircle className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-extrabold text-zinc-950 mb-4 tracking-tighter">Auth Failed.</h2>
            <p className="text-zinc-500 font-medium mb-12 leading-relaxed">The verification token is invalid or has expired. Please request a new initialization link.</p>
            <Link 
              to="/register" 
              className="w-full bg-zinc-950 text-white py-6 rounded-2xl text-[10px] font-bold uppercase tracking-[0.25em] btn-tactile"
            >
              Restart Signup
            </Link>
          </div>
        )}

        <div className="mt-14 pt-10 border-t border-zinc-50 flex flex-col items-center">
          <div className="flex items-center gap-3 text-zinc-400">
            <Terminal className="w-4 h-4" />
            <span className="text-[9px] font-bold uppercase tracking-[0.4em]">Auth Protocol v5.2</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage;
