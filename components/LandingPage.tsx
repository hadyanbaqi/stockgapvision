import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  Search, BarChart2, PieChart as PieChartIcon, Zap, ChevronRight, CheckCircle2, 
  Menu, X, ShieldCheck, Database, Layers, ArrowUpRight, Lock, TrendingUp, AlertCircle, XCircle
} from 'lucide-react';

// --- Data Constants ---

const GAP_DATA = [
  { name: 'Jan', volume: 4000, assets: 2400 },
  { name: 'Feb', volume: 3000, assets: 1398 },
  { name: 'Mar', volume: 9800, assets: 2000 }, // Huge gap here
  { name: 'Apr', volume: 2780, assets: 3908 },
  { name: 'May', volume: 1890, assets: 4800 },
  { name: 'Jun', volume: 2390, assets: 3800 },
  { name: 'Jul', volume: 3490, assets: 4300 },
];

const NICHE_DATA = [
  { name: 'Underserved', value: 70 },
  { name: 'Saturated', value: 30 },
];

const COLORS = ['#00FFC2', '#FF4D4D'];

const RANKING_DATA = [
  { keyword: "cyberpunk city", rank: 1, volume: "12.5k", change: "+2" },
  { keyword: "remote work", rank: 4, volume: "8.2k", change: "-1" },
  { keyword: "ai robot", rank: 12, volume: "22.1k", change: "+15" },
  { keyword: "sustainable energy", rank: 2, volume: "5.4k", change: "+5" },
];

