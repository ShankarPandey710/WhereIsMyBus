import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-50 font-sans selection:bg-red-500/30 flex flex-col">
      <nav className="relative z-10 p-6 flex justify-between items-center max-w-7xl mx-auto w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-red-500/30">W</div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-amber-500">WhereIsMyBus</span>
        </Link>
        <Link to="/" className="text-slate-600 font-medium hover:text-red-600 transition-colors">Back to Home</Link>
      </nav>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-24">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] opacity-20 pointer-events-none">
           <div className="absolute inset-0 bg-gradient-to-b from-amber-400 to-red-600 blur-[120px] rounded-full mix-blend-multiply" />
        </div>

        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-7xl font-extrabold text-slate-900 mb-8">About the Project</h1>
          <p className="text-xl text-slate-600 leading-relaxed mb-12 font-light">
            WhereIsMyBus was born from the necessity to establish a reliable, modern, and aesthetically pleasing transit network tracking solution. 
            Leveraging real-time Node.js sockets, React.js frontends, and geographical intelligence, we bridge the gap between agencies, drivers, and daily commuters. Our mission is to eliminate the friction from daily urban transit.
          </p>
          <div className="flex flex-wrap gap-4 items-center justify-center">
             <span className="px-6 py-3 rounded-xl bg-red-50 border border-red-100 text-sm font-bold text-red-600 tracking-widest hover:bg-red-100 transition-colors">Built with React</span>
             <span className="px-6 py-3 rounded-xl bg-amber-50 border border-amber-100 text-sm font-bold text-amber-600 tracking-widest hover:bg-amber-100 transition-colors">Powered by Node.js</span>
             <span className="px-6 py-3 rounded-xl bg-yellow-50 border border-yellow-100 text-sm font-bold text-yellow-600 tracking-widest hover:bg-yellow-100 transition-colors">Tailwind CSS UI</span>
             <span className="px-6 py-3 rounded-xl bg-orange-50 border border-orange-100 text-sm font-bold text-orange-600 tracking-widest hover:bg-orange-100 transition-colors">Secured by JWT</span>
          </div>
        </div>
      </div>
      
      {/* Global Style */}
      <style jsx="true">{`
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
export default About;
