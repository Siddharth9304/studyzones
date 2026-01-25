import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, Library, ChevronRight, LayoutGrid, User } from 'lucide-react';

const Navbar = ({ adminData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine if logged in based on data existence
  const isLoggedIn = !!adminData?.admin;

  return (
    <nav
      className={`fixed w-full z-[100] transition-all duration-700 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-xl border-b border-zinc-200 py-3'
          : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-4 group">
            <div className="bg-zinc-950 p-2 rounded-lg shadow-2xl shadow-zinc-950/20 group-hover:scale-105 transition-all duration-300">
              <Library className="w-5 h-5 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-extrabold tracking-tighter text-zinc-950 uppercase leading-none">
                StudyZones
              </span>
              {/* <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1 h-1 bg-primary rounded-full animate-pulse"></span>
                <span className="text-[7px] font-black text-zinc-400 uppercase tracking-[0.4em]">
                  OS v5.2
                </span>
              </div> */}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {!isLoggedIn ? (
              <>
                <Link
                  to="https://studyzones-manager.web.app"
                  target='_blank'
                  className="text-[9px] font-bold uppercase tracking-[0.35em] text-zinc-950 hover:text-primary transition-all px-4"
                >
                  Manager Login
                </Link>
                <Link
                  to="/login"
                  className="text-[9px] font-bold uppercase tracking-[0.35em] text-zinc-950 hover:text-primary transition-all px-4"
                >
                  Admin Login
                </Link>
                <Link
                  to="/register"
                  className="px-8 py-3 bg-zinc-950 text-white rounded-xl text-[9px] font-bold uppercase tracking-[0.35em] hover:bg-primary transition-all flex items-center gap-4 shadow-xl shadow-zinc-950/10 btn-tactile"
                >
                  Initialize <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-4">
                 <div className="text-right hidden lg:block">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-950">
                        {adminData.admin.firstName} {adminData.admin.lastName}
                    </p>
                    <p className="text-[8px] font-bold uppercase tracking-widest text-zinc-400">
                        Administrator
                    </p>
                 </div>
                 <Link
                    to="/admin/dashboard"
                    className="flex items-center gap-3 px-6 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-[9px] font-black uppercase tracking-widest text-zinc-950 hover:border-primary transition-all"
                  >
                    <LayoutGrid className="w-4 h-4 text-primary" />
                    Dashboard
                 </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-zinc-950 hover:bg-zinc-100 rounded-xl transition-all"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute w-full bg-white border-b border-zinc-200 transition-all duration-500 ease-in-out ${
          isOpen
            ? 'max-h-[500px] opacity-100 py-12 shadow-2xl'
            : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="px-10 space-y-6 text-left">
          {!isLoggedIn ? (
            <div className="flex flex-col gap-4">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center border border-zinc-200 text-zinc-950 py-5 rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em]"
              >
                Admin Login
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-zinc-950 text-white py-5 rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] btn-tactile"
              >
                Create Master Entry
              </Link>
            </div>
          ) : (
            <Link
              to="/admin/dashboard"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-zinc-950 text-white py-5 rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] btn-tactile"
            >
              Master Dashboard
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;