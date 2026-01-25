
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { 
  ArrowLeft, Mail, Lock, Loader2, Library, ChevronRight, ShieldCheck
} from 'lucide-react';
import axiosClient from '../config/axios';

const LoginPage = ({ setAdminData }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format";
    if (!formData.password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const { data } = await axiosClient.post("/auth/admin/login", formData);
      setAdminData(data.data);
      navigate('/admin/dashboard');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center tech-grid px-6 py-20">
      <div className="max-w-md w-full bevel-card p-12 md:p-16 rounded-[3rem] shadow-2xl relative border border-zinc-100">
        <div className="mb-14 text-center">
          <div className="h-16 w-16 bg-zinc-950 text-primary rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl">
            <Library className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-extrabold text-zinc-950 mb-4 tracking-tight">Admin Login</h2>
          <p className="text-zinc-500 font-medium text-sm">Access your library command center.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2 text-left">
            <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-400 ml-1">Email Address</label>
            <div className="relative group">
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full bg-zinc-50 border ${errors.email ? 'border-red-500' : 'border-zinc-200'} text-zinc-950 rounded-xl px-6 py-4 text-sm font-semibold outline-none transition-all placeholder:text-zinc-300`}
                placeholder="admin@studyzones.app"
              />
            </div>
            {errors.email && <p className="text-[10px] text-red-500 font-bold mt-1 ml-1">{errors.email}</p>}
          </div>

          <div className="space-y-2 text-left">
            <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-400 ml-1">Password</label>
            <div className="relative group">
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className={`w-full bg-zinc-50 border ${errors.password ? 'border-red-500' : 'border-zinc-200'} text-zinc-950 rounded-xl px-6 py-4 text-sm font-semibold outline-none transition-all placeholder:text-zinc-300`}
                placeholder="••••••••"
              />
            </div>
            {errors.password && <p className="text-[10px] text-red-500 font-bold mt-1 ml-1">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-zinc-950 text-white py-5 rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] shadow-xl hover:bg-primary transition-all flex items-center justify-center gap-4 disabled:opacity-50 btn-tactile"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Sign In <ChevronRight className="w-4 h-4" /></>}
          </button>
        </form>

        <div className="mt-12 text-center">
          <p className="text-xs text-zinc-400 font-medium">
            New here? <Link to="/register" className="text-primary font-bold hover:underline">Register your library</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;