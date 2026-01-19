
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Library, MapPin, Smartphone, 
  Users, CreditCard, Lock, User, 
  ChevronLeft, Loader2, Edit3, Save, 
  X, Shield, Building, Hash, Info,
  CheckCircle, History, BarChart3, Clock
} from 'lucide-react';

const FormInput = ({ label, name, type = "text", value, onChange, placeholder, icon: Icon, disabled, error }: any) => (
  <div className="space-y-2 text-left">
    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">{label}</label>
    <div className="relative group">
      {Icon && (
        <div className={`absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none transition-colors ${disabled ? 'text-zinc-300' : 'text-zinc-400 group-focus-within:text-primary'}`}>
          <Icon className="w-4 h-4" />
        </div>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder={placeholder}
        className={`w-full bg-zinc-50 border ${error ? 'border-red-500' : 'border-zinc-200'} text-zinc-950 rounded-2xl ${Icon ? 'pl-12' : 'px-6'} pr-6 py-4 text-sm font-semibold outline-none transition-all ${disabled ? 'opacity-60 cursor-not-allowed' : 'focus:bg-white focus:border-primary/50 focus:ring-4 focus:ring-primary/5'}`}
      />
    </div>
    {error && <p className="text-[10px] text-red-500 font-bold mt-1 ml-1">{error}</p>}
  </div>
);

const LibraryDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Simulated Library Data
  const [libraryData, setLibraryData] = useState({
    name: 'Apex Scholars Hub',
    code: 'ASH-DL-01',
    address: 'Plot 42, Block C, Model Town Phase II, New Delhi, 110009',
    phone: '9876543210',
    seats: 120,
    charges: {
      morning: 500,
      evening: 500,
      fullDay: 800
    },
    manager: 'Arjun Sharma',
    managerPhone: '9988776655',
    staffPassword: 'staff_secure_key'
  });

  useEffect(() => {
    // Simulate API Fetch
    setTimeout(() => setLoading(false), 800);
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setLibraryData(prev => ({
        ...prev,
        [parent]: {
          ...(prev as any)[parent],
          [child]: value
        }
      }));
    } else {
      setLibraryData(prev => ({ ...prev, [name]: value }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!libraryData.name) newErrors.name = "Library name required";
    if (!libraryData.code) newErrors.code = "Short code required";
    if (!libraryData.phone) newErrors.phone = "Contact number required";
    if (!libraryData.manager) newErrors.manager = "Manager name required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    // Simulate API Update
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSaving(false);
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center tech-grid">
        <div className="flex flex-col items-center gap-6">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">Synchronizing Branch Node...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-8 tech-grid">
      <div className="max-w-6xl mx-auto">
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={() => navigate('/admin/dashboard')}
            className="flex items-center gap-3 text-[10px] font-bold text-zinc-400 hover:text-primary transition-all uppercase tracking-[0.3em]"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Dashboard
          </button>
          
          <div className="flex items-center gap-4">
            {!isEditing ? (
              <button 
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-3 px-8 py-4 bg-zinc-950 text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-primary transition-all shadow-xl"
              >
                <Edit3 className="w-4 h-4" /> Edit Branch Info
              </button>
            ) : (
              <div className="flex gap-4">
                <button 
                  onClick={() => setIsEditing(false)}
                  className="flex items-center gap-3 px-6 py-4 bg-white border border-zinc-200 text-zinc-400 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:text-zinc-950 transition-all"
                >
                  <X className="w-4 h-4" /> Cancel
                </button>
                <button 
                  onClick={handleSave}
                  disabled={saving}
                  className="flex items-center gap-3 px-10 py-4 bg-primary text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-950 transition-all shadow-xl disabled:opacity-50"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4" /> Save Changes</>}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Library Overview Section */}
            <div className="bevel-card p-12 rounded-[3rem]">
              <div className="flex items-start gap-8 mb-12">
                <div className="h-20 w-20 bg-zinc-950 text-primary rounded-[1.5rem] flex items-center justify-center shadow-2xl shrink-0">
                  <Library className="w-10 h-10" />
                </div>
                <div>
                  <h1 className="text-4xl font-extrabold text-zinc-950 tracking-tighter mb-2">{libraryData.name}</h1>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] bg-primary/10 px-3 py-1 rounded-md">{libraryData.code}</span>
                    <span className="flex items-center gap-2 text-zinc-400 text-xs font-medium">
                      <MapPin className="w-3.5 h-3.5" /> {isEditing ? 'Editing Mode' : libraryData.address}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <FormInput label="Library Full Name" name="name" value={libraryData.name} onChange={handleChange} disabled={!isEditing} icon={Building} error={errors.name} />
                <FormInput label="Branch Short Code" name="code" value={libraryData.code} onChange={handleChange} disabled={!isEditing} icon={Hash} error={errors.code} />
                <FormInput label="Operations Phone" name="phone" value={libraryData.phone} onChange={handleChange} disabled={!isEditing} icon={Smartphone} error={errors.phone} />
                <FormInput label="Branch Capacity (Seats)" name="seats" type="number" value={libraryData.seats} onChange={handleChange} disabled={!isEditing} icon={Users} />
              </div>

              <div className="mt-10 space-y-2">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Physical Address</label>
                <textarea
                  name="address"
                  value={libraryData.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={`w-full bg-zinc-50 border border-zinc-200 text-zinc-950 rounded-2xl px-6 py-4 text-sm font-semibold outline-none transition-all min-h-[100px] ${!isEditing ? 'opacity-60' : 'focus:bg-white focus:border-primary/50'}`}
                />
              </div>
            </div>

            {/* Pricing Tiers */}
            <div className="bevel-card p-12 rounded-[3rem]">
              <div className="flex items-center gap-4 mb-10">
                <CreditCard className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold text-zinc-950 tracking-tight">Fee Architecture</h3>
              </div>
              <div className="grid sm:grid-cols-3 gap-8">
                <FormInput label="Morning (₹)" name="charges.morning" type="number" value={libraryData.charges.morning} onChange={handleChange} disabled={!isEditing} />
                <FormInput label="Evening (₹)" name="charges.evening" type="number" value={libraryData.charges.evening} onChange={handleChange} disabled={!isEditing} />
                <FormInput label="Full Day (₹)" name="charges.fullDay" type="number" value={libraryData.charges.fullDay} onChange={handleChange} disabled={!isEditing} />
              </div>
              {!isEditing && (
                <div className="mt-10 flex items-center gap-4 p-5 bg-primary/5 rounded-2xl border border-primary/10">
                  <Info className="w-5 h-5 text-primary shrink-0" />
                  <p className="text-xs text-zinc-500 font-medium leading-relaxed">Changes to fee architecture will apply immediately to all new member registrations.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-12">
            {/* Manager Info */}
            <div className="bg-zinc-950 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] pointer-events-none"></div>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Branch Management</h3>
                  <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Authorized Personnel</p>
                </div>
              </div>

              <div className="space-y-8">
                <FormInput label="Manager Name" name="manager" value={libraryData.manager} onChange={handleChange} disabled={!isEditing} error={errors.manager} />
                <FormInput label="Manager Phone" name="managerPhone" value={libraryData.managerPhone} onChange={handleChange} disabled={!isEditing} />
                <div className="pt-6 border-t border-white/5">
                   <FormInput label="System Access Key" name="staffPassword" type="password" value={libraryData.staffPassword} onChange={handleChange} disabled={!isEditing} icon={Lock} />
                   <p className="mt-4 text-[9px] text-zinc-500 font-bold uppercase tracking-widest">Keep this key confidential for staff entry.</p>
                </div>
              </div>
            </div>

            {/* Quick Analytics Summary */}
            <div className="bevel-card p-10 rounded-[3rem] space-y-8">
              <h3 className="text-sm font-bold text-zinc-950 uppercase tracking-widest flex items-center gap-3">
                <BarChart3 className="w-4 h-4 text-primary" /> Branch Health
              </h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-zinc-400 font-bold uppercase tracking-widest">Occupancy</span>
                  <span className="text-lg font-black text-zinc-950">78%</span>
                </div>
                <div className="w-full bg-zinc-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-primary h-full rounded-full" style={{ width: '78%' }}></div>
                </div>
                <div className="pt-6 grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-[10px] font-bold text-zinc-500 uppercase">System Online</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-zinc-300" />
                    <span className="text-[10px] font-bold text-zinc-500 uppercase">Synced</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Legend */}
            <div className="text-center opacity-40">
               <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-[0.4em]">UUID: {id?.substring(0,8)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LibraryDetailsPage;
