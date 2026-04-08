import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-50 font-sans selection:bg-red-500/30">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-red-600 blur-[100px] rounded-full mix-blend-multiply" />
      </div>
      
      {/* Navbar placeholder */}
      <nav className="relative z-10 p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-red-500/30">W</div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-amber-500">
            WhereIsMyBus
          </span>
        </div>
        <div className="hidden md:flex gap-6 text-slate-600 font-medium tracking-wide">
          <Link to="/features" className="hover:text-red-600 transition-colors">Features</Link>
          <Link to="/about" className="hover:text-red-600 transition-colors">About</Link>
          <Link to="/contact" className="hover:text-red-600 transition-colors">Contact</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 pt-20 pb-32 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 text-red-600 font-medium text-sm mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          Real-time National Transit Tracking
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6 max-w-4xl drop-shadow-sm">
          Never miss your bus <br className="hidden md:block" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-amber-500 to-yellow-500">
            ever again.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mb-12 font-light leading-relaxed">
          The most accurate, real-time fleet tracking platform for passengers, drivers, and transit agencies. Designed for the modern commute.
        </p>

        {/* Portals */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-5xl">
          {/* Passenger Portal */}
          <Link to="/user" className="group">
            <div className="h-full relative p-[1px] rounded-2xl bg-gradient-to-b from-amber-400/50 to-transparent overflow-hidden transition-transform duration-300 hover:-translate-y-2">
              <div className="h-full relative bg-white/90 backdrop-blur-xl rounded-2xl p-6 flex flex-col items-center justify-center gap-4 border border-slate-100 transition-shadow group-hover:shadow-xl shadow-amber-500/5">
                <div className="p-4 bg-amber-50 rounded-full group-hover:bg-amber-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800">Passenger</h3>
                <p className="text-sm text-slate-500 text-center">Track your bus live</p>
              </div>
            </div>
          </Link>

          {/* Driver Portal */}
          <Link to="/driver" className="group">
            <div className="h-full relative p-[1px] rounded-2xl bg-gradient-to-b from-red-500/50 to-transparent overflow-hidden transition-transform duration-300 hover:-translate-y-2">
              <div className="h-full relative bg-white/90 backdrop-blur-xl rounded-2xl p-6 flex flex-col items-center justify-center gap-4 border border-slate-100 transition-shadow group-hover:shadow-xl shadow-red-500/5">
                <div className="p-4 bg-red-50 rounded-full group-hover:bg-red-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800">Driver</h3>
                <p className="text-sm text-slate-500 text-center">Broadcast live location</p>
              </div>
            </div>
          </Link>

          {/* Agency Portal */}
          <Link to="/login" className="group">
            <div className="h-full relative p-[1px] rounded-2xl bg-gradient-to-b from-orange-400/50 to-transparent overflow-hidden transition-transform duration-300 hover:-translate-y-2">
              <div className="h-full relative bg-white/90 backdrop-blur-xl rounded-2xl p-6 flex flex-col items-center justify-center gap-4 border border-slate-100 transition-shadow group-hover:shadow-xl shadow-orange-500/5">
                <div className="p-4 bg-orange-50 rounded-full group-hover:bg-orange-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800">Agency</h3>
                <p className="text-sm text-slate-500 text-center">Manage fleet operations</p>
              </div>
            </div>
          </Link>

          {/* Traffic Portal */}
          <Link to="/traffic" className="group">
            <div className="h-full relative p-[1px] rounded-2xl bg-gradient-to-b from-yellow-400/50 to-transparent overflow-hidden transition-transform duration-300 hover:-translate-y-2">
              <div className="h-full relative bg-white/90 backdrop-blur-xl rounded-2xl p-6 flex flex-col items-center justify-center gap-4 border border-slate-100 transition-shadow group-hover:shadow-xl shadow-yellow-500/5">
                <div className="p-4 bg-yellow-50 rounded-full group-hover:bg-yellow-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800">Traffic <br className="hidden md:block"/>Control</h3>
                <p className="text-sm text-slate-500 text-center">Monitor city flow</p>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200 bg-white/80 backdrop-blur-md py-6 text-center">
        <p className="text-slate-500 text-sm">&copy; 2024 WhereIsMyBus. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
