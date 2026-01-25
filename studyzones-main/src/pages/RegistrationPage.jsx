import React, { useState } from 'react';
import { Link } from 'react-router'; // Or 'react-router-dom'
import {
  ArrowLeft,
  User,
  Mail,
  Lock,
  ShieldCheck,
  Loader2,
  Smartphone,
  ChevronRight,
  Shield,
  Zap,
  ArrowRight,
  AlertCircle,
  ExternalLink // Added icon
} from 'lucide-react';
import axiosClient from '../config/axios';

const InputField = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  icon: Icon,
  required = false,
  error
}) => (
  <div className="space-y-2 text-left">
    <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-400 ml-1">
      {label}
    </label>

    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-7 flex items-center pointer-events-none text-zinc-300 group-focus-within:text-primary transition-colors">
        <Icon className="w-4 h-4" />
      </div>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className={`w-full bg-zinc-50 border ${
          error ? 'border-red-500' : 'border-zinc-200'
        } text-zinc-950 rounded-xl pl-16 pr-8 py-5 text-sm font-semibold focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/5 outline-none transition-all placeholder:text-zinc-300`}
      />
    </div>

    {error && (
      <p className="text-[10px] text-red-500 font-bold mt-1 ml-1">
        {error}
      </p>
    )}
  </div>
);

const RegistrationPage = () => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  
  // New state to store the verification link from backend
  const [verificationLink, setVerificationLink] = useState(null);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phoneNo: ''
  });

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.phoneNo) newErrors.phoneNo = 'Phone number is required';
    else if (!/^\d{10}$/.test(formData.phoneNo)) newErrors.phoneNo = 'Must be 10 digits';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Min 6 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setApiError('');
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setApiError('');

    try {
      const response = await axiosClient.post(
        `auth/admin/send-registration-link`, 
        formData
      );

      if (response.status === 200) {
        const link = response.data.data?.verificationLink;
        setVerificationLink(link);
        setSubmitted(true);
      }
    } catch (err) {
      console.error(err);
      const errorMessage = err.response?.data?.message || 'Failed to connect to server. Please try again.';
      setApiError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center tech-grid">
        <div className="max-w-xl w-full bevel-card p-12 md:p-20 rounded-[3rem] text-center relative overflow-hidden">
          <div className="h-24 w-24 bg-zinc-950 text-primary rounded-3xl flex items-center justify-center mx-auto mb-12 shadow-2xl accent-glow">
            <Mail className="w-12 h-12" />
          </div>

          <h2 className="text-4xl font-extrabold text-zinc-950 mb-6 tracking-tighter">
            Action Required
          </h2>

          <p className="text-zinc-500 text-lg mb-10 font-medium leading-relaxed">
            We have generated a verification profile for <span className="text-zinc-950 font-bold">{formData.email}</span>.
          </p>
          
          {/* DEMO MODE BLOCK */}
          <div className="p-6 bg-amber-50 rounded-3xl mb-10 border border-amber-100 relative overflow-hidden">
             <div className="flex items-center justify-center gap-2 mb-3 text-amber-600">
                <AlertCircle className="w-5 h-5" />
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em]">Demo Environment</p>
             </div>
             
             <p className="text-zinc-600 text-sm mb-6 px-4">
                We have <strong>not</strong> sent an email to your inbox to prevent spam during the demo. Please click the button below to simulate the verification process.
             </p>

             {verificationLink ? (
               <a 
                 href={verificationLink}
                 className="block w-full bg-amber-500 text-white py-4 rounded-xl text-[10px] font-bold uppercase tracking-[0.25em] shadow-lg shadow-amber-200 hover:bg-amber-600 transition-all flex items-center justify-center gap-3"
               >
                 Verify Email Now
                 <ExternalLink className="w-4 h-4" />
               </a>
             ) : (
               <div className="text-red-500 text-xs font-bold uppercase tracking-widest">
                 Error: Verification link missing from response
               </div>
             )}
          </div>
          {/* END DEMO MODE BLOCK */}

          <div className="p-4 bg-zinc-50 rounded-2xl mb-8 border border-zinc-100">
             <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest">
               Token Valid For 10 Minutes
             </p>
          </div>

          <Link
            to="/" 
            className="block w-full bg-zinc-950 text-white py-6 rounded-2xl text-[10px] font-bold uppercase tracking-[0.25em] btn-tactile flex items-center justify-center gap-4"
          >
            Return to Home
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  // ... rest of the render (Admin Signup Form) remains the same
  return (
    <div className="min-h-screen pt-40 lg:pt-0 overflow-hidden relative tech-grid">
      <div className="max-w-7xl mx-auto min-h-screen flex items-center px-8">
        <div className="grid lg:grid-cols-2 gap-32 items-center w-full py-28">
          {/* LEFT */}
          <div className="text-left hidden lg:block">
            <Link
              to="/"
              className="inline-flex items-center gap-3 text-[9px] font-bold text-zinc-400 hover:text-primary transition-colors mb-20 uppercase tracking-[0.3em]"
            >
              <ArrowLeft className="w-4 h-4" />
              Cancel Setup
            </Link>

            <h1 className="text-8xl font-extrabold text-zinc-950 mb-14 leading-[0.8] tracking-tighter">
              Setup your <br />
              <span className="text-primary italic">Workspace.</span>
            </h1>

            <div className="space-y-12">
              {[
                {
                  icon: Shield,
                  title: 'Secure Infrastructure',
                  desc: 'Enterprise-grade encryption for all member data.'
                },
                {
                  icon: Zap,
                  title: 'Real-time Sync',
                  desc: 'Live occupancy updates across all your devices.'
                }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-10">
                  <div className="h-16 w-16 shrink-0 bevel-card rounded-2xl flex items-center justify-center text-zinc-950">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-zinc-950 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-zinc-500 text-base font-medium opacity-80">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className="bg-white p-12 md:p-20 rounded-[3rem] shadow-2xl relative border border-zinc-100 max-w-lg lg:max-w-none mx-auto w-full">
            <div className="mb-14 text-left">
              <h2 className="text-4xl font-extrabold text-zinc-950 mb-4 tracking-tight">
                Admin Signup
              </h2>
              <p className="text-zinc-500 font-medium">
                Get started with your first library branch.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* API ERROR DISPLAY */}
              {apiError && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex items-center gap-3 text-red-600">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span className="text-xs font-bold">{apiError}</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-8">
                <InputField
                  label="First Name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  icon={User}
                  required
                  error={errors.firstName}
                />

                <InputField
                  label="Last Name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  icon={User}
                  error={errors.lastName}
                />
              </div>

              <InputField
                label="Work Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                icon={Mail}
                required
                error={errors.email}
              />

              <InputField
                label="Phone"
                name="phoneNo"
                value={formData.phoneNo}
                onChange={handleChange}
                placeholder="9876543210"
                icon={Smartphone}
                required
                error={errors.phoneNo}
              />

              <InputField
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                icon={Lock}
                required
                error={errors.password}
              />

              <div className="pt-8">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-zinc-950 text-white py-6 rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] shadow-2xl hover:bg-primary transition-all flex items-center justify-center gap-5 disabled:opacity-50 btn-tactile"
                >
                  {loading ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <>
                      Create Workspace
                      <ChevronRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>

              <div className="mt-14 pt-10 border-t border-zinc-50 flex flex-col items-center">
                <div className="flex items-center gap-3 text-zinc-400 mb-4">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-[9px] font-bold uppercase tracking-[0.3em]">
                    AES-256 Encryption Enabled
                  </span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationPage;