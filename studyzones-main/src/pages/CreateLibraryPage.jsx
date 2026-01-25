import React, { useState } from 'react';
// import { useNavigate } from 'react-router';
import { 
  Building, MapPin, Smartphone, 
  Users, CreditCard, Lock, User, 
  ChevronRight, ChevronLeft, Loader2, 
  Check, AlertCircle
} from 'lucide-react';
import axiosClient from '../config/axios';

/* ---------- REUSABLE INPUT COMPONENT ---------- */
const FormInput = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  icon: Icon,
  required = false,
  min,
  maxLength,
  error,
  helperText
}) => (
  <div className="space-y-2 text-left">
    <div className="flex justify-between items-end">
      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 ml-1">
        {label} {required && <span className="text-red-500 text-sm">*</span>}
      </label>
      {error && (
        <span className="text-[10px] font-bold text-red-500 flex items-center gap-1 animate-in fade-in slide-in-from-bottom-1">
           {error}
        </span>
      )}
    </div>

    <div className="relative group">
      {Icon && (
        <div className={`absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none transition-colors ${error ? 'text-red-400' : 'text-zinc-300 group-focus-within:text-primary'}`}>
          <Icon className="w-4 h-4" />
        </div>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        min={min}
        maxLength={maxLength}
        placeholder={placeholder}
        className={`w-full bg-zinc-50 border ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-100' : 'border-zinc-200 focus:border-primary/50 focus:ring-primary/5'} text-zinc-950 rounded-2xl ${
          Icon ? 'pl-12' : 'px-6'
        } pr-6 py-4 text-sm font-semibold focus:bg-white focus:ring-4 outline-none transition-all placeholder:text-zinc-300`}
      />
    </div>
    {helperText && !error && (
        <p className="text-[9px] text-zinc-400 font-medium ml-1">{helperText}</p>
    )}
  </div>
);

/* ---------- STEPPER ---------- */
const Stepper = ({ currentStep, totalSteps }) => (
  <div className="flex items-center justify-center gap-4 mb-12">
    {Array.from({ length: totalSteps }).map((_, idx) => (
      <React.Fragment key={idx}>
        <div
          className={`flex items-center justify-center h-10 w-10 rounded-full font-bold text-sm transition-all duration-300 ${
            currentStep > idx + 1
              ? 'bg-primary text-white'
              : currentStep === idx + 1
              ? 'bg-zinc-950 text-white shadow-lg shadow-zinc-950/20 scale-110'
              : 'bg-zinc-100 text-zinc-400'
          }`}
        >
          {currentStep > idx + 1 ? <Check className="w-5 h-5" /> : idx + 1}
        </div>
        {idx < totalSteps - 1 && (
          <div className={`h-1 w-12 rounded-full transition-all duration-300 ${currentStep > idx + 1 ? 'bg-primary' : 'bg-zinc-100'}`} />
        )}
      </React.Fragment>
    ))}
  </div>
);

/* ---------- MAIN PAGE ---------- */
const CreateLibraryPage = () => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [apiError, setApiError] = useState('');
  
  // Field-specific errors
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    libraryName: '',
    libraryAddress: '',
    libraryPhoneNo: '',
    libraryDescription: '',
    noSeats: '',
    charges: { first: '', second: '', fullday: '' },
    libraryPassword: '',
    managerName: '',
    managerContactNo: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Clear error for specific field on type
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));

    if (name.startsWith('charges.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({ ...prev, charges: { ...prev.charges, [field]: value } }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  /* ---------- VALIDATION LOGIC ---------- */
  const validateStep = (currentStep) => {
    const newErrors = {};
    const phoneRegex = /^[0-9]{10}$/;
    
    // STEP 1 VALIDATION
    if (currentStep === 1) {
        if (!formData.libraryName.trim()) newErrors.libraryName = "Required";
        else if (formData.libraryName.length < 3) newErrors.libraryName = "Min 3 chars";
        
        if (!formData.libraryPhoneNo) newErrors.libraryPhoneNo = "Required";
        else if (!phoneRegex.test(formData.libraryPhoneNo)) newErrors.libraryPhoneNo = "Invalid 10-digit number";

        if (!formData.libraryAddress.trim()) newErrors.libraryAddress = "Required";
        else if (formData.libraryAddress.length < 10) newErrors.libraryAddress = "Min 10 chars";
    }

    // STEP 2 VALIDATION
    if (currentStep === 2) {
        if (!formData.noSeats) newErrors.noSeats = "Required";
        else if (Number(formData.noSeats) < 5) newErrors.noSeats = "Min 5 seats";
    }

    // STEP 3 VALIDATION
    if (currentStep === 3) {
        if (!formData.managerName.trim()) newErrors.managerName = "Required";
        else if (formData.managerName.length < 3) newErrors.managerName = "Min 3 chars";

        if (!formData.managerContactNo) newErrors.managerContactNo = "Required";
        else if (!phoneRegex.test(formData.managerContactNo)) newErrors.managerContactNo = "Invalid 10-digit number";

        if (!formData.libraryPassword) newErrors.libraryPassword = "Required";
        else if (formData.libraryPassword.length < 8) newErrors.libraryPassword = "Min 8 chars";
        else if (!/\d/.test(formData.libraryPassword)) newErrors.libraryPassword = "Must contain a number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Return true if no errors
  };

  const nextStep = () => {
    if (validateStep(step)) {
        setStep(prev => Math.min(prev + 1, 3));
    }
  };
  
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(3)) return; // Final validation before submit

    setLoading(true);
    setApiError('');

    try {
      await axiosClient.post('/libraries/add-new', formData);
      window.location.href = '/admin/dashboard';
    } catch (err) {
      console.error(err);
      setApiError(err.response?.data?.message || 'Initialization failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 tech-grid flex flex-col items-center">
      <div className="max-w-2xl w-full text-center">
        
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-950 tracking-tighter mb-4">
          Initialize <span className="text-primary italic">Node.</span>
        </h1>
        <p className="text-zinc-500 font-medium mb-12">
          Configure your library branch in 3 simple steps.
        </p>

        <Stepper currentStep={step} totalSteps={3} />

        {apiError && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-left animate-pulse">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                <p className="text-xs font-bold text-red-500 uppercase tracking-widest">{apiError}</p>
            </div>
        )}

        <form onSubmit={handleSubmit} className="bevel-card p-8 md:p-12 rounded-[2.5rem] text-left shadow-2xl bg-white border border-zinc-100">
          
          {/* ---- STEP 1 ---- */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="mb-6 pb-6 border-b border-zinc-100">
                <h3 className="text-lg font-bold text-zinc-950">Basic Details</h3>
                <p className="text-xs text-zinc-400 font-medium">Location and identification info.</p>
              </div>

              <FormInput 
                label="Branch Name" name="libraryName" value={formData.libraryName} onChange={handleChange} 
                placeholder="e.g. Central Study Hub" icon={Building} required maxLength={50}
                error={errors.libraryName}
              />
              <FormInput 
                label="Official Phone Number" name="libraryPhoneNo" value={formData.libraryPhoneNo} onChange={handleChange} 
                placeholder="10-digit Number" icon={Smartphone} required maxLength={10}
                error={errors.libraryPhoneNo}
              />
              
              <div className="space-y-2 text-left">
                <div className="flex justify-between items-end">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 ml-1">
                        Full Address <span className="text-red-500">*</span>
                    </label>
                    {errors.libraryAddress && <span className="text-[10px] font-bold text-red-500">{errors.libraryAddress}</span>}
                </div>
                <div className="relative group">
                    <div className="absolute top-4 left-0 pl-5 flex items-start pointer-events-none text-zinc-300 group-focus-within:text-primary transition-colors">
                        <MapPin className="w-4 h-4" />
                    </div>
                    <textarea
                        name="libraryAddress"
                        value={formData.libraryAddress}
                        onChange={handleChange}
                        placeholder="Street, City, State, Zip Code"
                        maxLength={100}
                        className={`w-full bg-zinc-50 border ${errors.libraryAddress ? 'border-red-300' : 'border-zinc-200'} text-zinc-950 rounded-2xl pl-12 pr-6 py-4 text-sm font-semibold focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/5 outline-none transition-all placeholder:text-zinc-300 min-h-[100px] resize-none`}
                    />
                </div>
              </div>
            </div>
          )}

          {/* ---- STEP 2 ---- */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
               <div className="mb-6 pb-6 border-b border-zinc-100">
                <h3 className="text-lg font-bold text-zinc-950">Configuration</h3>
                <p className="text-xs text-zinc-400 font-medium">Capacity and subscription pricing.</p>
              </div>

              <FormInput 
                label="Total Seat Capacity" name="noSeats" type="number" value={formData.noSeats} onChange={handleChange} 
                placeholder="Min 5 seats" icon={Users} required min="5"
                error={errors.noSeats}
              />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <FormInput label="Full Day (₹)" name="charges.fullday" type="number" value={formData.charges.fullday} onChange={handleChange} placeholder="0" icon={CreditCard} />
                 <FormInput label="Shift 1 (₹)" name="charges.first" type="number" value={formData.charges.first} onChange={handleChange} placeholder="0" icon={CreditCard} />
                 <FormInput label="Shift 2 (₹)" name="charges.second" type="number" value={formData.charges.second} onChange={handleChange} placeholder="0" icon={CreditCard} />
              </div>
            </div>
          )}

          {/* ---- STEP 3 ---- */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="mb-6 pb-6 border-b border-zinc-100">
                <h3 className="text-lg font-bold text-zinc-950">Security & Management</h3>
                <p className="text-xs text-zinc-400 font-medium">Access controls and contact person.</p>
              </div>

              <FormInput 
                label="Manager Name" name="managerName" value={formData.managerName} onChange={handleChange} 
                placeholder="Full Name" icon={User} required maxLength={40}
                error={errors.managerName}
              />
              <FormInput 
                label="Manager Phone" name="managerContactNo" value={formData.managerContactNo} onChange={handleChange} 
                placeholder="Contact Number" icon={Smartphone} required maxLength={10}
                error={errors.managerContactNo}
              />
              <FormInput 
                label="Access Password" name="libraryPassword" type="password" value={formData.libraryPassword} onChange={handleChange} 
                placeholder="Tablet Login Password" icon={Lock} required 
                error={errors.libraryPassword}
                helperText="Min 8 chars, at least 1 number."
              />
            </div>
          )}

          {/* ---- NAV BUTTONS ---- */}
          <div className="flex justify-between items-center mt-12 pt-8 border-t border-zinc-50">
            {step > 1 ? (
              <button 
                type="button" 
                onClick={prevStep} 
                className="px-6 py-4 text-zinc-500 font-bold text-xs uppercase tracking-widest hover:text-zinc-950 transition-colors flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
            ) : <div />}

            <button 
                type={step === 3 ? "submit" : "button"}
                onClick={step === 3 ? undefined : nextStep}
                disabled={loading} 
                className="px-8 py-4 bg-zinc-950 text-white rounded-2xl text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-primary transition-all shadow-xl flex items-center gap-3 btn-tactile disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : step === 3 ? (
                <>Initialize <Check className="w-4 h-4" /></>
              ) : (
                <>Next Step <ChevronRight className="w-4 h-4" /></>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateLibraryPage;