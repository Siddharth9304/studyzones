import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  Library, MapPin, Smartphone, Users, 
  CreditCard, Lock, User, ChevronLeft, 
  Loader2, Edit3, Save, X, Building, 
  Hash, AlertCircle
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
  disabled,
  error
}) => (
  <div className="space-y-2 text-left">
    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1 flex justify-between">
      {label}
      {error && <span className="text-red-500 normal-case tracking-normal">{error}</span>}
    </label>

    <div className="relative group">
      {Icon && (
        <div
          className={`absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none transition-colors ${
            disabled ? 'text-zinc-300' : 'text-zinc-400 group-focus-within:text-primary'
          }`}
        >
          <Icon className="w-4 h-4" />
        </div>
      )}

      <input
        type={type}
        name={name}
        value={value || ''}
        onChange={onChange}
        disabled={disabled}
        placeholder={placeholder}
        className={`w-full bg-zinc-50 border ${
          error ? 'border-red-500' : 'border-zinc-200'
        } text-zinc-950 rounded-2xl ${
          Icon ? 'pl-12' : 'px-6'
        } pr-6 py-4 text-sm font-semibold outline-none transition-all ${
          disabled
            ? 'opacity-60 cursor-not-allowed bg-zinc-100/50'
            : 'focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/5 bg-white'
        }`}
      />
    </div>
  </div>
);

