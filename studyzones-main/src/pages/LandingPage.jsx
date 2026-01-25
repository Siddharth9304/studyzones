import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router';
import { 
  ArrowRight, LayoutGrid, Smartphone, 
  ChartBar, CheckCircle2, Play, 
  ChevronRight, Users, Gift, Bell, Database, Globe,
  ArrowLeft, ArrowRight as ArrowRightIcon, 
  SmartphoneNfc, Sparkles, MessageSquare, History, Wallet,
  Fingerprint, X, Send, User, Bot, Loader2, ExternalLink,
  Volume2, VolumeX, Maximize2, Pause // Added Pause icon
} from 'lucide-react';

/* ---------- CHATBOT WIDGET ---------- */
const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hi! I am the Library OS Assistant. How can I help you digitalize your branch today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (text = input) => {
    if (!text.trim()) return;

    // Add User Message
    setMessages(prev => [...prev, { type: 'user', text }]);
    setInput('');
    setIsTyping(true);

    // Simulate Response Delay
    setTimeout(() => {
      let botResponse = "I can help with that! Our system manages seats, fees, and students automatically.";
      const lowerText = text.toLowerCase();

      if (lowerText.includes('price') || lowerText.includes('cost')) {
        botResponse = "Our plans start at just ₹200/month. We also offer a 30-day free trial with no credit card required!";
      } else if (lowerText.includes('student') || lowerText.includes('app')) {
        botResponse = "Yes! We offer a premium Student Portal where members can track attendance, fees, and seat history directly.";
      } else if (lowerText.includes('demo') || lowerText.includes('trial')) {
        botResponse = "You can start a free trial instantly by clicking the 'Start Free Trial' button above. It takes less than 2 minutes to set up.";
      } else if (lowerText.includes('support') || lowerText.includes('contact')) {
         botResponse = "Our support team is available 24/7. You can email us at support@studyzones.app.";
      }

      setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  const suggestions = ["Pricing?", "Student App?", "Start Free Trial"];

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      {/* Chat Window */}
      <div 
        className={`bg-white border border-zinc-200 rounded-3xl shadow-2xl w-[350px] md:w-[400px] overflow-hidden transition-all duration-500 origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100 mb-4 translate-y-0' : 'scale-90 opacity-0 translate-y-10 pointer-events-none h-0 mb-0'
        }`}
      >
        {/* Header */}
        <div className="bg-zinc-950 p-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center border border-zinc-700">
                <Bot className="w-5 h-5 text-primary" />
             </div>
             <div>
                <h4 className="text-white font-bold text-sm">Library OS Assistant</h4>
                <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Online</span>
                </div>
             </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="h-[350px] overflow-y-auto p-5 bg-zinc-50 flex flex-col gap-4">
            {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm font-medium leading-relaxed ${
                        msg.type === 'user' 
                        ? 'bg-zinc-950 text-white rounded-br-none' 
                        : 'bg-white border border-zinc-200 text-zinc-600 rounded-bl-none shadow-sm'
                    }`}>
                        {msg.text}
                    </div>
                </div>
            ))}
            {isTyping && (
                 <div className="flex justify-start">
                    <div className="bg-white border border-zinc-200 p-4 rounded-2xl rounded-bl-none shadow-sm flex gap-1">
                        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce"></span>
                        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce delay-100"></span>
                        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce delay-200"></span>
                    </div>
                 </div>
            )}
            <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-zinc-100">
             {/* Suggestions */}
             {messages.length < 4 && (
                 <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar">
                    {suggestions.map(s => (
                        <button 
                            key={s} 
                            onClick={() => handleSend(s)}
                            className="px-3 py-1.5 bg-zinc-50 border border-zinc-200 rounded-lg text-[10px] font-bold uppercase tracking-wide text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950 whitespace-nowrap transition-colors"
                        >
                            {s}
                        </button>
                    ))}
                 </div>
             )}
             
             <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="relative"
             >
                <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about pricing, features..."
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl pl-4 pr-12 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all placeholder:text-zinc-400"
                />
                <button 
                    type="submit"
                    disabled={!input.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-zinc-950 text-white rounded-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary transition-colors"
                >
                    <Send className="w-3.5 h-3.5" />
                </button>
             </form>
        </div>
      </div>

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="h-16 w-16 bg-zinc-950 text-white rounded-full shadow-2xl shadow-zinc-950/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 group relative"
      >
        <div className="absolute inset-0 rounded-full border-2 border-white/10 group-hover:border-primary/50 transition-colors"></div>
        {isOpen ? (
            <X className="w-7 h-7" />
        ) : (
            <>
                <MessageSquare className="w-7 h-7 group-hover:text-primary transition-colors" />
                <span className="absolute top-0 right-0 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-primary border-2 border-zinc-950"></span>
                </span>
            </>
        )}
      </button>
    </div>
  );
};

/* ---------- HELPER COMPONENTS ---------- */

const FeatureCard = ({ icon: Icon, title, desc, tag, image }) => (
  <div className="bevel-card rounded-3xl group relative overflow-hidden transition-all hover:border-primary/20 flex flex-col h-full w-[320px] md:w-[380px] shrink-0 border border-zinc-100 bg-white shadow-sm">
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
        <img src={image} alt={title} className="w-full h-48 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
      </div>
    </div>
  </div>
);

/* ---------- LANDING PAGE ---------- */
const LandingPage = () => {
  const scrollRef = useRef(null);
  const videoRef = useRef(null);
  const progressBarRef = useRef(null);

  const [isPaused, setIsPaused] = useState(false); // For feature scroller
  
  // Video Player States
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("00:00");
  const [duration, setDuration] = useState("00:00");

  // Sync state with Video Element
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Video Handlers
  const togglePlay = (e) => {
    e.stopPropagation(); // Prevent click from bubbling if needed
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  };

  const formatTime = (time) => {
    if (!time) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration;
      const percent = (current / total) * 100;
      
      setProgress(percent);
      setCurrentTime(formatTime(current));
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(formatTime(videoRef.current.duration));
    }
  };

  const handleSeek = (e) => {
    e.stopPropagation();
    if (videoRef.current && progressBarRef.current) {
      const rect = progressBarRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const width = rect.width;
      const percent = x / width;
      
      videoRef.current.currentTime = percent * videoRef.current.duration;
    }
  };

  // Features Data
  const features = [
    { 
      tag: "COMMAND CENTER", icon: ChartBar, title: "Dashboard", 
      desc: "Get a bird's-eye view of your entire library floor. Real-time stats, revenue metrics, and alerts at a glance.", 
      image: "https://res.cloudinary.com/dca2tsaf6/image/upload/v1769281095/Dashboard-dark_akp6to.png"
    },
    { 
      tag: "SPACE LOGIC", icon: LayoutGrid, title: "Visual Seat Map", 
      desc: "Interactive seat mapping. Configure your floor plan exactly as it looks in reality with drag-and-drop ease.", 
      image: "https://res.cloudinary.com/dca2tsaf6/image/upload/v1769282144/Screenshot_2026-01-25_004140_npl8ok.png"
    },
    { 
      tag: "GRID VIEW", icon: Database, title: "Seat Matrix", 
      desc: "Quickly manage seat allocation with a dense, data-rich matrix view designed for high-volume operations.", 
      image: "https://res.cloudinary.com/dca2tsaf6/image/upload/v1769282144/Screenshot_2026-01-25_004213_o48ujw.png"
    },
    { 
      tag: "MEMBER DIRECTORY", icon: Users, title: "Users Page", 
      desc: "Centralized database of all students. Search, filter, and manage memberships and validity in seconds.", 
      image: "https://res.cloudinary.com/dca2tsaf6/image/upload/v1769282144/Screenshot_2026-01-25_004232_fa2cbp.png"
    },
    { 
      tag: "DEEP DIVE", icon: User, title: "User Details", 
      desc: "Comprehensive profile for every student including payment history, attendance logs, and personal documents.", 
      image: "https://res.cloudinary.com/dca2tsaf6/image/upload/v1769282146/Screenshot_2026-01-25_004439_iaicwn.png"
    },
    { 
      tag: "RESERVATIONS", icon: CheckCircle2, title: "Bookings Page", 
      desc: "Manage new admissions, seat renewals, and shift changes with a streamlined, error-free workflow.", 
      image: "https://res.cloudinary.com/dca2tsaf6/image/upload/v1769282145/Screenshot_2026-01-25_004311_i5uqrc.png"
    },
    { 
      tag: "TRACKING", icon: History, title: "Attendance Logs", 
      desc: "Live logs of student entries and exits. Integrated with QR scanning for automated, touchless access.", 
      image: "https://res.cloudinary.com/dca2tsaf6/image/upload/v1769282145/Screenshot_2026-01-25_004327_bhivra.png"
    },
    { 
      tag: "AESTHETICS", icon: Sparkles, title: "Multiple Themes", 
      desc: "Switch between Light, Dark, and System modes. A comfortable interface optimized for day or night shifts.", 
      image: "https://res.cloudinary.com/dca2tsaf6/image/upload/v1769282145/Screenshot_2026-01-25_004349_xbj89m.png"
    }
  ];

  // Auto Scroll Logic for Features
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId;
    const speed = 1;

    const scroll = () => {
      if (!isPaused) {
        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
            scrollContainer.scrollLeft = 0;
        } else {
            scrollContainer.scrollLeft += speed;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  const handleManualScroll = (direction) => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;
    
    const scrollAmount = 450;
    scrollContainer.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen relative">
      
      {/* ADD CHAT WIDGET HERE */}
      <ChatWidget />

      {/* --- HERO --- */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-zinc-950 rounded-full mb-10 shadow-2xl">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold text-white uppercase tracking-[0.2em]">The Ultimate Library OS</span>
          </div>

          <h1 className="text-6xl md:text-[110px] font-extrabold text-zinc-950 mb-10 tracking-tighter leading-[0.85]">
            Digitalize your <br/><span className="text-primary italic font-black">Library.</span>
          </h1>

          <p className="max-w-xl mx-auto text-zinc-500 text-lg md:text-xl font-medium mb-8 leading-relaxed">
            Stop using registers. Automate seat bookings, track attendance via QR codes, and grow your revenue with professional SaaS tools.
          </p>

          <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary/10 rounded-2xl mb-16 border border-primary/20">
            <Gift className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-zinc-950">Free 1-Month Trial for all new libraries. No credit card required.</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20">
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
            
            {/* --- MOVED: LIBRARY IMAGES ON TOP OF VIDEO --- */}
            <div className="mb-20">
              <div className="flex items-center justify-center gap-3 mb-8">
                <span className="h-px w-8 bg-zinc-300"></span>
                <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em]">Built For Modern Study Spaces</p>
                <span className="h-px w-8 bg-zinc-300"></span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 px-4">
                {[
                  "https://res.cloudinary.com/dca2tsaf6/image/upload/v1764490304/unnamed_2_wg01o1.webp",
                  "https://res.cloudinary.com/dca2tsaf6/image/upload/v1764490304/unnamed_1_cbzx19.webp",
                  "https://res.cloudinary.com/dca2tsaf6/image/upload/v1764490315/unnamed_3_bptsug.webp"
                ].map((img, i) => (
                  <div key={i} className="group relative rounded-3xl overflow-hidden aspect-[4/3] border border-zinc-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 bg-zinc-100">
                    <img src={img} alt="Library Interior" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                      <div>
                        <span className="text-primary text-[9px] font-bold uppercase tracking-widest block mb-1">Client Space</span>
                        <span className="text-white text-sm font-bold">Physical Branch {i+1}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* --- ADDED: NEW TITLE --- */}
            <div className="mb-8">
                <h2 className="text-2xl md:text-5xl font-extrabold text-zinc-950 tracking-tight">How to use it?</h2>
            </div>

            {/* --- VIDEO PREVIEW --- */}
            <div className="absolute -inset-10 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="relative bevel-card rounded-[3rem] p-4 md:p-8 bg-zinc-100 border-zinc-200">
              
              {/* VIDEO CONTAINER with GROUP class for hover effects */}
              <div className="bg-white rounded-[2.2rem] overflow-hidden shadow-2xl relative aspect-video border border-zinc-200/50 group cursor-pointer">
                
                {/* 1. TOP HEADER (Info Only) - Hidden by default, Visible on Group Hover */}
                <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-black/80 to-transparent flex items-start pt-6 px-8 justify-between z-30 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out translate-y-[-10px] group-hover:translate-y-0 pointer-events-none">
                  <div className="flex items-center gap-4">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                    </div>
                    <span className="text-[10px] font-bold text-white/80 uppercase tracking-widest ml-4 hidden md:block drop-shadow-md">Dashboard_Preview.v5</span>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="bg-primary px-4 py-1.5 rounded-full hidden md:block shadow-lg shadow-primary/20">
                      <span className="text-[10px] font-bold text-white uppercase tracking-widest">Status: Active</span>
                    </div>
                  </div>
                </div>

                {/* MAIN VIDEO */}
                <video 
                  ref={videoRef}
                  autoPlay 
                  muted={isMuted}
                  loop 
                  playsInline 
                  onClick={togglePlay} // Click video to play/pause
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  className="w-full h-full object-cover scale-[1.01]" 
                >
                  <source src="https://res.cloudinary.com/dca2tsaf6/video/upload/v1768828726/2026-01-09-17-24-04_upklbv.mp4" type="video/mp4" />
                </video>

                {/* 2. BOTTOM CONTROLS - Visible on Group Hover */}
                <div className="absolute bottom-0 left-0 w-full p-6 z-30 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-[10px] group-hover:translate-y-0">
                   <div className="bg-zinc-900/60 backdrop-blur-md p-3 rounded-2xl border border-white/10 flex items-center gap-4 shadow-xl">
                      
                      {/* Play/Pause Button */}
                      <button 
                        onClick={togglePlay}
                        className="text-white hover:text-primary transition-colors p-1"
                      >
                        {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                      </button>
                      
                      {/* Interactive Progress Bar */}
                      <div 
                        ref={progressBarRef}
                        onClick={handleSeek}
                        className="flex-grow h-6 flex items-center cursor-pointer group/progress relative"
                      >
                         {/* Background track */}
                         <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden relative">
                             {/* Filled track */}
                             <div 
                                style={{ width: `${progress}%` }} 
                                className="h-full bg-primary rounded-full relative"
                             ></div>
                         </div>
                         {/* Draggable Thumb (Visual only since click works) */}
                         <div 
                            style={{ left: `${progress}%` }}
                            className="absolute w-3 h-3 bg-white rounded-full shadow-md -translate-x-1/2 scale-0 group-hover/progress:scale-100 transition-transform"
                         ></div>
                      </div>
                      
                      <span className="text-[10px] font-mono text-white/80 w-20 text-center">{currentTime} / {duration}</span>
                      
                      {/* Mute Button (Now Bottom Right) */}
                      <button 
                        onClick={toggleMute}
                        className="text-white hover:text-primary transition-colors p-1"
                        title={isMuted ? "Unmute" : "Mute"}
                      >
                         {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>

                      <button className="text-white hover:text-primary transition-colors">
                        <Maximize2 className="w-4 h-4" />
                      </button>
                   </div>
                </div>
                
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- FEATURES SCROLLER --- */}
      <section id="features" className="pt-20 pb-32 bg-white/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-7xl font-extrabold text-zinc-950 mb-8 tracking-tighter leading-none">
            Everything You <span className="text-primary italic">Need.</span>
          </h2>
          <p className="text-zinc-500 text-lg font-medium max-w-xl mx-auto">
            Powerful tactical modules designed for library operators. Command every aspect of your branch from a unified interface.
          </p>
        </div>

        <div className="relative max-w-[100vw]">
          {/* Navigation Arrows */}
          <div className="absolute inset-y-0 left-0 flex items-center z-20 px-4 md:px-8 pointer-events-none">
            <button 
              onClick={() => handleManualScroll('left')}
              className="w-14 h-14 bg-white/90 backdrop-blur-md border border-zinc-200 text-zinc-950 rounded-2xl flex items-center justify-center transition-all hover:bg-zinc-950 hover:text-white shadow-xl pointer-events-auto active:scale-95"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          </div>
          
          <div className="absolute inset-y-0 right-0 flex items-center z-20 px-4 md:px-8 pointer-events-none">
            <button 
              onClick={() => handleManualScroll('right')}
              className="w-14 h-14 bg-white/90 backdrop-blur-md border border-zinc-200 text-zinc-950 rounded-2xl flex items-center justify-center transition-all hover:bg-zinc-950 hover:text-white shadow-xl pointer-events-auto active:scale-95"
            >
              <ArrowRightIcon className="w-6 h-6" />
            </button>
          </div>

          <div 
            ref={scrollRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex overflow-x-auto no-scrollbar gap-8 px-24 md:px-48 py-4 cursor-grab active:cursor-grabbing"
            style={{ scrollBehavior: isPaused ? 'smooth' : 'auto' }}
          >
            {[...features, ...features].map((f, i) => (
              <FeatureCard key={i} {...f} />
            ))}
          </div>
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
                {/* ... Student Hub Preview ... */}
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
              
              <div className="flex flex-col sm:flex-row gap-6">
                <button className="px-12 py-6 bg-white text-zinc-950 rounded-2xl text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-primary hover:text-white transition-all flex items-center gap-4">
                  Talk to Us About Portal <MessageSquare className="w-4 h-4" />
                </button>
                <a 
                    href="https://www.parikshalibrary.in/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-12 py-6 border border-zinc-700 text-white rounded-2xl text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-zinc-800 hover:border-zinc-600 transition-all flex items-center gap-4 group"
                >
                  View Live Example <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-primary" />
                </a>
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