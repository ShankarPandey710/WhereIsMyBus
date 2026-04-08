import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import AddnewBus from "../bus/AddnewBus";
import API from "axios";
import MapComponent from "../MapComponent";

const BusManagement = () => {
  const { buses, setBuses } = useOutletContext();
  const [selectedBus, setSelectedBus] = useState(null);

  // Fetch buses when page loads
  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const res = await API.get("http://localhost:5000/pi/official/buses");
        console.log("it came "+res);
        setBuses(res.data);
      } catch (err) {
        console.error("Error fetching buses:", err);
      }
    };
    fetchBuses();
  }, [setBuses]);

  // Add new bus (called from AddnewBus child)
  const handleAddBus = async (formData) => {
    try {
      const res = await API.post("http://localhost:5000/pi/official/buses", formData);
      setBuses((prev) => [...prev, res.data]);
    } catch (err) {
      console.error("Error adding bus:", err);
    }
  };

  return (
    <div className="animate-fade-in-up">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Fleet Management</h2>
          <p className="text-sm text-slate-500 mt-1">Monitor and deploy your organization's vehicles.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Bus Table */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden flex flex-col h-[600px]">
          <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /><path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-1h3v1a1 1 0 001 1h.05a2.5 2.5 0 014.9 0H21a1 1 0 001-1V5a1 1 0 00-1-1H3zm3 6H4V6h2v4zm4 0H8V6h2v4zm4 0h-2V6h2v4z" /></svg>
              </span>
              Active Vehicles
            </h3>
            <span className="text-xs font-bold text-slate-500 bg-slate-200 px-2 py-1 rounded-full">{buses.length} Total</span>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <table className="min-w-full text-left border-collapse">
              <thead className="bg-white sticky top-0 z-10 shadow-sm">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">Bus Number</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">Assigned Route</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">Driver</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {buses.map((bus) => (
                  <tr key={bus._id} onClick={() => setSelectedBus(bus)} className="hover:bg-slate-50/80 transition-colors group cursor-pointer">
                    <td className="px-6 py-4">
                      <span className="font-mono font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded group-hover:bg-red-50 group-hover:text-red-700 transition-colors">
                        {bus.busNumber}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-600">{bus.route?.name || <span className="text-slate-400 italic">Unassigned</span>}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{bus.driver?.name || <span className="text-slate-400 italic">Unassigned</span>}</td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          bus.status === "on-time" || bus.status === "active" || bus.status === "ongoing"
                            ? "bg-yellow-100 text-yellow-700"
                            : bus.status === "deviated"
                            ? "bg-red-100 text-red-700"
                            : bus.status === "delayed"
                            ? "bg-orange-100 text-orange-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {bus.status === "on-time" || bus.status === "active" || bus.status === "ongoing" && <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-1.5"></span>}
                        {bus.status === "deviated" && <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5 animate-pulse"></span>}
                        {bus.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {buses.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center py-12 text-slate-400">
                      <div className="flex flex-col items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-200 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        <p>No buses deployed yet.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Bus Form Container */}
        <div className="xl:col-span-1 h-[600px] overflow-y-auto custom-scrollbar">
          <AddnewBus onAddBus={handleAddBus} />
        </div>
      </div>
      
      {/* Individual Bus Details Modal */}
      {selectedBus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer" onClick={() => setSelectedBus(null)}></div>
          <div className="relative bg-white w-full max-w-4xl h-[80vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fade-in-up">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50 shrink-0">
              <div>
                <div className="flex items-center gap-3 mb-1">
                   <h3 className="text-2xl font-extrabold text-slate-800">{selectedBus.busNumber}</h3>
                   <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        selectedBus.status === "on-time" || selectedBus.status === "active" || selectedBus.status === "ongoing"
                          ? "bg-yellow-100 text-yellow-700"
                          : selectedBus.status === "deviated"
                          ? "bg-red-100 text-red-700"
                          : selectedBus.status === "delayed"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-slate-100 text-slate-600"
                      }`}>
                     {selectedBus.status}
                   </span>
                </div>
                <p className="text-sm font-medium text-slate-500">{selectedBus.route?.name || 'Unassigned Route'}</p>
              </div>
              <button onClick={() => setSelectedBus(null)} className="w-10 h-10 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center hover:bg-slate-300 transition-colors focus:outline-none">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
              </button>
            </div>
            
            <div className="flex-1 w-full bg-slate-100 relative">
              <MapComponent
                buses={selectedBus.currentLocation ? [{...selectedBus, _id: selectedBus._id}] : []}
                routeStops={selectedBus.route?.stops || []}
                center={selectedBus.currentLocation ? [selectedBus.currentLocation.lat, selectedBus.currentLocation.lng] : selectedBus.route?.stops?.[0] ? [selectedBus.route.stops[0].latitude, selectedBus.route.stops[0].longitude] : [12.9772, 77.5683]}
                zoom={14}
              />
            </div>
            
             <div className="p-6 bg-white shrink-0 grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
                  </div>
                  <div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Assigned Driver</p>
                     <p className="font-bold text-slate-800">{selectedBus.driver?.name || 'Unassigned'}</p>
                  </div>
               </div>
               
               <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                  </div>
                  <div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Route Distance</p>
                     <p className="font-bold text-slate-800">{selectedBus.route?.distance || 'N/A'}</p>
                  </div>
               </div>

               <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" /></svg>
                  </div>
                  <div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Last Telemetry Ping</p>
                     <p className="font-bold text-slate-800">{selectedBus.lastLocationUpdate ? new Date(selectedBus.lastLocationUpdate).toLocaleTimeString() : 'Awaiting Signals'}</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .animate-fade-in-up {
          animation: fadeInUp 0.4s ease-out forwards;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f8fafc; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94A3B8; }
      `}</style>
    </div>
  );
};

export default BusManagement;
