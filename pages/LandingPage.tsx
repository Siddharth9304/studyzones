
import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, LayoutGrid, Smartphone, 
  Zap, ChartBar, CheckCircle2, Play, 
  ChevronRight, Library, Command, Box, Terminal,
  Users, CreditCard, ShieldCheck, Gift, Bell, Database, Globe,
  ArrowLeft, ArrowRight as ArrowRightIcon, Cpu, BarChart3, Fingerprint, Shield,
  SmartphoneNfc, Sparkles, MessageSquare, History, Wallet
} from 'lucide-react';

const MatrixDot: React.FC<{ status: 'booked' | 'active' | 'free' }> = ({ status }) => (
  <div className={`w-3 h-3 rounded-full ${
    status === 'booked' ? 'bg-zinc-200' : 
    status === 'active' ? 'bg-primary animate-pulse-dot' : 
    'bg-white border border-zinc-200'
  }`} />
);

const FeatureCard = ({ icon: Icon, title, desc, tag, image }: any) => (
  <div className="bevel-card rounded-3xl group relative overflow-hidden transition-all hover:border-primary/20 flex flex-col h-full w-[320px] md:w-[380px] shrink-0 snap-center">
    <div className="p-8 md:p-10">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-8 w-8 bg-zinc-950 text-white rounded-lg flex items-center justify-center">
          <Icon className="w-4 h-4" />
        </div>
        <span className="text-[9px] font-bold text-primary uppercase tracking-[0.3em]">{tag}</span>
      </div>
      <h3 className="text-xl font-bold text-zinc-950 mb-4 tracking-tight">{title}</h3>
      <p className="text-zinc-500 text-sm font-medium leading-relaxed mb-8">{desc}</p>
    </div>
    <div className="mt-auto px-6 pb-6">
      <div className="rounded-2xl overflow-hidden border border-zinc-100 shadow-inner bg-zinc-50 relative group-hover:scale-[1.02] transition-transform duration-500">
        <img src={image} alt={title} className="w-full h-48 object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
      </div>
    </div>
  </div>
);

