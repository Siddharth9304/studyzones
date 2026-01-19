
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, User, Mail, Lock, ShieldCheck, 
  Loader2, Smartphone, Library, ChevronRight, Terminal, Box, Shield, Zap,
  ArrowRight
} from 'lucide-react';

const InputField = ({ label, name, type = "text", value, onChange, placeholder, icon: Icon, required = false, error }: any) => (
  <div className="space-y-2 text-left">
    <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-400 ml-1">{label}</label>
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
        className={`w-full bg-zinc-50 border ${error ? 'border-red-500' : 'border-zinc-200'} text-zinc-950 rounded-xl pl-16 pr-8 py-5 text-sm font-semibold focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/5 outline-none transition-all placeholder:text-zinc-300`}
      />
    </div>
    {error && <p className="text-[10px] text-red-500 font-bold mt-1 ml-1">{error}</p>}
  </div>
);

const RegistrationPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phoneNo: ''
  });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email";
    if (!formData.phoneNo) newErrors.phoneNo = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phoneNo)) newErrors.phoneNo = "Must be 10 digits";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6) newErrors.password = "Min 6 characters";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center tech-grid">
        <div className="max-w-xl w-full bevel-card p-12 md:p-20 rounded-[3rem] text-center relative overflow-hidden">
          <div className="h-24 w-24 bg-zinc-950 text-primary rounded-3xl flex items-center justify-center mx-auto mb-12 shadow-2xl accent-glow">
            <Terminal className="w-12 h-12" />
          </div>
          <h2 className="text-4xl font-extrabold text-zinc-950 mb-8 tracking-tighter">Identity Logged.</h2>
          <p className="text-zinc-500 text-lg mb-14 font-medium leading-relaxed">
            Simulation mode active. Please confirm your system credentials to proceed with workspace initialization.
          </p>
          <Link to="/register/verify-email?token=simulated_admin_token" className="block w-full bg-zinc-950 text-white py-6 rounded-2xl text-[10px] font-bold uppercase tracking-[0.25em] btn-tactile flex items-center justify-center gap-4">
            Proceed to Verification <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-40 lg:pt-0 overflow-hidden relative tech-grid">
      <div className="max-w-7xl mx-auto min-h-screen flex items-center px-8">
        <div className="grid lg:grid-cols-2 gap-32 items-center w-full py-28">
          
          <div className="text-left hidden lg:block">
            <Link to="/" className="inline-flex items-center gap-3 text-[9px] font-bold text-zinc-400 hover:text-primary transition-colors mb-20 uppercase tracking-[0.3em]">
              <ArrowLeft className="w-4 h-4" /> Cancel Setup
            </Link>
            
            <h1 className="text-8xl font-extrabold text-zinc-950 mb-14 leading-[0.8] tracking-tighter">
              Setup your <br/><span className="text-primary italic">Workspace.</span>
            </h1>
            
            <div className="space-y-12">
              {[
                { icon: Shield, title: "Secure Infrastructure", desc: "Enterprise-grade encryption for all member data." },
                { icon: Zap, title: "Real-time Sync", desc: "Live occupancy updates across all your devices." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-10">
                  <div className="h-16 w-16 shrink-0 bevel-card rounded-2xl flex items-center justify-center text-zinc-950">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-zinc-950 mb-2">{item.title}</h4>
                    <p className="text-zinc-500 text-base font-medium opacity-80">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-12 md:p-20 rounded-[3rem] shadow-2xl relative border border-zinc-100 max-w-lg lg:max-w-none mx-auto w-full">
            <div className="mb-14 text-left">
              <h2 className="text-4xl font-extrabold text-zinc-950 mb-4 tracking-tight">Admin Signup</h2>
              <p className="text-zinc-500 font-medium">Get started with your first library branch.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <InputField label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John" icon={User} required error={errors.firstName} />
                <InputField label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" icon={User} error={errors.lastName} />
              </div>

              <InputField label="Work Email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" icon={Mail} required error={errors.email} />
              <InputField label="Phone" name="phoneNo" value={formData.phoneNo} onChange={handleChange} placeholder="9876543210" icon={Smartphone} required error={errors.phoneNo} />
              <InputField label="Password" name="password" type="password" value={formData.password} onChange={handleChange} placeholder="••••••••" icon={Lock} required error={errors.password} />

              <div className="pt-8">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-zinc-950 text-white py-6 rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] shadow-2xl hover:bg-primary transition-all flex items-center justify-center gap-5 disabled:opacity-50 btn-tactile"
                >
                  {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <>Create Workspace <ChevronRight className="w-5 h-5" /></>}
                </button>
              </div>

              <div className="mt-14 pt-10 border-t border-zinc-50 flex flex-col items-center">
                 <div className="flex items-center gap-3 text-zinc-400 mb-4">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-[9px] font-bold uppercase tracking-[0.3em]">AES-256 Encryption Enabled</span>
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
