import React, { useState } from 'react'; // Added useState
import { Link, Navigate } from 'react-router'; 
import { 
  Library, Plus, LayoutGrid, Users, 
  Settings, MapPin, ExternalLink,
  ChartBar, BookOpen, ArrowRight,
  Sparkles, ShieldCheck, Loader2 // Added Loader2
} from 'lucide-react';
import axiosClient from '../config/axios';

/* ---------- STAT CARD ---------- */
const StatCard = ({ label, value, trend, icon: Icon }) => (
  <div className="bevel-card p-8 rounded-3xl relative overflow-hidden group bg-white">
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <Icon className="w-12 h-12 text-zinc-950" />
    </div>

    <div className="flex items-center gap-3 mb-6">
      <div className="h-10 w-10 bg-zinc-50 rounded-xl flex items-center justify-center text-zinc-400">
        <Icon className="w-5 h-5" />
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
        {label}
      </span>
    </div>

    <div className="flex items-baseline gap-4">
      <h3 className="text-4xl font-extrabold text-zinc-950 tracking-tighter">
        {value}
      </h3>
      {trend && (
        <span className="text-[10px] font-bold text-green-500 flex items-center gap-1">
          <ArrowRight className="w-3 h-3 -rotate-45" /> {trend}
        </span>
      )}
    </div>
  </div>
);

/* ---------- LIBRARY CARD ---------- */
const LibraryCard = ({ library, handleManageLibrary, loadingLibraryId }) => {
    const estRevenue = library.charges?.fullday || 0; 
    
    // Check if this specific card is loading
    const isLoading = loadingLibraryId === library._id;
    // Check if any card is loading (to disable buttons on others)
    const isAnyLoading = loadingLibraryId !== null;

    return (
      <div className="bevel-card rounded-[2.5rem] overflow-hidden group hover:border-primary/30 transition-all duration-500 bg-white">
        <div className="p-10">
          <div className="flex justify-between items-start mb-8">
            <div className="h-14 w-14 bg-zinc-950 text-primary rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
              <Library className="w-7 h-7" />
            </div>
    
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[9px] font-bold uppercase tracking-widest border border-green-100">
                Active
              </div>
              <Link to={`/admin/library/${library.librarySlug}`} className="h-8 w-8 flex items-center justify-center text-zinc-300 hover:text-zinc-950 transition-colors">
                <Settings className="w-4 h-4" />
              </Link>
            </div>
          </div>
    
          <div className="mb-8">
            <h3 className="text-2xl font-extrabold text-zinc-950 tracking-tighter mb-2 group-hover:text-primary transition-colors line-clamp-1">
              {library.libraryName}
            </h3>
            <div className="flex items-center gap-2 text-zinc-400">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="text-xs font-medium line-clamp-1">{library.libraryAddress || "No address set"}</span>
            </div>
          </div>
    
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-zinc-50 p-4 rounded-2xl">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-3 h-3 text-zinc-400" />
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">
                  Capacity
                </span>
              </div>
              <p className="text-lg font-extrabold text-zinc-950 tracking-tight">
                {library.noSeats} <span className="text-xs font-medium text-zinc-400">Seats</span>
              </p>
            </div>
    
            <div className="bg-zinc-50 p-4 rounded-2xl">
              <div className="flex items-center gap-2 mb-1">
                <ChartBar className="w-3 h-3 text-zinc-400" />
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">
                  Base Rate
                </span>
              </div>
              <p className="text-lg font-extrabold text-zinc-950 tracking-tight">
                ₹{estRevenue}
              </p>
            </div>
          </div>
    
          <button
            disabled={isAnyLoading}
            onClick={() => { handleManageLibrary(library._id) }}
            className={`flex items-center justify-center gap-3 w-full py-5 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all shadow-xl shadow-zinc-950/10 
              ${isLoading 
                ? "bg-zinc-800 text-zinc-400 cursor-wait" 
                : "bg-zinc-950 text-white hover:bg-primary cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              }`}
          >
            {isLoading ? (
                <>
                    Connecting <Loader2 className="w-4 h-4 animate-spin" />
                </>
            ) : (
                <>
                    Manage Branch <ExternalLink className="w-4 h-4" />
                </>
            )}
          </button>
        </div>
      </div>
    );
};