// --- Components ---

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center">
            <BarChart2 className="text-black w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white group-hover:text-primary transition-colors">
            GapVision
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          {['Features', 'Methodology', 'Pricing'].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-white transition-colors">
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex">
          <a href="#pricing" className="px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white text-sm font-medium transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
            Request Early Access
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full glass border-b border-white/10 p-6 flex flex-col gap-4 md:hidden">
          {['Features', 'Methodology', 'Pricing'].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-gray-300 hover:text-white py-2" onClick={() => setIsOpen(false)}>
              {link}
            </a>
          ))}
           <a href="#pricing" onClick={() => setIsOpen(false)} className="block w-full text-center py-3 rounded-lg bg-primary text-black font-bold mt-4">
            Request Early Access
          </a>
        </div>
      )}
    </nav>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] animate-pulse-slow" />
          <div className="absolute bottom-[-10%] right-[20%] w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center relative z-10">
        
        {/* Badge */}
        <div className="mb-8 animate-float">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider shadow-[0_0_20px_rgba(0,255,194,0.1)]">
            <ShieldCheck className="w-4 h-4" />
            Designed for the Adobe Stock Partner Ecosystem
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight max-w-5xl">
          The First Intelligence Engine Built <br className="hidden md:block" />
          <span className="text-gradient">Exclusively for Adobe Stock.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
          Stop guessing. We analyze millions of market signals to empower you to create assets that buyers are actively searching for right now. Grow your earnings with confidence.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a href="#pricing" className="block text-center w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-teal-400 text-black font-bold text-lg hover:shadow-[0_0_30px_rgba(0,255,194,0.4)] transition-all transform hover:-translate-y-1">
            Join Waitlist
          </a>
          <a href="#features" className="block text-center w-full sm:w-auto px-8 py-4 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-all flex items-center justify-center gap-2">
            <Zap className="w-5 h-5" />
            How it Works
          </a>
        </div>

        {/* Enhanced Visualization */}
        <div className="mt-20 relative w-full max-w-5xl h-[500px] perspective-1000">
            
            {/* Central Intelligence Hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="relative w-32 h-32 flex items-center justify-center">
                    {/* Core */}
                    <div className="w-20 h-20 rounded-full bg-[#0A0A0F] border border-primary/50 shadow-[0_0_50px_rgba(0,255,194,0.3)] flex items-center justify-center z-20 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-50"></div>
                        <Database className="text-primary w-8 h-8 relative z-10" />
                    </div>
                    
                    {/* Spinning Rings */}
                    <div className="absolute inset-[-4px] border border-primary/20 rounded-full animate-[spin_8s_linear_infinite]" />
                    <div className="absolute inset-[-12px] border border-dashed border-primary/10 rounded-full animate-[spin_12s_linear_infinite_reverse]" />
                    <div className="absolute inset-[-24px] border border-white/5 rounded-full animate-pulse" />
                </div>
            </div>

            {/* Connecting Lines (SVG) */}
            <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none">
                <defs>
                    <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="transparent" />
                        <stop offset="50%" stopColor="rgba(0, 255, 194, 0.5)" />
                        <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                </defs>

                {/* Left Connections */}
                <path d="M 50% 50% L 15% 30%" stroke="url(#beam-gradient)" strokeWidth="1" className="opacity-30" />
                <path d="M 50% 50% L 10% 75%" stroke="url(#beam-gradient)" strokeWidth="1" className="opacity-30" />
                
                {/* Right Connections */}
                <path d="M 50% 50% L 85% 25%" stroke="url(#beam-gradient)" strokeWidth="1" className="opacity-30" />
                <path d="M 50% 50% L 90% 65%" stroke="url(#beam-gradient)" strokeWidth="1" className="opacity-30" />

                {/* Moving Particles (Data Flow) */}
                <circle r="3" fill="#00FFC2">
                    <animateMotion dur="3s" repeatCount="indefinite" path="M 15% 30% L 50% 50%" />
                </circle>
                <circle r="2" fill="#00FFC2" opacity="0.7">
                    <animateMotion dur="5s" repeatCount="indefinite" path="M 10% 75% L 50% 50%" />
                </circle>
                <circle r="3" fill="#FF4D4D">
                    <animateMotion dur="2.5s" repeatCount="indefinite" path="M 50% 50% L 85% 25%" />
                </circle>
                 <circle r="3" fill="#00FFC2">
                    <animateMotion dur="4s" repeatCount="indefinite" path="M 50% 50% L 90% 65%" />
                </circle>
            </svg>

            {/* Floating Nodes - Left (Inputs) */}
            <div className="absolute top-[25%] left-[5%] md:left-[10%] animate-float [animation-duration:6s]">
                <div className="glass-card px-4 py-3 rounded-xl border-l-4 border-primary flex items-center gap-3 transform transition hover:scale-105 hover:bg-white/10 backdrop-blur-md">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                        <Search className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="text-left">
                        <div className="text-xs text-gray-400 uppercase tracking-wider">Search Trend</div>
                        <div className="text-sm font-bold text-white">"Futuristic City"</div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-[25%] left-[2%] md:left-[5%] animate-float [animation-duration:8s] [animation-delay:1s]">
                 <div className="glass-card px-4 py-3 rounded-xl border-l-4 border-blue-400 flex items-center gap-3 transform transition hover:scale-105 hover:bg-white/10 backdrop-blur-md">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                        <Layers className="w-4 h-4 text-blue-400" />
                    </div>
                    <div className="text-left">
                        <div className="text-xs text-gray-400 uppercase tracking-wider">Category</div>
                        <div className="text-sm font-bold text-white">Generative AI</div>
                    </div>
                </div>
            </div>

             {/* Floating Nodes - Right (Outputs) */}
             <div className="absolute top-[20%] right-[5%] md:right-[10%] animate-float [animation-duration:7s] [animation-delay:2s]">
                <div className="glass-card px-4 py-3 rounded-xl border-l-4 border-secondary flex items-center gap-3 transform transition hover:scale-105 hover:bg-white/10 shadow-[0_0_20px_rgba(255,77,77,0.2)] backdrop-blur-md">
                    <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                        <AlertCircle className="w-4 h-4 text-secondary" />
                    </div>
                    <div className="text-left">
                        <div className="text-xs text-gray-400 uppercase tracking-wider">Gap Detected</div>
                        <div className="text-sm font-bold text-secondary">High Demand</div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-[35%] right-[2%] md:right-[5%] animate-float [animation-duration:5s] [animation-delay:0.5s]">
                <div className="glass-card px-4 py-3 rounded-xl border-l-4 border-green-400 flex items-center gap-3 transform transition hover:scale-105 hover:bg-white/10 backdrop-blur-md">
                    <div className="w-8 h-8 rounded-full bg-green-400/10 flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-green-400" />
                    </div>
                    <div className="text-left">
                        <div className="text-xs text-gray-400 uppercase tracking-wider">Opportunity</div>
                        <div className="text-sm font-bold text-white">Vol: +400%</div>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};

