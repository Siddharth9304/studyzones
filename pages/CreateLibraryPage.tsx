
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Library, MapPin, Smartphone, 
  Users, CreditCard, Lock, User, 
  ChevronRight, ChevronLeft, Loader2, 
  Check, Info, Hash, Building
} from 'lucide-react';

const Stepper = ({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) => {
  return (
    <div className="flex items-center justify-center gap-4 mb-12">
      {Array.from({ length: totalSteps }).map((_, idx) => (
        <React.Fragment key={idx}>
          <div className={`flex items-center justify-center h-10 w-10 rounded-full font-bold text-sm transition-all duration-300 ${
            currentStep > idx + 1 
              ? 'bg-primary text-white' 
              : currentStep === idx + 1 
                ? 'bg-zinc-950 text-white shadow-lg shadow-zinc-950/20 scale-110' 
                : 'bg-zinc-100 text-zinc-400'
          }`}>
            {currentStep > idx + 1 ? <Check className="w-5 h-5" /> : idx + 1}
          </div>
          {idx < totalSteps - 1 && (
            <div className={`h-1 w-12 rounded-full transition-all duration-300 ${
              currentStep > idx + 1 ? 'bg-primary' : 'bg-zinc-100'
            }`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

const FormInput = ({ label, name, type = "text", value, onChange, placeholder, icon: Icon, required = false, min }: any) => (
  <div className="space-y-2 text-left">
    <label className="text-xs font-bold text-zinc-500 ml-1">{label}</label>
    <div className="relative group">
      {Icon && (
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-zinc-300 group-focus-within:text-primary transition-colors">
          <Icon className="w-4 h-4" />
        </div>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        min={min}
        placeholder={placeholder}
        className={`w-full bg-zinc-50 border border-zinc-200 text-zinc-950 rounded-2xl ${Icon ? 'pl-12' : 'px-6'} pr-6 py-4 text-sm font-medium focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/5 outline-none transition-all placeholder:text-zinc-300`}
      />
    </div>
  </div>
);

const CreateLibraryPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    libraryName: '',
    libraryCode: '',
    libraryAddress: '',
    libraryPhoneNo: '',
    noSeats: 50,
    charges: {
      first: 500,
      second: 500,
      fullday: 800
    },
    libraryPassword: '',
    managerName: '',
    managerContactNo: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...(prev as any)[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      nextStep();
      return;
    }
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Library Created:', formData);
      navigate('/admin/dashboard');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 tech-grid flex flex-col items-center">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-950 tracking-tighter mb-4">
          Add your <span className="text-primary italic">Library.</span>
        </h1>
        <p className="text-zinc-500 font-medium mb-12">Just a few steps to get your branch up and running.</p>

        <Stepper currentStep={step} totalSteps={3} />

        <form onSubmit={handleSubmit} className="bevel-card p-8 md:p-12 rounded-[2.5rem] text-left">
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-8">
                <h2 className="text-xl font-bold text-zinc-950 mb-2">Basic Details</h2>
                <p className="text-sm text-zinc-500">Provide the fundamental information about your library branch.</p>
              </div>
              <FormInput 
                label="Library Name" 
                name="libraryName" 
                value={formData.libraryName} 
                onChange={handleChange} 
                placeholder="Ex: Bright Study Library" 
                icon={Building} 
                required 
              />
              <FormInput 
                label="Library Short Code" 
                name="libraryCode" 
                value={formData.libraryCode} 
                onChange={handleChange} 
                placeholder="Ex: BSL-01" 
                icon={Hash} 
                required 
              />
              <FormInput 
                label="Library Contact Number" 
                name="libraryPhoneNo" 
                value={formData.libraryPhoneNo} 
                onChange={handleChange} 
                placeholder="Primary phone number" 
                icon={Smartphone} 
                required 
              />
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 ml-1">Full Address</label>
                <div className="relative group">
                  <div className="absolute top-5 left-5 text-zinc-300 group-focus-within:text-primary transition-colors">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <textarea
                    name="libraryAddress"
                    value={formData.libraryAddress}
                    onChange={handleChange}
                    placeholder="Enter full physical address..."
                    className="w-full bg-zinc-50 border border-zinc-200 text-zinc-950 rounded-2xl pl-12 pr-6 py-4 text-sm font-medium focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/5 outline-none transition-all min-h-[100px]"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-8">
                <h2 className="text-xl font-bold text-zinc-950 mb-2">Capacity & Pricing</h2>
                <p className="text-sm text-zinc-500">Set your seat limits and monthly membership charges.</p>
              </div>
              <FormInput 
                label="Total Number of Seats" 
                name="noSeats" 
                type="number"
                min="1"
                value={formData.noSeats} 
                onChange={handleChange} 
                icon={Users} 
                required 
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
                <FormInput 
                  label="Morning Shift (₹)" 
                  name="charges.first" 
                  type="number"
                  value={formData.charges.first} 
                  onChange={handleChange} 
                  required
                />
                <FormInput 
                  label="Evening Shift (₹)" 
                  name="charges.second" 
                  type="number"
                  value={formData.charges.second} 
                  onChange={handleChange} 
                  required
                />
                <FormInput 
                  label="Full Day (₹)" 
                  name="charges.fullday" 
                  type="number"
                  value={formData.charges.fullday} 
                  onChange={handleChange} 
                  required
                />
              </div>
              <div className="bg-zinc-50 p-4 rounded-xl flex items-start gap-4 mt-6">
                <Info className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
                <p className="text-xs text-zinc-500 leading-relaxed">These charges will be shown to users when they book a seat. You can change them anytime from settings.</p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-8">
                <h2 className="text-xl font-bold text-zinc-950 mb-2">Management & Security</h2>
                <p className="text-sm text-zinc-500">Assign a manager and set a local access password.</p>
              </div>
              <FormInput 
                label="Manager's Full Name" 
                name="managerName" 
                value={formData.managerName} 
                onChange={handleChange} 
                placeholder="Person in charge of this branch" 
                icon={User} 
                required 
              />
              <FormInput 
                label="Manager's Phone Number" 
                name="managerContactNo" 
                value={formData.managerContactNo} 
                onChange={handleChange} 
                placeholder="Manager's mobile" 
                icon={Smartphone} 
                required 
              />
              <FormInput 
                label="Staff Login Password" 
                name="libraryPassword" 
                type="password"
                value={formData.libraryPassword} 
                onChange={handleChange} 
                placeholder="Create a password for staff logins" 
                icon={Lock} 
                required 
              />
              <div className="bg-zinc-950 text-white/90 p-6 rounded-2xl flex items-center gap-5 mt-8">
                <Lock className="w-6 h-6 text-primary shrink-0" />
                <p className="text-xs font-medium leading-relaxed">Keep this password safe. It will be used by your staff members to log into the desk attendance system.</p>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mt-12 gap-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="flex items-center justify-center gap-3 px-8 py-5 bg-zinc-100 text-zinc-600 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
            ) : (
              <div />
            )}
            
            <button
              type="submit"
              disabled={loading}
              className="flex-grow sm:flex-grow-0 px-12 py-5 bg-zinc-950 text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-primary transition-all flex items-center justify-center gap-4 disabled:opacity-50 shadow-xl"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : step === 3 ? (
                <>Finish & Create Library <ChevronRight className="w-4 h-4" /></>
              ) : (
                <>Next Step <ChevronRight className="w-4 h-4" /></>
              )}
            </button>
          </div>
        </form>
        
        <p className="mt-8 text-xs text-zinc-400 font-medium italic">
          Tip: You can add more branches later from your dashboard.
        </p>
      </div>
    </div>
  );
};

export default CreateLibraryPage;