/* ---------- ONBOARDING VIEW (Empty State) ---------- */
const EmptyState = ({ firstName }) => (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
        <div className="relative mb-12">
            <div className="absolute inset-0 bg-primary blur-[80px] opacity-20 rounded-full animate-pulse" />
            <div className="relative h-32 w-32 bg-zinc-950 text-primary rounded-[2.5rem] flex items-center justify-center shadow-2xl mx-auto border-4 border-white">
                <Sparkles className="w-14 h-14" />
            </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-zinc-950 mb-6 tracking-tighter">
            Welcome, <span className="text-primary italic">{firstName}.</span>
        </h1>
        
        <p className="text-xl text-zinc-500 font-medium mb-12 leading-relaxed max-w-lg mx-auto">
            Your admin workspace is ready. Initialize your first library branch to start managing seats and bookings.
        </p>

        <Link
            to="/setup-library"
            className="group relative inline-flex items-center gap-4 px-12 py-6 bg-zinc-950 text-white rounded-3xl text-xs font-bold uppercase tracking-[0.25em] hover:bg-zinc-900 transition-all shadow-2xl hover:scale-105 active:scale-95 duration-300 overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
            Initialize System
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
    </div>
);

/* ---------- MAIN DASHBOARD ---------- */
const AdminDashboard = ({ adminData }) => {
  const [loadingLibraryId, setLoadingLibraryId] = useState(null); // State to track loading ID

  // 1. Protect Route: If no admin data, redirect to login
  if (!adminData || !adminData.admin) {
    return <Navigate to="/login" replace />;
  }

  const { admin, libraries } = adminData;

  const handleManageLibrary = async (libraryId) => {
    // Prevent double clicking if something is already loading
    if(loadingLibraryId) return; 

    setLoadingLibraryId(libraryId); // Start Loading
    try {
      const {data} = await axiosClient.get(`auth/admin/login-to-manager-panel/${libraryId}`);
      window.open(data.redirectUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      console.error(err.message);
    } finally {
      setLoadingLibraryId(null);
    }
  }

  // 2. CHECK: If no libraries, show Onboarding View
  if (!libraries || libraries.length === 0) {
      return (
          <div className="min-h-screen pt-20 px-6 tech-grid relative overflow-hidden">
              <EmptyState firstName={admin.firstName} />
          </div>
      );
  }

  // 3. Normal Dashboard View
  const totalBranches = libraries.length;
  const totalSeats = libraries.reduce((sum, lib) => sum + (lib.noSeats || 0), 0);
  
  const totalMembers = 0; 
  const monthlyRevenue = 0; 

  return (
    <div className="min-h-screen pt-32 pb-20 px-8 tech-grid">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
          <div>
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary text-white rounded-full mb-6">
              <BookOpen className="w-3.5 h-3.5" />
              <span className="text-[9px] font-black uppercase tracking-widest">
                Admin Control
              </span>
            </div>

            <h1 className="text-6xl font-extrabold text-zinc-950 tracking-tighter mb-4">
              Overview.
            </h1>
            <p className="text-zinc-500 font-medium">
              Managing <strong>{libraries.length}</strong> active library branches.
            </p>
          </div>

          <Link
            to="/setup-library"
            className="flex items-center gap-4 px-10 py-5 bg-zinc-950 text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-primary transition-all shadow-2xl btn-tactile"
          >
            Add New Library <Plus className="w-4 h-4" />
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <StatCard label="Total Branches" value={totalBranches.toString().padStart(2, '0')} trend="Active" icon={Library} />
          <StatCard label="Total Seats" value={totalSeats} icon={LayoutGrid} />
          <StatCard label="Total Members" value={totalMembers} trend="No Data" icon={Users} />
          <StatCard label="Monthly Revenue" value={`₹${monthlyRevenue}`} trend="No Data" icon={ChartBar} />
        </div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Map Real Backend Data */}
          {libraries.map((lib) => (
            <LibraryCard 
                key={lib._id} 
                library={lib} 
                handleManageLibrary={handleManageLibrary}
                loadingLibraryId={loadingLibraryId} // Pass down the loading state
            />
          ))}

          {/* Add New Card */}
          <Link
            to="/setup-library"
            className="group bevel-card rounded-[2.5rem] border-dashed border-2 flex flex-col items-center justify-center p-14 text-zinc-300 hover:border-primary/50 hover:text-primary transition-all min-h-[400px]"
          >
            <div className="h-16 w-16 rounded-full bg-zinc-50 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                <Plus className="w-8 h-8" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest">
              Initialize New Branch
            </p>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;