const EcosystemSection: React.FC = () => {
  return (
    <section className="py-16 px-6 max-w-4xl mx-auto text-center border-y border-white/5 bg-black/50">
      <div className="bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-3xl p-10 relative overflow-hidden">
        
        {/* Background Glow Red (Noise) & Green (Quality) */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500/50 via-transparent to-[#00FFC2]/50"></div>

        <h2 className="text-3xl font-bold mb-6 text-white">
          Stop Contributing to the <span className="text-gray-500 line-through">Noise</span>.
        </h2>

        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          The Adobe Stock library has millions of assets, but buyers still can't find specific concepts. 
          <br /><br />
          <strong>Don't just "spray and pray".</strong>
          <br />
          Our goal is to stop the cycle of blind uploading. We help you identify exactly what is missing from the library, 
          so every asset you submit fills a real market need, not just server space.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left mt-8">
          {/* Left Column: The Old Way */}
          <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20">
            <h4 className="font-bold text-red-400 mb-2 flex items-center gap-2">
              <XCircle className="w-4 h-4" /> The Old Way
            </h4>
            <p className="text-xs text-gray-400">
              Guessing keywords, uploading hundreds of similar files, hoping for luck, high rejection rate, zero sales.
            </p>
          </div>

          {/* Right Column: The GapVision Way */}
          <div className="p-4 rounded-xl bg-[#00FFC2]/5 border border-[#00FFC2]/20">
            <h4 className="font-bold text-[#00FFC2] mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> The GapVision Way
            </h4>
            <p className="text-xs text-gray-400">
              Analyze data first, shoot specifically for empty niches, 100% relevance, higher acceptance, organic sales.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Engineered for <span className="text-primary">Data-Driven</span> Success</h2>
          <p className="text-gray-400 max-w-2xl text-lg">
            Most creators shoot blindly. GapVision gives you X-ray vision into the marketplace to empower your next project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Search Rank Tracker (Large) */}
          <div className="md:col-span-2 glass-card rounded-3xl p-8 relative overflow-hidden group">
            <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-6">
                    <TrendingUp className="text-blue-400 w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Search Rank Tracker</h3>
                <p className="text-gray-400 mb-8 max-w-sm">Monitor your assets across thousands of keywords. Know exactly when you hit Page 1.</p>
                
                {/* Mock UI */}
                <div className="bg-[#0F1115] border border-white/10 rounded-xl overflow-hidden w-full max-w-md">
                    <div className="px-4 py-3 border-b border-white/10 flex justify-between text-xs text-gray-500 font-mono uppercase">
                        <span>Keyword</span>
                        <span>Rank</span>
                    </div>
                    {RANKING_DATA.map((item, i) => (
                        <div key={i} className="px-4 py-3 border-b border-white/5 flex justify-between items-center hover:bg-white/5 transition-colors">
                            <span className="text-gray-300 text-sm font-medium">{item.keyword}</span>
                            <div className="flex items-center gap-3">
                                <span className={`text-xs ${item.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{item.change}</span>
                                <div className={`px-2 py-1 rounded text-xs font-bold ${item.rank <= 5 ? 'bg-primary text-black' : 'bg-white/10 text-white'}`}>
                                    #{item.rank}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[80px] rounded-full group-hover:bg-blue-600/20 transition-all"></div>
          </div>

          {/* Card 2: Underserved Niches (Small) */}
          <div className="glass-card rounded-3xl p-8 relative overflow-hidden group flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6">
                <PieChartIcon className="text-primary w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Underserved Niches</h3>
            <p className="text-gray-400 text-sm mb-6">Identify high demand, low supply opportunities.</p>
            
            <div className="flex-1 min-h-[180px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={NICHE_DATA}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={70}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                        >
                            {NICHE_DATA.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#050509', border: '1px solid #333', borderRadius: '8px' }} itemStyle={{ color: '#fff' }} />
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-2xl font-bold text-white">70%</span>
                </div>
            </div>
            <div className="text-center mt-2">
                <span className="text-xs text-primary font-mono uppercase tracking-widest">Opportunity Detected</span>
            </div>
          </div>

          {/* Card 3: Metadata Assistant (Small) */}
          <div className="glass-card rounded-3xl p-8 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-6">
                <Layers className="text-purple-400 w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Metadata Assistant</h3>
            <p className="text-gray-400 text-sm mb-6">AI-suggested tags that Adobe's algorithm loves.</p>

            <div className="flex flex-wrap gap-2">
                {['futuristic', 'neon', 'urban', 'nightlife', 'cyber', '80s style'].map((tag, i) => (
                    <span key={i} className={`px-3 py-1 rounded-full text-xs font-medium border transition-all cursor-default
                        ${i < 3 ? 'bg-primary/20 border-primary/40 text-primary' : 'bg-white/5 border-white/10 text-gray-400 opacity-60'}`}>
                        {tag}
                    </span>
                ))}
                <div className="w-full mt-2 flex items-center gap-2 text-xs text-green-400">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Relevancy Score: 98/100</span>
                </div>
            </div>
          </div>

          {/* Card 4: Gap Analysis (Large) */}
          <div className="md:col-span-2 glass-card rounded-3xl p-8 relative overflow-hidden group">
             <div className="relative z-10 w-full h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4">
                            <AlertCircle className="text-secondary w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Market Gap Analysis</h3>
                        <p className="text-gray-400 max-w-sm">Visualize the disparity between Search Volume and Asset Count.</p>
                    </div>
                    <div className="hidden sm:block text-right">
                         <div className="text-3xl font-bold text-white">2.4x</div>
                         <div className="text-sm text-gray-400">Demand/Supply Ratio</div>
                    </div>
                </div>

                <div className="flex-1 w-full min-h-[200px]">
                    <ResponsiveContainer width="100%" height={200}>
                        <AreaChart data={GAP_DATA} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorVol" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#00FFC2" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#00FFC2" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorAsset" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#FF4D4D" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#FF4D4D" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                            <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip contentStyle={{ backgroundColor: '#050509', border: '1px solid #333' }} />
                            <Area type="monotone" dataKey="volume" stroke="#00FFC2" fillOpacity={1} fill="url(#colorVol)" strokeWidth={2} />
                            <Area type="monotone" dataKey="assets" stroke="#FF4D4D" fillOpacity={1} fill="url(#colorAsset)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
             <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full group-hover:bg-secondary/15 transition-all"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

const PricingSection: React.FC = () => {
  const plans = [
    {
      name: "Day Sprint",
      subtitle: "One-Time Pass",
      price: "$3",
      period: "/ 24 Hours",
      desc: "Perfect for weekend uploaders. Get insights for a single session.",
      cta: "Buy 24h Pass",
      popular: false,
      features: [
        { text: "Live Gap Analysis", active: true },
        { text: "Keyword Demand Score", active: true },
        { text: "Visual Similarity AI", active: false, badge: "PRO" }, // Locked
        { text: "Competitor Tracker", active: false, badge: "PRO" },   // Locked
        { text: "CSV Data Export", active: false, badge: "STUDIO" }    // Locked
      ]
    },
    {
      name: "Monthly Pro",
      subtitle: "Full Access",
      price: "$19",
      period: "/ Month",
      desc: "For serious contributors building a winning portfolio.",
      cta: "Start Monthly",
      popular: true, // Paling menonjol
      features: [
        { text: "Live Gap Analysis", active: true },
        { text: "Keyword Demand Score", active: true },
        { text: "Visual Similarity AI", active: true },
        { text: "Competitor Tracker", active: true },
        { text: "CSV Data Export", active: false, badge: "STUDIO" }    // Locked
      ]
    },
    {
      name: "Yearly Studio",
      subtitle: "Best Value",
      price: "$190",
      originalPrice: "$228", // Harga Coret
      period: "/ Year",
      desc: "Get 2 months free. Designed for agencies and high-volume teams.",
      cta: "Get Yearly Deal",
      popular: false,
      badge: "SAVE 20%",
      features: [
        { text: "Everything in Pro", active: true },
        { text: "Priority Support", active: true },
        { text: "Unlimited Trackers", active: true },
        { text: "Multi-User Login", active: true },
        { text: "Custom Data Export", active: true } // Unlocked
      ]
    }
  ];

  return (
    <section id="pricing" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Simple, Transparent Pricing</h2>
          <p className="text-gray-400">Unlock the full potential of your portfolio.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className={`relative glass-card rounded-3xl p-8 flex flex-col transition-all duration-300 hover:scale-[1.02] ${plan.popular ? 'border-primary/50 shadow-[0_0_30px_rgba(0,255,194,0.1)] bg-primary/5' : 'border-white/10'}`}>
              
              {/* Top Badge (Most Popular or Discount) */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-lg shadow-primary/20">
                  Most Popular
                </div>
              )}
              {plan.badge && (
                <div className="absolute top-4 right-4 bg-secondary/20 text-secondary border border-secondary/30 text-[10px] font-bold px-2 py-1 rounded">
                  {plan.badge}
                </div>
              )}

              {/* Header */}
              <div className="mb-6">
                <p className="text-xs font-bold text-primary mb-1 uppercase tracking-wide">{plan.subtitle}</p>
                <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
              </div>

              {/* Price */}
              <div className="flex items-end gap-2 mb-4">
                 <div className="flex flex-col">
                    {plan.originalPrice && (
                         <span className="text-sm text-gray-500 line-through mb-[-4px]">{plan.originalPrice}</span>
                    )}
                    <span className="text-5xl font-bold text-white tracking-tight">{plan.price}</span>
                 </div>
                <span className="text-gray-400 text-sm mb-2 font-medium">{plan.period}</span>
              </div>
              
              <p className="text-gray-400 text-sm mb-8 min-h-[40px] leading-relaxed">{plan.desc}</p>
              
              {/* Divider */}
              <div className="h-px w-full bg-white/10 mb-8"></div>

              {/* Features */}
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className={`flex items-start gap-3 text-sm ${feature.active ? 'text-gray-200' : 'text-gray-600'}`}>
                    {feature.active ? (
                        <CheckCircle2 className="w-5 h-5 shrink-0 text-primary" />
                    ) : (
                        <Lock className="w-5 h-5 shrink-0 text-gray-700" />
                    )}
                    <span className="flex items-center gap-2 flex-1 flex-wrap">
                      <span className={feature.active ? "" : "line-through opacity-70"}>{feature.text}</span>
                      {feature.badge && (
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold border ml-auto ${
                            feature.active 
                            ? 'bg-primary/10 text-primary border-primary/20' 
                            : 'bg-gray-800 text-gray-500 border-gray-700'
                        }`}>
                          {feature.badge}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold transition-all text-sm tracking-wide ${plan.popular ? 'bg-primary text-black hover:bg-primary/90 shadow-lg shadow-primary/20' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQSection: React.FC = () => {
  const faqs = [
    { q: "Is this tool approved by Adobe?", a: "We are currently in the developer application process to ensure full compliance with Adobe's platform terms. We prioritize safety and guideline adherence." },
    { q: "Do you scrape data?", a: "No. We use authorized official channels to aggregate search trends, respecting all privacy and rate limits. Your account safety is our priority." },
    { q: "Can I use this for video?", a: "Currently, we optimize for Photos, Vectors, and Illustrations. Video support is on our Q4 roadmap." },
    { q: "How often is data updated?", a: "Our trend engine updates daily to capture fast-moving micro-trends before they saturate." }
  ];

  return (
    <section className="py-24 bg-black/40">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((item, i) => (
            <div key={i} className="glass-card rounded-2xl p-6 hover:bg-white/5 transition-colors">
              <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                {item.q}
              </h3>
              <p className="text-gray-400 pl-3 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/10 bg-[#020205] text-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
               <BarChart2 className="text-black w-4 h-4" />
            </div>
            <span className="font-bold text-lg text-white">GapVision</span>
          </div>
          <div className="flex gap-6 text-gray-400">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-primary transition-colors">Terms</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-primary transition-colors">Twitter</a>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 text-center md:text-left">
          <p className="text-gray-500 max-w-2xl">
            Disclaimer: GapVision is an independent tool developed to support the creator community. 
            Not officially affiliated with Adobe Inc. 'Adobe Stock' is a trademark of Adobe.
          </p>
          <p className="text-gray-600 mt-2">© {new Date().getFullYear()} GapVision. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// --- Main Page Component ---

const LandingPage: React.FC = () => {
  return (
    <div className="bg-background min-h-screen text-white selection:bg-primary selection:text-black">
      <Navbar />
      <HeroSection />
      <EcosystemSection />
      <FeaturesSection />
      <PricingSection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default LandingPage;