/* ---------- MAIN COMPONENT ---------- */
const LibraryDetailsPage = ({ adminData }) => {
  const { slug } = useParams(); // Get slug from URL
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [apiError, setApiError] = useState('');
  const [errors, setErrors] = useState({});

  // Initial State
  const [libraryData, setLibraryData] = useState({
    _id: '',
    libraryName: '',
    librarySlug: '',
    libraryAddress: '',
    libraryPhoneNo: '',
    noSeats: '',
    charges: { first: '', second: '', fullday: '' },
    managerName: '',
    managerContactNo: '',
    libraryPassword: ''
  });

  // 1. Load Data from Props (adminData) instead of API
  useEffect(() => {
    if (adminData && adminData.libraries) {
      const foundLibrary = adminData.libraries.find(lib => lib.librarySlug === slug);
      
      if (foundLibrary) {
        setLibraryData(foundLibrary);
        setLoading(false);
      } else {
        setApiError("Library not found in your workspace.");
        setLoading(false);
      }
    }
  }, [slug, adminData]);

  // 2. Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));

    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setLibraryData((prev) => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value }
      }));
    } else {
      setLibraryData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // 3. Validation
  const validate = () => {
    const newErrors = {};
    if (!libraryData.libraryName) newErrors.libraryName = 'Required';
    if (!libraryData.libraryPhoneNo) newErrors.libraryPhoneNo = 'Required';
    if (!libraryData.managerName) newErrors.managerName = 'Required';
    if (!libraryData.noSeats || libraryData.noSeats < 5) newErrors.noSeats = 'Min 5';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 4. Save Updates (API Call required here)
  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    setApiError('');

    try {
      // We use _id for the update endpoint, which we have in libraryData
      await axiosClient.put(`/libraries/update/${libraryData._id}`, libraryData);
      
      setIsEditing(false);
      // Optional: Refresh the page to sync App.jsx state with new data
      // window.location.reload(); 
    } catch (err) {
      console.error(err);
      setApiError(err.response?.data?.message || "Failed to update library.");
    } finally {
      setSaving(false);
    }
  };

  /* ---------- LOADING STATE ---------- */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center tech-grid">
        <div className="flex flex-col items-center gap-6">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">
            Loading Branch Details...
          </p>
        </div>
      </div>
    );
  }

  /* ---------- MAIN RENDER ---------- */
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 tech-grid">
      <div className="max-w-5xl mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
             <button
                onClick={() => navigate('/admin/dashboard')}
                className="flex items-center gap-2 text-[10px] font-bold text-zinc-400 hover:text-zinc-950 transition-all uppercase tracking-[0.3em] mb-4"
            >
                <ChevronLeft className="w-4 h-4" />
                Back to Dashboard
            </button>
            <h1 className="text-4xl font-extrabold text-zinc-950 tracking-tighter">
                Branch Configuration
            </h1>
          </div>

          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-3 px-8 py-4 bg-zinc-950 text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-primary transition-all shadow-xl btn-tactile"
            >
              <Edit3 className="w-4 h-4" /> Edit Details
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={() => {
                    setIsEditing(false);
                    setApiError('');
                    // Reset data from props if cancelled (optional, requires deep clone or effect re-run)
                    window.location.reload(); 
                }}
                className="flex items-center gap-2 px-6 py-4 bg-white border border-zinc-200 text-zinc-500 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-50 transition-all"
              >
                <X className="w-4 h-4" /> Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-950 transition-all shadow-xl btn-tactile disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Save className="w-4 h-4" /> Save Changes
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* ERROR DISPLAY */}
        {apiError && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 animate-pulse">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wide">{apiError}</span>
            </div>
        )}

        {/* FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* 1. IDENTITY CARD */}
            <div className="bevel-card p-8 rounded-[2.5rem] bg-white border border-zinc-100 shadow-xl h-full">
                <div className="flex items-center gap-3 mb-8 pb-4 border-b border-zinc-50">
                    <div className="h-10 w-10 bg-zinc-100 rounded-xl flex items-center justify-center text-zinc-500">
                        <Building className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-zinc-950">Identity & Location</h3>
                </div>

                <div className="space-y-6">
                    <FormInput 
                        label="Branch Name" name="libraryName" 
                        value={libraryData.libraryName} onChange={handleChange} 
                        disabled={!isEditing} icon={Library} 
                        error={errors.libraryName}
                    />
                    <FormInput 
                        label="System Slug (ID)" name="librarySlug" 
                        value={libraryData.librarySlug} onChange={handleChange} 
                        disabled={true} icon={Hash} 
                    />
                     <FormInput 
                        label="Contact Phone" name="libraryPhoneNo" 
                        value={libraryData.libraryPhoneNo} onChange={handleChange} 
                        disabled={!isEditing} icon={Smartphone} 
                        error={errors.libraryPhoneNo}
                    />
                     <div className="space-y-2 text-left">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Address</label>
                        <div className="relative group">
                            <div className="absolute top-4 left-0 pl-5 text-zinc-300"><MapPin className="w-4 h-4" /></div>
                            <textarea
                                name="libraryAddress"
                                value={libraryData.libraryAddress}
                                onChange={handleChange}
                                disabled={!isEditing}
                                className={`w-full bg-zinc-50 border border-zinc-200 text-zinc-950 rounded-2xl pl-12 pr-6 py-4 text-sm font-semibold outline-none transition-all resize-none min-h-[100px] ${!isEditing && 'opacity-60 bg-zinc-100/50'}`}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-8">
                
                {/* 2. CONFIGURATION CARD */}
                <div className="bevel-card p-8 rounded-[2.5rem] bg-white border border-zinc-100 shadow-xl">
                    <div className="flex items-center gap-3 mb-8 pb-4 border-b border-zinc-50">
                        <div className="h-10 w-10 bg-zinc-100 rounded-xl flex items-center justify-center text-zinc-500">
                            <Users className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-zinc-950">Capacity & Pricing</h3>
                    </div>

                    <div className="space-y-6">
                        <FormInput 
                            label="Total Seats" name="noSeats" type="number"
                            value={libraryData.noSeats} onChange={handleChange} 
                            disabled={!isEditing} icon={Users} 
                            error={errors.noSeats}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <FormInput 
                                label="Full Day (₹)" name="charges.fullday" type="number"
                                value={libraryData.charges?.fullday} onChange={handleChange} 
                                disabled={!isEditing} icon={CreditCard} 
                            />
                             <FormInput 
                                label="Shift 1 (₹)" name="charges.first" type="number"
                                value={libraryData.charges?.first} onChange={handleChange} 
                                disabled={!isEditing} icon={CreditCard} 
                            />
                             <FormInput 
                                label="Shift 2 (₹)" name="charges.second" type="number"
                                value={libraryData.charges?.second} onChange={handleChange} 
                                disabled={!isEditing} icon={CreditCard} 
                            />
                        </div>
                    </div>
                </div>

                {/* 3. MANAGEMENT CARD */}
                <div className="bevel-card p-8 rounded-[2.5rem] bg-white border border-zinc-100 shadow-xl">
                    <div className="flex items-center gap-3 mb-8 pb-4 border-b border-zinc-50">
                        <div className="h-10 w-10 bg-zinc-100 rounded-xl flex items-center justify-center text-zinc-500">
                            <Lock className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-zinc-950">Management & Security</h3>
                    </div>

                    <div className="space-y-6">
                        <FormInput 
                            label="Manager Name" name="managerName"
                            value={libraryData.managerName} onChange={handleChange} 
                            disabled={!isEditing} icon={User} 
                            error={errors.managerName}
                        />
                        <FormInput 
                            label="Manager Phone" name="managerContactNo"
                            value={libraryData.managerContactNo} onChange={handleChange} 
                            disabled={!isEditing} icon={Smartphone} 
                        />
                         <FormInput 
                            label="Access Password" name="libraryPassword" type="password"
                            value={libraryData.libraryPassword || ''} onChange={handleChange} 
                            disabled={!isEditing} icon={Lock} placeholder="********"
                        />
                    </div>
                </div>

            </div>
        </div>

      </div>
    </div>
  );
};

export default LibraryDetailsPage;