const LandingPage: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const features = [
    { 
      tag: "SPACE LOGIC", icon: LayoutGrid, title: "Visual Seat Map", 
      desc: "Get a bird's-eye view of your entire library floor. Real-time availability updated every second.", 
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
    },
    { 
      tag: "ID NODE", icon: Fingerprint, title: "QR Access Entry", 
      desc: "Touchless attendance for students. Secure digital ID cards automatically generated for every member.", 
      image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&q=80&w=800"
    },
    { 
      tag: "FINANCE VAULT", icon: ChartBar, title: "Fee Command", 
      desc: "Automated payment tracking. System detects and alerts you on due dates—zero manual entry needed.", 
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800"
    },
    { 
      tag: "AUTO COMMS", icon: Bell, title: "Smart Alerts", 
      desc: "Automated WhatsApp and email reminders for fee cycles, holiday notices, and announcements.", 
      image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&q=80&w=800"
    },
    { 
      tag: "CLOUD REGISTRY", icon: Database, title: "Secure Archive", 
      desc: "All member data is AES-256 encrypted. Access your library operations from any device globally.", 
      image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=800"
    },
    { 
      tag: "MASTER FLOW", icon: Globe, title: "Multi-Branch Control", 
      desc: "Manage 2 or 50 branches from a single dashboard. Unified revenue and seat analytics.", 
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800"
    }
  ];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    const speed = 1;

    const scroll = () => {
      if (!isPaused) {
        scrollContainer.scrollLeft += speed;
        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
          scrollContainer.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  const handleManualScroll = (direction: 'left' | 'right') => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;
    
    const scrollAmount = 400;
    scrollContainer.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen">
      {/* --- HERO --- */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-zinc-950 rounded-full mb-10 shadow-2xl">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold text-white uppercase tracking-[0.2em]">The Ultimate Library OS</span>
          </div>

          <h1 className="text-6xl md:text-[110px] font-extrabold text-zinc-950 mb-10 tracking-tighter leading-[0.85]">
            Command your <br/><span className="text-primary italic font-black">Library.</span>
          </h1>

          <p className="max-w-xl mx-auto text-zinc-500 text-lg md:text-xl font-medium mb-8 leading-relaxed">
            Stop using registers. Automate seat bookings, track attendance via QR codes, and grow your revenue with professional SaaS tools.
          </p>

          <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary/10 rounded-2xl mb-16 border border-primary/20">
            <Gift className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-zinc-950">Free 1-Month Trial for all new libraries. No credit card required.</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-32">
            <Link 
              to="/register" 
              className="w-full sm:w-auto px-12 py-5 bg-zinc-950 text-white rounded-2xl text-[10px] font-bold uppercase tracking-[0.25em] btn-tactile flex items-center justify-center gap-4"
            >
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </Link>
            <button 
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-12 py-5 bg-white text-zinc-950 border border-zinc-200 rounded-2xl text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-zinc-100 transition-all flex items-center justify-center gap-3"
            >
              See App Features <Play className="w-4 h-4 fill-current" />
            </button>
          </div>

          <div className="max-w-6xl mx-auto relative group">
            <div className="absolute -inset-10 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="relative bevel-card rounded-[3rem] p-4 md:p-8 bg-zinc-100 border-zinc-200">
              <div className="bg-white rounded-[2.2rem] overflow-hidden shadow-2xl relative aspect-video border border-zinc-200/50">
                <div className="absolute top-0 left-0 w-full h-14 bg-zinc-950 flex items-center px-8 justify-between z-30">
                  <div className="flex items-center gap-4">
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-zinc-800"></div>
                      <div className="w-2 h-2 rounded-full bg-zinc-800"></div>
                      <div className="w-2 h-2 rounded-full bg-zinc-800"></div>
                    </div>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-4">Dashboard_Preview.v5</span>
                  </div>
                  <div className="bg-primary/10 px-4 py-1.5 rounded-md">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Status: Active</span>
                  </div>
                </div>
                <video 
                  autoPlay muted loop playsInline 
                  className="w-full h-full object-cover pt-14 opacity-90"
                >
                  <source src="https://res.cloudinary.com/dca2tsaf6/video/upload/v1768828726/2026-01-09-17-24-04_upklbv.mp4" type="video/mp4" />
                </video>
              </div>
            </div>

            <div className="absolute -bottom-12 -left-8 md:-left-20 group">
              <div className="bevel-card p-6 rounded-3xl flex flex-col gap-4 min-w-[200px] hover:border-primary/50 transition-colors">
                <div className="flex justify-between items-center border-b border-zinc-100 pb-4">
                  <span className="text-[10px] font-bold uppercase text-zinc-400">Live Seat Map</span>
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {[1,2,3,4,5,6,7,8,9,0].map((i) => (
                    <MatrixDot key={i} status={i % 3 === 0 ? 'active' : i % 2 === 0 ? 'booked' : 'free'} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SCROLLER --- */}
      <section id="features" className="py-32 bg-white/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-7xl font-extrabold text-zinc-950 mb-8 tracking-tighter leading-none">
            Everything You <span className="text-primary italic">Need.</span>
          </h2>
          <p className="text-zinc-500 text-lg font-medium max-w-xl mx-auto">
            Powerful tactical modules designed for library operators. Command every aspect of your branch from a unified interface.
          </p>
        </div>

        <div className="relative max-w-[100vw]">
          {/* Navigation Arrows - Sides */}
          <div className="absolute inset-y-0 left-0 flex items-center z-20 px-4 md:px-8">
            <button 
              onClick={() => handleManualScroll('left')}
              className="w-14 h-14 bg-white/80 backdrop-blur-md border border-zinc-200 text-zinc-950 rounded-2xl flex items-center justify-center transition-all hover:bg-primary hover:text-white hover:border-primary shadow-xl hover:-translate-x-1"
              aria-label="Scroll Left"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          </div>
          
          <div className="absolute inset-y-0 right-0 flex items-center z-20 px-4 md:px-8">
            <button 
              onClick={() => handleManualScroll('right')}
              className="w-14 h-14 bg-white/80 backdrop-blur-md border border-zinc-200 text-zinc-950 rounded-2xl flex items-center justify-center transition-all hover:bg-primary hover:text-white hover:border-primary shadow-xl hover:translate-x-1"
              aria-label="Scroll Right"
            >
              <ArrowRightIcon className="w-6 h-6" />
            </button>
          </div>

          <div 
            ref={scrollRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex overflow-x-auto no-scrollbar gap-8 px-24 md:px-48 py-4 snap-x snap-mandatory cursor-grab active:cursor-grabbing scroll-smooth"
          >
            {features.map((f, i) => (
              <FeatureCard key={i} {...f} />
            ))}
            {/* Loop for seamless feel */}
            {features.map((f, i) => (
              <FeatureCard key={`dup-${i}`} {...f} />
            ))}
          </div>
          
          {/* Decorative Gradients */}
          <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-zinc-50 to-transparent pointer-events-none z-10 hidden md:block"></div>
          <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-zinc-50 to-transparent pointer-events-none z-10 hidden md:block"></div>
        </div>
      </section>

      {/* --- STUDENT EXPERIENCE UPGRADE --- */}
      <section className="py-32 px-6 bg-zinc-950 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none tech-grid"></div>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-10 bg-primary/20 blur-[100px] rounded-full"></div>
              <div className="relative bg-zinc-900 border border-zinc-800 rounded-[3rem] p-6 md:p-10 shadow-2xl">
                <div className="flex items-center justify-between mb-8 border-b border-zinc-800 pb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold tracking-tight">Student Hub Preview</h4>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Personalized App Experience</p>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
                    <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Sparkles, label: "Live Attendance", value: "98% Punctual" },
                    { icon: History, label: "Booking History", value: "24 Sessions" },
                    { icon: Wallet, label: "Payment Status", value: "Paid" },
                    { icon: SmartphoneNfc, label: "Digital Entry", value: "Active Key" }
                  ].map((stat, i) => (
                    <div key={i} className="bg-zinc-950 border border-zinc-800 p-6 rounded-2xl group hover:border-primary/50 transition-all">
                      <stat.icon className="w-6 h-6 text-primary mb-4" />
                      <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest mb-1">{stat.label}</p>
                      <p className="text-lg font-bold">{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 bg-zinc-950 border border-zinc-800 p-6 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-zinc-800 overflow-hidden border-2 border-primary/20">
                      <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100" alt="Student" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Welcome back, Alex</p>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Seat A-12 • Morning Shift</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-zinc-700" />
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/20 text-primary border border-primary/20 rounded-full mb-8">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="text-[10px] font-black uppercase tracking-widest">Premium Upgrade</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-extrabold mb-10 tracking-tighter leading-none">
                Empower Students With <span className="text-primary italic underline decoration-zinc-800 underline-offset-8">Their Portal.</span>
              </h2>
              <p className="text-zinc-400 text-lg font-medium mb-12 leading-relaxed">
                Unlock a personalized student portal module. Members can track their attendance, manage seat logs, and check payment status from their own branded dashboard under your library's identity.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8 mb-12">
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                    <Globe className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Custom Domains</h4>
                    <p className="text-xs text-zinc-500 leading-relaxed font-medium">YourLibrary.com portal for your students.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                    <Smartphone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">White-Label Apps</h4>
                    <p className="text-xs text-zinc-500 leading-relaxed font-medium">Your own app on students' home screens.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6">
                <button className="px-12 py-6 bg-white text-zinc-950 rounded-2xl text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-primary hover:text-white transition-all flex items-center gap-4">
                  Talk to Us About Portal Upgrade <MessageSquare className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PRICING --- */}
      <section id="pricing" className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-8xl font-extrabold text-zinc-950 mb-4 tracking-tighter">Affordable Plans.</h2>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-[11px] mb-12">Start your 30-day free trial today. Cancel anytime.</p>
          
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Monthly */}
            <div className="bevel-card p-12 rounded-[3rem] text-left hover:border-zinc-300 transition-all border-2 border-transparent flex flex-col">
              <h3 className="text-xl font-bold text-zinc-950 mb-2">Monthly</h3>
              <div className="flex items-baseline gap-2 mb-10">
                <span className="text-5xl font-extrabold text-zinc-950">₹200</span>
                <span className="text-zinc-400 font-bold uppercase text-[10px]">/Month</span>
              </div>
              <ul className="space-y-5 mb-12 flex-grow">
                {['Unlimited Seat Management', 'QR Code Attendance', 'Fee Management', 'Branch Control', 'Privacy First'].map(f => (
                  <li key={f} className="flex items-center gap-3 text-xs font-bold text-zinc-600">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/register" className="block w-full text-center py-5 bg-zinc-900 text-white rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-black transition-all">Start Trial</Link>
            </div>

            {/* Yearly - Best Value */}
            <div className="bg-zinc-950 p-12 rounded-[3rem] text-left relative overflow-hidden group border-2 border-primary/30 flex flex-col scale-105 z-10 shadow-2xl">
               <div className="absolute top-0 right-0 bg-primary px-6 py-2 rounded-bl-3xl text-[10px] font-bold uppercase tracking-[0.2em] text-white">Save ₹400 Yearly</div>
              <h3 className="text-xl font-bold text-white mb-2">Yearly</h3>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-6xl font-extrabold text-white">₹2000</span>
                <span className="text-zinc-500 font-bold uppercase text-[10px]">/Year</span>
              </div>
              <p className="text-primary text-[9px] font-bold uppercase tracking-[0.3em] mb-10">Best Value</p>
              <ul className="space-y-5 mb-12 flex-grow">
                {['Everything in Monthly', 'Multi-Branch Control', 'Custom Reports (Excel)', 'Priority Support', 'Cloud Backups'].map(f => (
                  <li key={f} className="flex items-center gap-3 text-xs font-bold text-zinc-400">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/register" className="block w-full text-center py-5 bg-primary text-white rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] shadow-xl hover:bg-white hover:text-primary transition-all">Get Started</Link>
            </div>

            {/* Enterprise / Custom Upgrade */}
            <div className="bevel-card p-12 rounded-[3rem] text-left hover:border-primary/20 transition-all border-2 border-zinc-100 flex flex-col bg-zinc-50/50">
              <h3 className="text-xl font-bold text-zinc-950 mb-2">Enterprise</h3>
              <div className="flex items-baseline gap-2 mb-10">
                <span className="text-4xl font-extrabold text-zinc-950 italic">Custom</span>
              </div>
              <ul className="space-y-5 mb-12 flex-grow">
                {[
                  'Personalized Student Portal',
                  'Your Own Branded App',
                  'White-Label Dashboard',
                  'Dedicated Account Manager',
                  'Custom Tech Integrations'
                ].map(f => (
                  <li key={f} className="flex items-center gap-3 text-xs font-bold text-zinc-600">
                    <Sparkles className="w-4 h-4 text-primary" /> {f}
                  </li>
                ))}
              </ul>
              <button className="block w-full text-center py-5 bg-white text-zinc-950 border border-zinc-200 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] hover:border-zinc-950 transition-all">Talk To Us</button>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER CTA --- */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto bg-zinc-100 rounded-[4rem] p-16 md:p-32 text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px]"></div>
          <h2 className="text-6xl md:text-[140px] font-extrabold text-zinc-950 mb-16 tracking-tighter leading-[0.75] relative z-10">
            Go Digital <br/><span className="text-primary italic">Today.</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-10 relative z-10">
            <Link 
              to="/register" 
              className="w-full sm:w-auto px-16 py-7 bg-zinc-950 text-white rounded-2xl text-[10px] font-bold uppercase tracking-[0.25em] btn-tactile flex items-center justify-center gap-5"
            >
              Initialize Your Library <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
