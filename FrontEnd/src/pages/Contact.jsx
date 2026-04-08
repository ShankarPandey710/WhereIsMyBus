import React from 'react';
import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-50 font-sans selection:bg-red-500/30 flex flex-col">
      <nav className="relative z-10 p-6 flex justify-between items-center max-w-7xl mx-auto w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-red-500/30">W</div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-amber-500">WhereIsMyBus</span>
        </Link>
        <Link to="/" className="text-slate-600 font-medium hover:text-red-600 transition-colors">Back to Home</Link>
      </nav>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-3xl mx-auto animate-fade-in-up">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-4">Get in Touch</h1>
            <p className="text-xl text-slate-500 font-light">Have questions about integrating your agency into our network? Reach out to our system administrators.</p>
          </div>
          
          <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 backdrop-blur-sm shadow-xl shadow-slate-200/50">
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Transmission Sent (Demo)"); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="block tracking-wide text-xs font-bold text-slate-500 uppercase mb-3">Full Name</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500 hover:border-slate-300 transition-colors" placeholder="Jane Doe" required />
                 </div>
                 <div>
                    <label className="block tracking-wide text-xs font-bold text-slate-500 uppercase mb-3">Corporate Email</label>
                    <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500 hover:border-slate-300 transition-colors" placeholder="jane@agency.com" required />
                 </div>
              </div>
              <div>
                 <label className="block tracking-wide text-xs font-bold text-slate-500 uppercase mb-3">Transmission Message</label>
                 <textarea rows="5" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500 hover:border-slate-300 transition-colors resize-none" placeholder="Detail your inquiry..." required></textarea>
              </div>
              <button className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-red-500/25 active:scale-[0.98] mt-4 flex justify-center items-center gap-2">
                 Send Secure Transmission
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" /></svg>
              </button>
            </form>
          </div>
        </div>
      </div>
      
      {/* Global Style */}
      <style jsx="true">{`
        .animate-fade-in-up {
          animation: fadeInUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
export default Contact;
