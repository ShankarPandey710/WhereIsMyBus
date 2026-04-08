import React from 'react';
import { Link } from 'react-router-dom';

const Features = () => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-50 font-sans selection:bg-red-500/30">
      <nav className="relative z-10 p-6 flex justify-between items-center max-w-7xl mx-auto border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-red-500/30">W</div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-amber-500">WhereIsMyBus</span>
        </Link>
        <Link to="/" className="text-slate-600 font-medium hover:text-red-600 transition-colors">Back to Home</Link>
      </nav>

      <section className="relative z-10 py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 animate-fade-in-up">Platform Features</h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>Experience a fully synchronized transit ecosystem with industry-grade tracking constraints and analytics.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 backdrop-blur-sm hover:border-red-400/30 hover:shadow-xl shadow-slate-200/50 transition-all hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="w-12 h-12 bg-red-50 text-red-500 rounded-xl flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Live Global Map Tracking</h3>
            <p className="text-slate-500 leading-relaxed">Integrated Leaflet maps powered by WebSockets to push live, 5-second GPS telemetry directly to your screen. The tracking covers every single active unit across all interconnected agencies in real time without refreshing.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-200 backdrop-blur-sm hover:border-amber-400/30 hover:shadow-xl shadow-slate-200/50 transition-all hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">SaaS Admin Command Center</h3>
            <p className="text-slate-500 leading-relaxed">A sleek command center for transit agencies to seamlessly coordinate, manage operations, onboard drivers, dispatch fleets, and dynamically assign bus routes through a beautiful interface.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-200 backdrop-blur-sm hover:border-yellow-400/30 hover:shadow-xl shadow-slate-200/50 transition-all hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="w-12 h-12 bg-yellow-50 text-yellow-500 rounded-xl flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Algorithmic Deviation Alerts</h3>
            <p className="text-slate-500 leading-relaxed">Intelligent Node.js backend algorithms calculate live Euclidean distances. If a vehicle departs its pre-established trajectory by more than 5 kilometers, both the agency and passengers are warned immediately via Socket overlays.</p>
          </div>
        </div>
      </section>

      {/* Global Style */}
      <style jsx="true">{`
        .animate-fade-in-up {
          animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
export default Features;
