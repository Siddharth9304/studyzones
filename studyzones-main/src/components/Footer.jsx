import React from 'react';
import {
  Library,
  Mail,
  Phone,
  Twitter,
  Linkedin,
  Github,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-zinc-100 pt-32 pb-24 tech-grid">
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-24 mb-32">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-5 mb-10">
              <div className="bg-zinc-950 p-2.5 rounded-xl shadow-xl shadow-zinc-950/20">
                <Library className="w-5 h-5 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-tighter text-zinc-950 uppercase leading-none">
                  StudyZones
                </span>
                <span className="text-[7px] font-bold text-primary uppercase tracking-[0.4em] mt-0.5">
                  Operating System
                </span>
              </div>
            </div>

            <p className="text-zinc-500 text-xs leading-relaxed mb-12 font-medium opacity-80">
              The high-precision operating system for modern study hubs.
              Engineering the tactical infrastructure for the achievers of
              tomorrow.
            </p>

            <div className="flex items-center gap-4">
              {[Twitter, Linkedin, Github].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-10 h-10 bevel-card rounded-lg flex items-center justify-center text-zinc-400 hover:text-primary hover:border-primary/50 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[9px] font-bold text-zinc-950 uppercase tracking-[0.4em] mb-12">
              Core Modules
            </h4>
            <ul className="space-y-6 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              {['Space Topology', 'Registry Sync', 'Revenue Vault', 'Node Command'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="hover:text-primary transition-colors flex items-center gap-3 group"
                    >
                      {item}
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-primary" />
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-[9px] font-bold text-zinc-950 uppercase tracking-[0.4em] mb-12">
              System Resources
            </h4>
            <ul className="space-y-6 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              {['Documentation', 'Support Desk', 'Security Protocol', 'Privacy Archive'].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-primary transition-colors">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-[9px] font-bold text-zinc-950 uppercase tracking-[0.4em] mb-12">
              Operations Desk
            </h4>
            <ul className="space-y-10">
              <li className="flex items-center gap-5">
                <div className="w-10 h-10 bevel-card rounded-lg flex items-center justify-center text-primary shadow-sm">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="text-[10px] font-bold text-zinc-950 uppercase tracking-widest">
                  ops@studyzones.app
                </div>
              </li>
              <li className="flex items-center gap-5">
                <div className="w-10 h-10 bevel-card rounded-lg flex items-center justify-center text-primary shadow-sm">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="text-[10px] font-bold text-zinc-950 uppercase tracking-widest">
                  1-800-STUDY-OS
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-20 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-4 h-4 text-zinc-200" />
            <p className="text-[9px] font-bold text-zinc-300 uppercase tracking-[0.4em]">
              © {new Date().getFullYear()} StudyZones. Tactical Management.
            </p>
          </div>

          <div className="flex gap-16">
            <span className="text-[9px] font-bold text-zinc-300 uppercase tracking-[0.4em]">
              AES-256 SECURED
            </span>
            <span className="text-[9px] font-bold text-zinc-300 uppercase tracking-[0.4em]">
              v5.2.0-TACTICAL
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
