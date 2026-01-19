
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Library, Plus, LayoutGrid, Users, 
  Settings, Smartphone, 
  Search, Filter, MapPin, ExternalLink,
  Zap, Clock, ChartBar, Terminal, BookOpen,
  ArrowRight
} from 'lucide-react';

const StatCard = ({ label, value, trend, icon: Icon }: any) => (
  <div className="bevel-card p-8 rounded-3xl relative overflow-hidden group">
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <Icon className="w-12 h-12 text-zinc-950" />
    </div>
    <div className="flex items-center gap-3 mb-6">
      <div className="h-10 w-10 bg-zinc-50 rounded-xl flex items-center justify-center text-zinc-400">
        <Icon className="w-5 h-5" />
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{label}</span>
    </div>
    <div className="flex items-baseline gap-4">
      <h3 className="text-4xl font-extrabold text-zinc-950 tracking-tighter">{value}</h3>
      {trend && (
        <span className="text-[10px] font-bold text-green-500 flex items-center gap-1">
          <ArrowRight className="w-3 h-3 -rotate-45" /> {trend}
        </span>
      )}
    </div>
  </div>
);

const LibraryCard = ({ library }: any) => (
  <div className="bevel-card rounded-[2.5rem] overflow-hidden group hover:border-primary/30 transition-all duration-500">
    <div className="p-10">
      <div className="flex justify-between items-start mb-8">
        <div className="h-14 w-14 bg-zinc-950 text-primary rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
          <Library className="w-7 h-7" />
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[9px] font-bold uppercase tracking-widest border border-green-100">Live</div>
          <button className="h-8 w-8 text-zinc-300 hover:text-zinc-950 transition-colors">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="mb-8">
        <h3 className="text-2xl font-extrabold text-zinc-950 tracking-tighter mb-2 group-hover:text-primary transition-colors">{library.name}</h3>
        <div className="flex items-center gap-2 text-zinc-400">
          <MapPin className="w-3.5 h-3.5" />
          <span className="text-xs font-medium">{library.location}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-zinc-50 p-4 rounded-2xl">
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-3 h-3 text-zinc-400" />
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Seats Filled</span>
          </div>
          <p className="text-lg font-extrabold text-zinc-950 tracking-tight">{library.occupancy}%</p>
        </div>
        <div className="bg-zinc-50 p-4 rounded-2xl">
          <div className="flex items-center gap-2 mb-1">
            <ChartBar className="w-3 h-3 text-zinc-400" />
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Collection</span>
          </div>
          <p className="text-lg font-extrabold text-zinc-950 tracking-tight">₹{library.revenue}</p>
        </div>
      </div>

      <Link 
        to={`/admin/library/${library.id}`}
        className="flex items-center justify-center gap-3 w-full py-5 bg-zinc-950 text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-primary transition-all shadow-xl shadow-zinc-950/10"
      >
        Manage Library <ExternalLink className="w-4 h-4" />
      </Link>
    </div>
  </div>
);

const AdminDashboard: React.FC = () => {
  const libraries = [
    { id: '1', name: 'Apex Scholars Hub', location: 'Model Town, New Delhi', occupancy: 78, revenue: '1.2L', seats: 120 },
    { id: '2', name: 'Elite Study Center', location: 'Salt Lake, Kolkata', occupancy: 42, revenue: '85k', seats: 80 }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-8 tech-grid">
      <div className="max-w-7xl mx-auto">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
          <div className="text-left">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary text-white rounded-full mb-6">
              <BookOpen className="w-3.5 h-3.5" />
              <span className="text-[9px] font-black uppercase tracking-widest">Admin Control</span>
            </div>
            <h1 className="text-6xl font-extrabold text-zinc-950 tracking-tighter mb-4">Your <span className="text-primary italic">Dashboard.</span></h1>
            <p className="text-zinc-500 font-medium">An overview of all your library branches and performance.</p>
          </div>
          
          <Link 
            to="/setup-library"
            className="flex items-center gap-4 px-10 py-5 bg-zinc-950 text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-primary transition-all shadow-2xl"
          >
            Add New Library <Plus className="w-4 h-4" />
          </Link>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <StatCard label="Total Branches" value="02" trend="Growing" icon={Library} />
          <StatCard label="Total Seats" value="200" icon={LayoutGrid} />
          <StatCard label="Total Members" value="156" trend="+12%" icon={Users} />
          <StatCard label="Monthly Revenue" value="2.05L" trend="+8%" icon={ChartBar} />
        </div>

        {/* Library List */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-10 border-b border-zinc-100 pb-8">
            <h2 className="text-3xl font-extrabold text-zinc-950 tracking-tighter">Your Branches</h2>
            <div className="hidden sm:flex items-center gap-3 bg-white border border-zinc-200 rounded-full px-5 py-2.5">
              <Search className="w-3.5 h-3.5 text-zinc-300" />
              <input type="text" placeholder="Search branch name..." className="bg-transparent text-[11px] font-bold outline-none uppercase tracking-widest w-48" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {libraries.map((lib) => (
              <LibraryCard key={lib.id} library={lib} />
            ))}
            
            {/* Empty Library Placeholder */}
            <Link 
              to="/setup-library"
              className="group bevel-card rounded-[2.5rem] border-dashed border-2 flex flex-col items-center justify-center p-14 text-zinc-300 hover:border-primary/50 hover:text-primary transition-all duration-500"
            >
              <div className="h-16 w-16 bg-zinc-50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Plus className="w-8 h-8" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest">Add a New Branch</p>
            </Link>
          </div>
        </div>

        {/* System Footer */}
        <div className="mt-32 pt-10 border-t border-zinc-100 flex flex-col sm:flex-row justify-between items-center gap-8 opacity-60">
           <div className="flex items-center gap-3 text-zinc-400">
             <span className="text-[10px] font-bold uppercase tracking-widest">StudyZones Admin Panel v5.2</span>
           </div>
           <div className="flex items-center gap-10">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-zinc-300" />
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Last Updated: Just Now</span>
              </div>
              <div className="h-4 w-[1px] bg-zinc-100"></div>
              <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Secure Connection</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
