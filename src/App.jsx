import React, { useEffect, useState } from 'react';

// --- CUSTOM ANIMATIONS ---
// Added a quick style block for the infinite marquee animation
const customStyles = `
  @keyframes marquee {
    0% { transform: translateX(0%); }
    100% { transform: translateX(-100%); }
  }
  .animate-marquee {
    animation: marquee 25s linear infinite;
  }
  .glass-panel {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
  }
`;

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#050505] to-[#080812] text-white font-sans selection:bg-red-500/30 overflow-x-hidden flex flex-col w-full">
      <style>{customStyles}</style>
      
      {/* Background Ambient Glows - Persistent across pages */}
      <div className="fixed top-[20%] -left-[10%] w-[50vw] h-[50vw] bg-[#2a1b54] rounded-full blur-[150px] opacity-60 pointer-events-none z-0"></div>
      <div className="fixed top-[30%] -right-[10%] w-[40vw] h-[40vw] bg-[#1b3a54] rounded-full blur-[130px] opacity-70 pointer-events-none z-0"></div>

      {/* --- NAVIGATION --- */}
      <nav className="absolute top-0 left-0 w-full px-6 md:px-12 py-8 flex justify-between items-center z-50">
        <div 
          className="text-[15px] font-bold tracking-[0.2em] text-white cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => setCurrentPage('home')}
        >
          FIREBLOX
        </div>
        
        <div className="hidden lg:flex space-x-10 text-[11px] font-semibold tracking-wider text-gray-400">
          {['PLATFORM', 'SOLUTIONS', 'RESOURCES', 'DEVELOPERS', 'COMPANY'].map((item) => (
            <button 
              key={item}
              onClick={() => setCurrentPage(item.toLowerCase())}
              className={`hover:text-white transition-colors uppercase ${currentPage === item.toLowerCase() ? 'text-white' : ''}`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-6">
          <button className="text-[11px] font-bold tracking-widest text-white hidden sm:block hover:opacity-80 transition-opacity">
            REQUEST DEMO
          </button>
          <button className="text-white hover:opacity-80 transition-opacity">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
            </svg>
          </button>
        </div>
      </nav>

      <main className="flex-grow flex flex-col relative z-10">
        {currentPage === 'home' ? (
          <>
            {/* --- HERO SECTION --- */}
            <section className="relative h-screen w-full overflow-hidden flex flex-col justify-end pt-24">
              <div 
                className="absolute top-[28%] left-0 w-full text-center z-10 select-none px-4"
                style={{ transform: `translateY(${scrollY * 0.2}px)` }} 
              >
                <h1 
                  className="text-[18vw] md:text-[14vw] leading-none font-black tracking-tighter bg-clip-text text-transparent"
                  style={{ 
                    backgroundImage: 'linear-gradient(to bottom, #ffffff 30%, #ffc2cc 90%, #ff4d6d 100%)',
                    fontFamily: 'Inter, system-ui, sans-serif'
                  }}
                >
                  BLOCKCHAIN
                </h1>
              </div>

              {/* The Red Dome */}
              <div className="absolute bottom-0 left-0 w-full h-[65vh] md:h-[55vh] z-20 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[250vw] md:w-[150vw] h-[150vw] md:h-[100vw] rounded-[100%]">
                  <div className="absolute inset-0 rounded-[100%] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#ff1438] via-[#630013_40%] to-[#050505_80%]"></div>
                  <div className="absolute inset-0 rounded-[100%] shadow-[0_-10px_60px_rgba(255,20,56,0.6)] border-t border-white/10 mix-blend-overlay"></div>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-[45%] bg-gradient-to-t from-[#080812] via-[#050505]/80 to-transparent"></div>
              </div>

              <div className="relative z-30 w-full max-w-[1400px] mx-auto px-6 md:px-12 pb-10 flex flex-col justify-end h-full">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-20">
                  <div className="mb-8 md:mb-0">
                    <h2 className="text-3xl md:text-[44px] leading-tight font-bold tracking-tight text-white mb-1" style={{ fontFamily: 'Oswald, Inter, sans-serif' }}>
                      DIGITAL ASSET
                    </h2>
                    <h2 className="text-3xl md:text-[44px] leading-tight font-bold tracking-tight text-[#ffffff15]" style={{ fontFamily: 'Oswald, Inter, sans-serif' }}>
                      INFRASTRUCTURE
                    </h2>
                  </div>
                  <div className="text-left md:text-right max-w-sm">
                    <p className="text-[11px] md:text-[13px] text-gray-200 font-medium tracking-wide leading-relaxed">
                      DIGITAL ASSET INFRASTRUCTURE BUILT FOR<br className="hidden md:block" />
                      SCALE AND TRUSTED FOR SECURITY
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-8 pb-4 flex flex-wrap justify-between items-center gap-8 opacity-80">
                  <span className="text-xl md:text-2xl font-bold tracking-tight">Revolut</span>
                  <span className="text-xl md:text-2xl font-bold">Triple<span className="text-[18px] align-top relative top-1">A</span></span>
                  <span className="text-xl md:text-2xl font-black tracking-widest">BYBIT</span>
                  <span className="text-3xl font-bold italic" style={{ fontFamily: 'Times New Roman, serif' }}>VISA</span>
                  <span className="text-xl md:text-2xl font-medium lowercase tracking-tighter">worldpay</span>
                  <div className="flex items-center gap-2">
                    <div className="relative w-6 h-6 rounded-full border border-white flex items-center justify-center overflow-hidden">
                       <div className="absolute right-0 w-1/2 h-full bg-[#050505] flex flex-col justify-around py-1">
                          <div className="w-1 h-1 bg-white rounded-full ml-1"></div>
                          <div className="w-1 h-1 bg-white rounded-full ml-1"></div>
                          <div className="w-1 h-1 bg-white rounded-full ml-1"></div>
                       </div>
                    </div>
                    <span className="text-xl md:text-2xl font-semibold">Bridge</span>
                  </div>
                </div>
              </div>
            </section>

            {/* --- INITIAL CONTENT SECTION --- */}
            <section className="bg-[#080812] pt-24 pb-12 px-6 md:px-12 relative z-30">
              <div className="max-w-4xl mx-auto text-center">
                <h3 className="text-3xl md:text-5xl font-bold mb-6 text-white">The standard for institutional crypto</h3>
                <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-10">
                  Securely scale your digital asset operations with our battle-tested infrastructure. 
                  We provide the foundation for the next generation of financial products.
                </p>
                <button className="bg-white text-black px-8 py-4 rounded-full font-bold tracking-wide hover:bg-gray-200 transition-colors">
                  Explore the Platform
                </button>
              </div>
            </section>

            {/* --- NEW NETLAYER INSPIRED CONTENT --- */}
            <section className="bg-transparent py-20 px-6 md:px-12 relative z-30">
              <div className="max-w-[1400px] mx-auto">
                
                {/* Intro & Stats */}
                <div className="mb-32 flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
                  <div className="flex-1 text-center lg:text-left relative z-10">
                    <p className="text-red-500 font-bold tracking-widest text-sm mb-4 uppercase flex items-center gap-2 justify-center lg:justify-start">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                      The Infrastructure Behind Your Uptime
                    </p>
                    <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-8">
                      Your business runs on bandwidth. <br className="hidden md:block"/>
                      <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-400 to-gray-600">We make sure it never stops.</span>
                    </h2>
                    <p className="text-xl text-gray-400 leading-relaxed mb-8">
                      Most ISPs sell you a pipe and disappear. We are different. We deliver dedicated, symmetric connectivity with real-time visibility into every circuit, every metric, every SLA — through a platform your IT team actually wants to use.
                    </p>
                  </div>
                  
                  {/* Stats Grid - Upgraded to staggered cards */}
                  <div className="flex-1 grid grid-cols-2 gap-4 md:gap-6 relative">
                    <div className="absolute inset-0 bg-red-600/10 blur-[120px] rounded-full pointer-events-none"></div>
                    
                    <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group border border-white/5 hover:border-red-500/30 transition-all duration-300 shadow-lg">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-red-500/20 transition-colors duration-500"></div>
                      <h4 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">99.9%</h4>
                      <p className="text-gray-500 text-xs tracking-widest font-bold uppercase">Uptime SLA</p>
                    </div>
                    
                    <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group border border-white/5 hover:border-red-500/30 transition-all duration-300 shadow-lg mt-0 md:mt-10">
                       <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-red-500/20 transition-colors duration-500"></div>
                      <h4 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">50+</h4>
                      <p className="text-gray-500 text-xs tracking-widest font-bold uppercase">PoPs Across India</p>
                    </div>
                    
                    <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group border border-white/5 hover:border-red-500/30 transition-all duration-300 shadow-lg mt-0 md:-mt-10">
                       <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-red-500/20 transition-colors duration-500"></div>
                      <h4 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">&lt;3ms</h4>
                      <p className="text-gray-500 text-xs tracking-widest font-bold uppercase">PoP Latency</p>
                    </div>
                    
                    <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group border border-white/5 hover:border-red-500/30 transition-all duration-300 shadow-lg">
                       <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-red-500/20 transition-colors duration-500"></div>
                      <h4 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">100<span className="text-2xl text-gray-400">Gbps</span></h4>
                      <p className="text-gray-500 text-xs tracking-widest font-bold uppercase">Max Bandwidth</p>
                    </div>
                  </div>
                </div>

                {/* Marquee - Trusted By */}
                <div className="mb-32 overflow-hidden relative">
                  <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#080812] to-transparent z-10"></div>
                  <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#080812] to-transparent z-10"></div>
                  <p className="text-center text-sm font-semibold text-gray-500 tracking-widest uppercase mb-8">Trusted by leading enterprises</p>
                  <div className="flex space-x-16 whitespace-nowrap opacity-60">
                    <div className="flex space-x-16 animate-marquee items-center text-2xl font-bold">
                      <span>Tech Mahindra</span><span>Infosys BPO</span><span>HDFC Bank</span>
                      <span>Reliance General</span><span>Wipro</span><span>Apollo Hospitals</span>
                      <span>Tata Steel</span><span>Manipal Health</span><span>ICICI Prudential</span><span>HCLTech</span>
                    </div>
                    <div className="flex space-x-16 animate-marquee items-center text-2xl font-bold" aria-hidden="true">
                      <span>Tech Mahindra</span><span>Infosys BPO</span><span>HDFC Bank</span>
                      <span>Reliance General</span><span>Wipro</span><span>Apollo Hospitals</span>
                      <span>Tata Steel</span><span>Manipal Health</span><span>ICICI Prudential</span><span>HCLTech</span>
                    </div>
                  </div>
                </div>

                {/* What We Deliver - Grid */}
                <div className="mb-32">
                  <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                      <h3 className="text-3xl md:text-5xl font-bold mb-4">What We Deliver</h3>
                      <p className="text-gray-400 text-lg max-w-xl">Connectivity products built for enterprises that don't compromise.</p>
                    </div>
                  </div>
                  
                  {/* Upgraded to a 2x2 sophisticated grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ServiceCard 
                      tags="DEDICATED • SYMMETRIC • SLA" 
                      title="Internet Leased Line" 
                      desc="Dedicated, symmetric bandwidth with guaranteed SLA. No sharing, no throttling." 
                      icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>}
                    />
                    <ServiceCard 
                      tags="PRIVATE • MULTI-SITE • QOS" 
                      title="MPLS VPN" 
                      desc="Private multi-site connectivity with QoS and traffic engineering." 
                      icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>}
                    />
                    <ServiceCard 
                      tags="HYBRID • APP-AWARE • ORCHESTRATION" 
                      title="SD-WAN" 
                      desc="Application-aware routing across hybrid networks with centralized orchestration." 
                      icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>}
                    />
                    <ServiceCard 
                      tags="AWS • AZURE • GCP • PEERING" 
                      title="Cloud Connect" 
                      desc="Direct on-ramp to AWS, Azure, and GCP with private peering for low-latency access." 
                      icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>}
                    />
                  </div>
                </div>

                {/* The Advantage List */}
                <div className="mb-32">
                   <p className="text-red-500 font-bold tracking-widest text-sm mb-4 uppercase">The Advantage</p>
                   <h3 className="text-3xl md:text-5xl font-bold mb-16">Every metric. One dashboard.</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <AdvantageItem 
                        title="Live Circuit Monitoring" 
                        desc="Latency, jitter, packet loss — per circuit, in real-time. Not in a monthly PDF that arrives three weeks late." 
                        icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12h4l2-9 5 18 2-9h9"/></svg>}
                      />
                      <AdvantageItem 
                        title="Auto-Incident Detection" 
                        desc="Circuit goes down? A ticket is created automatically with full diagnostic data — before your team notices." 
                        icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>}
                      />
                      <AdvantageItem 
                        title="Self-Service Billing" 
                        desc="Download GST invoices, pay online. Your finance team never chases an account manager again." 
                        icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>}
                      />
                      <AdvantageItem 
                        title="Installation Transparency" 
                        desc="Track every new connection from feasibility to go-live. Know exactly where your order stands." 
                        icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
                      />
                      <AdvantageItem 
                        title="SLA Prediction" 
                        desc="AI early warning when your monthly SLA is at risk. We fix it before you're affected." 
                        icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>}
                      />
                      <AdvantageItem 
                        title="Enterprise API" 
                        desc="Pull circuit status and usage into your own NOC via REST APIs seamlessly." 
                        icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>}
                      />
                   </div>
                </div>

                {/* Dashboard UI Mockup */}
                <div className="mb-32 glass-panel rounded-2xl overflow-hidden shadow-[0_20px_80px_-20px_rgba(255,20,56,0.15)]">
                  {/* Browser/App Header */}
                  <div className="bg-[#0a0a0a] border-b border-white/10 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                      </div>
                      <span className="text-xs font-mono text-gray-500 ml-4">portal.netlayer.in/dashboard</span>
                    </div>
                    <div className="text-xs font-bold tracking-widest text-white">NETLAYER Dashboard</div>
                  </div>
                  {/* App Body */}
                  <div className="flex flex-col md:flex-row min-h-[400px] bg-[#050505]">
                    {/* Sidebar */}
                    <div className="w-full md:w-64 border-r border-white/5 p-6 flex flex-col gap-4 text-sm font-medium text-gray-400">
                      <div className="text-white bg-white/5 px-4 py-2 rounded-lg">Network</div>
                      <div className="px-4 py-2 hover:text-white cursor-pointer">Circuits</div>
                      <div className="px-4 py-2 hover:text-white cursor-pointer">Tickets</div>
                      <div className="px-4 py-2 hover:text-white cursor-pointer">Orders</div>
                      <div className="px-4 py-2 hover:text-white cursor-pointer">Billing</div>
                      <div className="px-4 py-2 hover:text-white cursor-pointer">Projects</div>
                    </div>
                    {/* Main Content */}
                    <div className="flex-1 p-6 md:p-10">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                        <div className="glass-panel p-4 rounded-xl">
                          <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">Active Circuits</p>
                          <p className="text-3xl font-bold text-white">24</p>
                        </div>
                        <div className="glass-panel p-4 rounded-xl">
                          <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">Circuits Down</p>
                          <p className="text-3xl font-bold text-green-500">0</p>
                        </div>
                        <div className="glass-panel p-4 rounded-xl">
                          <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">Current SLA</p>
                          <p className="text-3xl font-bold text-white">99.97%</p>
                        </div>
                        <div className="glass-panel p-4 rounded-xl">
                          <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">Open Tickets</p>
                          <p className="text-3xl font-bold text-white">3</p>
                        </div>
                      </div>
                      
                      <h4 className="text-lg font-bold mb-4 text-white">Circuit Health</h4>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead>
                            <tr className="text-gray-500 border-b border-white/10">
                              <th className="pb-3 font-medium">Status</th>
                              <th className="pb-3 font-medium">Circuit ID</th>
                              <th className="pb-3 font-medium">Type</th>
                              <th className="pb-3 font-medium">Bandwidth</th>
                              <th className="pb-3 font-medium">Latency</th>
                            </tr>
                          </thead>
                          <tbody className="text-gray-300">
                            {[
                              { id: 'MUM-BLR-ILL-001', type: 'ILL', bw: '1 Gbps', lat: '12ms' },
                              { id: 'DEL-MUM-MPLS-042', type: 'MPLS', bw: '500 Mbps', lat: '18ms' },
                              { id: 'CHN-HYD-SDWAN-007', type: 'SD-WAN', bw: '200 Mbps', lat: '15ms' },
                              { id: 'BLR-PUN-ILL-015', type: 'ILL', bw: '2 Gbps', lat: '8ms' },
                            ].map((row, i) => (
                              <tr key={i} className="border-b border-white/5">
                                <td className="py-4">
                                  <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                    <span className="text-xs font-bold text-green-500">LIVE</span>
                                  </div>
                                </td>
                                <td className="py-4 font-mono text-xs">{row.id}</td>
                                <td className="py-4">{row.type}</td>
                                <td className="py-4">{row.bw}</td>
                                <td className="py-4">{row.lat}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Final CTA */}
                <div className="text-center py-20 border-y border-white/10 relative overflow-hidden rounded-3xl">
                   <div className="absolute inset-0 bg-gradient-to-b from-red-500/10 to-transparent opacity-50"></div>
                   <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">Ready to verify?</h2>
                   <p className="text-xl text-gray-400 mb-2 relative z-10">See what Tier-1 connectivity actually looks like.</p>
                   <p className="text-gray-500 mb-10 relative z-10">Check feasibility at your location in under 24 hours.</p>
                   <button className="bg-red-600 text-white px-10 py-4 rounded-full font-bold tracking-wide hover:bg-red-700 transition-colors relative z-10 shadow-[0_0_30px_rgba(255,20,56,0.4)]">
                     Check Feasibility
                   </button>
                   <p className="text-sm text-gray-600 mt-6 font-medium relative z-10">Free check • No commitment • 24h Response</p>
                </div>

              </div>
            </section>
          </>
        ) : (
          <GenericPage page={currentPage} />
        )}
      </main>

      <Footer />
    </div>
  );
}

// --- SUB-COMPONENTS ---

const ServiceCard = ({ tags, title, desc, icon }) => (
  <div className="relative glass-panel rounded-3xl p-8 md:p-10 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(255,20,56,0.15)] transition-all duration-500 group overflow-hidden border border-white/5 hover:border-red-500/30">
    {/* Background Glow Effect */}
    <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 rounded-full blur-[80px] -mr-32 -mt-32 transition-transform duration-700 group-hover:bg-red-500/10 group-hover:scale-150"></div>
    
    <div className="relative z-10 flex flex-col h-full">
      <div className="flex justify-between items-start mb-10 gap-4">
        <div className="text-red-500 p-4 bg-red-500/10 rounded-2xl border border-red-500/20 group-hover:scale-110 group-hover:bg-red-500 group-hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(255,20,56,0.2)]">
          {icon}
        </div>
        <div className="flex gap-2 flex-wrap justify-end">
          {tags.split(' • ').map((tag, i) => (
            <span key={i} className="text-[9px] font-bold tracking-widest text-white/80 bg-white/5 px-3 py-1.5 rounded-full uppercase border border-white/10 backdrop-blur-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>
      <h4 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-red-400 transition-colors">{title}</h4>
      <p className="text-gray-400 text-sm md:text-base leading-relaxed mt-auto">{desc}</p>
    </div>
  </div>
);

const AdvantageItem = ({ title, desc, icon }) => (
  <div className="group relative p-6 md:p-8 rounded-3xl hover:bg-white/[0.02] border border-transparent hover:border-white/5 transition-all duration-300">
    <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none"></div>
    <div className="flex items-start gap-5 relative z-10">
      <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#0a0a0a] flex items-center justify-center border border-white/10 group-hover:border-red-500/40 group-hover:shadow-[0_0_20px_rgba(255,20,56,0.2)] transition-all duration-300 text-red-500 group-hover:scale-110">
        {icon}
      </div>
      <div>
        <h4 className="text-xl font-bold text-white mb-2 group-hover:text-red-300 transition-colors">{title}</h4>
        <p className="text-gray-400 leading-relaxed text-sm">{desc}</p>
      </div>
    </div>
  </div>
);

// Fills out other pages with thematic content instead of being empty
const GenericPage = ({ page }) => {
  const content = {
    platform: { 
      title: "THE PLATFORM", 
      desc: "Enterprise-grade digital asset infrastructure built for scale and security.",
      sections: [
        { title: "Network Overview", text: "Global node infrastructure designed for minimal latency and maximum uptime." },
        { title: "Real-time Telemetry", text: "Deep visibility into routing, bandwidth usage, and packet health across every circuit." }
      ]
    },
    solutions: { 
      title: "SOLUTIONS", 
      desc: "Tailored products for financial institutions, native crypto firms, and fintechs.",
      sections: [
        { title: "For Enterprises", text: "Dedicated lease lines, MPLS, and SD-WAN configurations ensuring 99.9% SLAs." },
        { title: "For Crypto Natives", text: "Direct cloud peering and ultra-low latency routes to major exchanges and cloud providers." }
      ]
    },
    resources: { 
      title: "RESOURCES", 
      desc: "Industry insights, documentation, and technical guides to accelerate your build.",
      sections: [
        { title: "Case Studies", text: "See how companies like Tech Mahindra and HDFC Bank leverage our infrastructure." },
        { title: "Network Architecture", text: "Whitepapers detailing our approach to DDoS mitigation and managed security." }
      ]
    },
    developers: { 
      title: "DEVELOPERS", 
      desc: "Comprehensive API references, SDKs, and builder tools for seamless integration.",
      sections: [
        { title: "Enterprise API", text: "Pull circuit status, billing, and incident data directly into your NOC using REST." },
        { title: "Webhooks", text: "Subscribe to real-time events for link-down alerts and SLA threshold warnings." }
      ]
    },
    company: { 
      title: "OUR COMPANY", 
      desc: "The enterprise connectivity infrastructure company that gives you complete visibility.",
      sections: [
        { title: "About Us", text: "We believe bandwidth is the lifeblood of modern business. We build the veins." },
        { title: "Careers", text: "Join the team of network engineers and developers building the future of connectivity." }
      ]
    }
  };
  
  const { title, desc, sections } = content[page] || content.platform;

  return (
    <section className="relative min-h-screen w-full pt-48 pb-20 px-6 md:px-12 flex flex-col justify-start items-center z-30">
      <div className="text-center max-w-3xl animate-fade-in-up w-full">
        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-8 bg-clip-text text-transparent"
            style={{ backgroundImage: 'linear-gradient(to bottom, #ffffff 30%, #ffc2cc 90%, #ff4d6d 100%)' }}>
          {title}
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 mb-16 leading-relaxed">
          {desc}
        </p>
        <div className="h-[2px] w-24 bg-gradient-to-r from-red-600 to-transparent mx-auto mb-20"></div>
        
        {/* Generated dynamic content so pages aren't empty */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
           {sections.map((sec, idx) => (
             <div key={idx} className="glass-panel p-8 rounded-2xl hover:border-white/20 transition-all">
                <h3 className="text-2xl font-bold text-white mb-4">{sec.title}</h3>
                <p className="text-gray-400 leading-relaxed">{sec.text}</p>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-[#050505] border-t border-white/10 pt-20 pb-8 px-6 md:px-12 relative z-30 mt-auto w-full">
    <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
      <div className="md:w-1/3">
        <div className="text-[15px] font-bold tracking-[0.2em] text-white mb-6">NETLAYER <span className="text-gray-600 text-xs">x FIREBLOX</span></div>
        <p className="text-sm text-gray-500 leading-relaxed max-w-sm">
          The enterprise connectivity infrastructure company that gives you complete visibility and control over your network.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 text-xs font-semibold tracking-wider text-gray-400">
        <div className="flex flex-col gap-4">
          <span className="text-white mb-2">PLATFORM</span>
          <a href="#" className="hover:text-white transition-colors">Internet Leased Line</a>
          <a href="#" className="hover:text-white transition-colors">MPLS VPN</a>
          <a href="#" className="hover:text-white transition-colors">SD-WAN</a>
          <a href="#" className="hover:text-white transition-colors">Cloud Connect</a>
        </div>
        <div className="flex flex-col gap-4">
          <span className="text-white mb-2">COMPANY</span>
          <a href="#" className="hover:text-white transition-colors">About Us</a>
          <a href="#" className="hover:text-white transition-colors">Careers</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
          <a href="#" className="hover:text-white transition-colors">Network Status</a>
        </div>
      </div>
    </div>
    <div className="max-w-[1400px] mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-gray-600">
      <p>© 2026 Netlayer Communications. All rights reserved.</p>
      <div className="flex gap-6">
        <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
        <span className="hidden md:inline">Designed by Wonder Creative Studio</span>
      </div>
    </div>
  </footer>
);
