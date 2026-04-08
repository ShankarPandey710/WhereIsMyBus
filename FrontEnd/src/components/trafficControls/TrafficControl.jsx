import React, { useState, useEffect } from 'react';
import API from '../../api/axios';
import socket from '../../socket';
import MapComponent from '../MapComponent';

// --- Icons ---
const GlobeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const ActivityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
);

const WarningIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);

// --- Main Traffic Control Component ---
export default function TrafficControl() {
    const [buses, setBuses] = useState([]);
    const [stats, setStats] = useState({ active: 0, delayed: 0, totalSpeed: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Initial Fetch
    useEffect(() => {
        const fetchAllBuses = async () => {
            try {
                // Fetch all buses globally (we use the official route for now)
                const response = await API.get('/pi/official/buses');
                const busData = response.data;
                setBuses(busData);
                updateStats(busData);
                setLoading(false);
            } catch (err) {
                setError("Failed to fetch fleet telemetry.");
                console.error(err);
                setLoading(false);
            }
        };

        fetchAllBuses();

        // Listen for real-time updates via Socket.IO
        socket.on("busLocationUpdate", (data) => {
            setBuses((prevBuses) => {
                const newBuses = prevBuses.map((bus) =>
                    bus._id === data.busId
                        ? { ...bus, currentLocation: data.location, speed: data.speed, status: data.status, tripStatus: data.tripStatus }
                        : bus
                );
                updateStats(newBuses);
                return newBuses;
            });
        });

        socket.on("busStartedNotification", (data) => {
            setBuses((prevBuses) => {
                const newBuses = prevBuses.map((bus) =>
                    bus._id === data.busId
                        ? { ...bus, status: "ongoing", tripStatus: "in-progress", currentLocation: data.location }
                        : bus
                );
                updateStats(newBuses);
                return newBuses;
            });
        });

        socket.on("busStoppedNotification", (data) => {
            setBuses((prevBuses) => {
                const newBuses = prevBuses.map((bus) =>
                    bus._id === data.busId
                        ? { ...bus, status: "offline", tripStatus: "completed" }
                        : bus
                );
                updateStats(newBuses);
                return newBuses;
            });
        });

        return () => {
            socket.off("busLocationUpdate");
            socket.off("busStartedNotification");
            socket.off("busStoppedNotification");
        };
    }, []);

    const updateStats = (busData) => {
        let active = 0;
        let delayed = 0;
        let speed = 0;
        
        busData.forEach(b => {
            if (b.status === "active" || b.status === "ongoing" || b.tripStatus === "in-progress") {
                active++;
                speed += (b.speed || 0);
            }
            if (b.status === "delayed") {
                delayed++;
                active++; // Delayed buses are actively running but behind schedule
            }
        });
        
        setStats({
            active,
            delayed,
            avgSpeed: active > 0 ? Math.round(speed / active) : 0
        });
    };

    if (loading) return <div className="min-h-screen bg-slate-50 flex items-center justify-center text-red-500 font-mono tracking-widest animate-pulse">CONNECTING TO SATELLITE...</div>;

    return (
        <div className="font-sans bg-slate-100 min-h-screen h-screen flex flex-col overflow-hidden text-slate-800">
            {/* Command Header */}
            <header className="bg-white/90 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center z-20 shadow-xl shadow-slate-200/50">
                <div className="flex items-center gap-3">
                    <div className="bg-red-50 p-2 rounded-lg border border-red-100">
                        <GlobeIcon />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 tracking-wide">GLOBAL TRAFFIC COMMAND</h1>
                        <p className="text-xs text-red-500 font-mono flex items-center gap-2">
                           <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                            </span>
                            SYS_LINK_ONLINE
                        </p>
                    </div>
                </div>
                
                <div className="flex gap-4">
                    {/* Stat Cards */}
                    <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2">
                        <ActivityIcon />
                        <div>
                            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Active Fleet</p>
                            <p className="text-lg font-bold text-slate-900 leading-none">{stats.active}</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2">
                        <WarningIcon />
                        <div>
                            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Delayed Units</p>
                            <p className="text-lg font-bold text-slate-900 leading-none">{stats.delayed}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2">
                        <div className="w-6 h-6 rounded-full border-2 border-amber-500/30 flex items-center justify-center">
                            <span className="text-[10px] text-amber-500">⚡</span>
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Avg Velocity</p>
                            <p className="text-lg font-bold text-slate-900 leading-none">{stats.avgSpeed} <span className="text-xs text-slate-500">km/h</span></p>
                        </div>
                    </div>
                </div>
            </header>

            {error && <div className="bg-red-50 text-red-500 px-6 py-2 border-b border-red-200 text-center font-mono text-sm">{error}</div>}

            {/* Map Container */}
            <div className="flex-1 relative bg-slate-50">
                <MapComponent 
                    buses={buses.filter(b => b.currentLocation || b.lat)} // Only show buses with locations
                    center={[20.5937, 78.9629]} // Global view
                    zoom={5}
                    className="w-full h-full z-0"
                />

                {/* Overlays / Map HUD */}
                <div className="absolute top-6 left-6 z-10 w-72 flex flex-col gap-4 pointer-events-none">
                    <div className="bg-white/90 backdrop-blur-xl border border-slate-200 rounded-2xl p-4 shadow-xl pointer-events-auto">
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Live Feed</h3>
                        <div className="max-h-[300px] overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                            {buses.length > 0 ? buses.map(bus => (
                                <div key={bus._id} className="flex items-center justify-between bg-slate-50 hover:bg-slate-100 p-2 rounded-lg border border-slate-200 transition-colors">
                                    <div>
                                        <p className="font-bold text-sm text-slate-800">{bus.busNumber}</p>
                                        <p className="text-[10px] text-slate-500 truncate w-32">{bus.route?.name || 'Unassigned'}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className={`text-xs font-bold ${bus.tripStatus === 'in-progress' ? 'text-amber-500' : 'text-slate-400'}`}>
                                            {bus.tripStatus === 'in-progress' ? `${Math.round(bus.speed || 0)} km/h` : 'OFFLINE'}
                                        </p>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-xs text-slate-500 text-center py-4">No fleet data detected.</p>
                            )}
                        </div>
                    </div>
                </div>
                
                {/* Crosshairs & Scanning visuals */}
                <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center opacity-10">
                    <div className="w-[800px] h-[800px] rounded-full border border-red-500/30 animate-[spin_60s_linear_infinite]"></div>
                    <div className="absolute w-[600px] h-[600px] rounded-full border border-amber-400/30 animate-[spin_40s_linear_infinite_reverse]"></div>
                    <div className="absolute w-px h-[200vh] bg-red-500/20 shadow-[0_0_10px_2px_rgba(239,68,68,0.2)]"></div>
                    <div className="absolute h-px w-[200vw] bg-red-500/20 shadow-[0_0_10px_2px_rgba(239,68,68,0.2)]"></div>
                </div>
            </div>
            
            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.05); 
                    border-radius: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.2); 
                    border-radius: 4px;
                }
            `}</style>
        </div>
    );
}

