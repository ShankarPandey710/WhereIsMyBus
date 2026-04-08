import React, { useState, useEffect } from 'react';
import { searchRoutes, getBusesByRoute, calculateETA } from "../../api/userService";
import socket from "../../socket";
import MapComponent from "../MapComponent";
import { indianCities } from "../../data/indianCities";

// --- Helper Components & Icons ---

const AutocompleteInput = ({ value, onChange, placeholder, icon, focusClasses, label }) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const wrapperRef = React.useRef(null);

  useEffect(() => {
    if (value && showSuggestions) {
      const filtered = indianCities.filter(city => city.toLowerCase().startsWith(value.toLowerCase()));
      setSuggestions(filtered.slice(0, 8)); // Show top 8 suggestions
    } else {
      setSuggestions([]);
    }
  }, [value, showSuggestions]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div className={`relative z-10 flex items-center gap-4 bg-white border border-slate-200 p-2 rounded-2xl ${focusClasses} transition-all shadow-sm`}>
        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
        <div className="flex-1">
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">{label}</p>
          <input
            type="text"
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => {
              if (value) setShowSuggestions(true);
            }}
            className="w-full bg-transparent text-slate-800 font-medium focus:outline-none placeholder-slate-400"
            placeholder={placeholder}
          />
        </div>
      </div>
      
      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden max-h-[300px] overflow-y-auto animate-fade-in-up" style={{animationDuration: '0.2s'}}>
          {suggestions.map((sug, idx) => (
            <div
               key={idx}
               onClick={() => {
                 onChange(sug);
                 setShowSuggestions(false);
               }}
               className="px-4 py-3 hover:bg-slate-50 cursor-pointer flex items-center gap-3 border-b border-slate-100 last:border-b-0 transition-colors"
            >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
               <span className="text-sm font-semibold text-slate-700">{sug}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const BusIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M8 6v6" />
    <path d="M15 6v6" />
    <path d="M2 12h19.6" />
    <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
    <circle cx="7" cy="18" r="2" />
    <circle cx="17" cy="18" r="2" />
  </svg>
);

const ArrowDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-gray-400">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <polyline points="19 12 12 19 5 12"></polyline>
  </svg>
);

// --- Screens ---

const SearchScreen = ({ onSearch, fromStation, toStation, setFromStation, setToStation, loading }) => {
  return (
    <div className="relative min-h-screen bg-slate-50 font-sans overflow-hidden flex flex-col items-center justify-center">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 bg-slate-100">
         <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop" alt="Bus background" className="w-full h-full object-cover opacity-75" />
         <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/20 to-white/80"></div>
      </div>
      
      {/* Floating Header */}
      <header className="absolute top-0 left-0 w-full p-6 z-20 flex justify-center">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-500/30">
              <BusIcon className="w-6 h-6" />
           </div>
           <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Rapid<span className="text-orange-500">Transit</span></h1>
        </div>
      </header>

      {/* Floating Search Card */}
      <div className="relative z-10 w-full max-w-md px-6 animate-fade-in-up">
        <div className="bg-white/70 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white p-8 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-yellow-400"></div>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Where to?</h2>
          
          <div className="relative space-y-4">
            {/* Connection Line */}
            <div className="absolute left-[23px] top-[30px] bottom-[85px] w-0.5 bg-slate-200 z-0 border-l-2 border-dotted border-slate-300"></div>

            <AutocompleteInput
              label="Origin"
              value={fromStation}
              onChange={setFromStation}
              placeholder="E.g. Central Station"
              focusClasses="focus-within:ring-2 focus-within:ring-orange-500 focus-within:border-orange-500"
              icon={<div className="w-2 h-2 rounded-full bg-orange-500"></div>}
            />

            <AutocompleteInput
              label="Destination"
              value={toStation}
              onChange={setToStation}
              placeholder="E.g. Airport"
              focusClasses="focus-within:ring-2 focus-within:ring-yellow-500 focus-within:border-yellow-500"
              icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>}
            />

            <button
              onClick={onSearch}
              disabled={loading}
              className="w-full mt-6 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-500 hover:to-yellow-400 text-white font-bold py-4 px-4 rounded-2xl shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2 group disabled:opacity-70"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <SearchIcon />
                  Find Optimal Route
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .animate-fade-in-up {
          animation: fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

const BusListScreen = ({ buses, onSelectBus, onBack, loading }) => {
  return (
    <div className="bg-slate-50 min-h-screen font-sans pb-10">
      <header className="bg-white px-6 py-4 flex items-center justify-between shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" /></svg>
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-800">Available Routes</h1>
            <p className="text-xs font-medium text-slate-500">{buses.length} options found</p>
          </div>
        </div>
      </header>
      
      <div className="max-w-3xl mx-auto px-4 mt-6 space-y-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-500 font-medium">Scanning network for buses...</p>
          </div>
        ) : buses.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-10 text-center mt-10">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">No Routes Found</h3>
            <p className="text-sm text-slate-500">
              There are currently no active buses operating between these locations. Try searching a different route.
            </p>
            <button onClick={onBack} className="mt-6 text-orange-500 font-bold hover:underline">Change Search</button>
          </div>
        ) : (
          buses.map((bus, idx) => (
            <div
              key={bus.id}
              onClick={() => !bus.noBusesAvailable && onSelectBus(bus)}
              className={`bg-white rounded-2xl shadow-sm border border-slate-100 transition-all duration-300 transform overflow-hidden ${
                bus.noBusesAvailable ? 'opacity-80 grayscale cursor-not-allowed' : 'hover:shadow-xl cursor-pointer hover:-translate-y-1'
              }`}
              style={{ animation: `fadeInUp 0.4s ease-out ${idx * 0.1}s forwards`, opacity: 0 }}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                     <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bus.noBusesAvailable ? 'bg-slate-200 text-slate-400' : 'bg-orange-500 text-white'}`}>
                        <BusIcon className="w-6 h-6" />
                     </div>
                     <div>
                       <h3 className={`font-extrabold text-xl ${bus.noBusesAvailable ? 'text-slate-500' : 'text-slate-800'}`}>{bus.name}</h3>
                       <p className="text-sm font-medium text-slate-500">{bus.organizationName || 'Transit Authority'}</p>
                     </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      bus.status === 'Unavailable' ? 'bg-slate-200 text-slate-500' :
                      bus.status === 'Delayed' ? 'bg-orange-100 text-orange-700' : 
                      bus.status === 'Scheduled' ? 'bg-slate-100 text-slate-600' : 
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {(!bus.noBusesAvailable && bus.status !== 'Scheduled') && <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${bus.status === 'Delayed' ? 'bg-orange-500' : 'bg-yellow-500 animate-pulse'}`}></span>}
                      {bus.status}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-2">
                   <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Bus Identifier</p>
                      <p className={`font-mono font-bold ${bus.noBusesAvailable ? 'text-slate-400' : 'text-slate-700'}`}>{bus.busNumber}</p>
                   </div>
                   <div className="text-right">
                      {!bus.noBusesAvailable ? (
                        <>
                          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Est. Arrival</p>
                          <p className="font-bold text-slate-800">{bus.etaMinutes} <span className="text-xs font-medium text-slate-500">mins</span></p>
                        </>
                      ) : (
                        <p className="text-xs font-bold text-slate-400 mt-2">No buses running for now</p>
                      )}
                   </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

const BusStatusScreen = ({ route, bus, onBack }) => {
  const [currentStopIndex, setCurrentStopIndex] = useState(0);
  const [busLocation, setBusLocation] = useState(bus?.currentLocation || null);
  const [eta, setEta] = useState(null);
  const [isOffRoute, setIsOffRoute] = useState(false);
  const [speed, setSpeed] = useState(bus?.speed || 0);
  const [delayMins, setDelayMins] = useState(0);

  useEffect(() => {
    if (speed < 2) {
       setDelayMins(prev => prev < 15 ? prev + 3 : prev);
    } else {
       setDelayMins(prev => prev > 0 ? prev - 1 : 0);
    }
  }, [speed]);

  useEffect(() => {
    // We hoist calculateNextStopETA up here so we can call it on demand
    const calculateNextStopETA = async (newLocation = null) => {
      if (bus?.id && route?.stops && currentStopIndex < route.stops.length - 1) {
        try {
          const nextStop = route.stops[currentStopIndex + 1];
          // We could pass realtime coords to calculateETA but since backend uses DB state, 
          // we just invoke the API quickly.
          const data = await calculateETA(bus.id, nextStop.stopName);
          setEta(data.etaMinutes);
        } catch (err) {
          console.error("Error calculating ETA:", err);
        }
      }
    };

    const handleLocationUpdate = (data) => {
      console.log(`Live ping received for bus ${data.busId}. Target UI bus is ${bus?.id}`);
      if (String(data.busId) === String(bus?.id)) {
        setBusLocation(data.location);
        setSpeed(data.speed || 0);
        if (route?.stops && data.location) {
          let closestIndex = 0;
          let minDistance = Infinity;
          route.stops.forEach((stop, index) => {
            const distance = Math.sqrt(
              Math.pow(stop.latitude - data.location.lat, 2) +
              Math.pow(stop.longitude - data.location.lng, 2)
            );
            if (distance < minDistance) {
              minDistance = distance;
              closestIndex = index;
            }
          });
          
          if (minDistance > 0.05) {
             setIsOffRoute(true);
          } else {
             setIsOffRoute(false);
          }
          setCurrentStopIndex(closestIndex);
          // Recalculate ETA instantly on LIVE ping!
          calculateNextStopETA(data.location);
        }
      }
    };

    socket.on("busLocationUpdate", handleLocationUpdate);
    if (bus?.id) socket.emit("joinBusRoom", bus.id);

    calculateNextStopETA();
    const etaInterval = setInterval(calculateNextStopETA, 30000);

    return () => {
      socket.off("busLocationUpdate", handleLocationUpdate);
      if (bus?.id) socket.emit("leaveBusRoom", bus.id);
      clearInterval(etaInterval);
    };
  }, [bus?.id, route, currentStopIndex]);

  const busPositionPercentage = route?.stops?.length > 1 
    ? (currentStopIndex / (route.stops.length - 1)) * 100 
    : 0;

  return (
    <div className="bg-slate-50 h-screen font-sans flex flex-col overflow-hidden">
      {/* Premium Header */}
      <header className="bg-white px-6 py-4 flex justify-between items-center shadow-sm z-20 shrink-0 border-b border-slate-100">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" /></svg>
          </button>
          <div>
            <div className="flex items-center gap-2">
               <span className="font-mono text-xs font-bold bg-orange-500 text-orange-500 px-2 py-0.5 rounded">{route.busNumber}</span>
               <h1 className="text-lg font-bold text-slate-800">{route.name}</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
         {/* Map View - Always in background on mobile, side-by-side on desktop */}
         <div className="absolute inset-0 lg:relative lg:flex-1 h-full z-0">
            <MapComponent
              buses={busLocation ? [{ ...bus, currentLocation: busLocation, _id: bus?.id || bus?.busNumber }] : []}
              routeStops={route.stops || []}
              center={busLocation ? [busLocation.lat, busLocation.lng] : route.stops?.[0] ? [route.stops[0].latitude, route.stops[0].longitude] : [12.9772, 77.5683]}
              zoom={14}
              className="w-full h-full"
            />
         </div>

         {/* Floating/Side Timeline Panel */}
         <div className="relative z-10 lg:w-[450px] lg:h-full lg:bg-white lg:shadow-[-10px_0_20px_rgba(0,0,0,0.05)] flex flex-col pointer-events-none lg:pointer-events-auto mt-auto lg:mt-0 max-h-[70vh] lg:max-h-full">
            <div className="bg-white rounded-t-3xl lg:rounded-none shadow-[0_-10px_40px_rgba(0,0,0,0.1)] lg:shadow-none flex-1 flex flex-col overflow-hidden pointer-events-auto">
               
               {/* Drag Handle (Mobile only) */}
               <div className="w-full h-6 flex items-center justify-center lg:hidden shrink-0">
                  <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
               </div>

               {/* Live Status Header */}
               <div className="px-6 pb-6 pt-2 lg:pt-8 bg-gradient-to-b from-white to-slate-50 border-b border-slate-100 shrink-0">
                  <div className="flex flex-col mb-3 gap-2">
                     {/* Telemetry Dashboard */}
                     <div className="flex items-center gap-2">
                       {speed > 2 ? (
                         <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700 flex items-center gap-1.5 border border-emerald-200 shadow-sm">
                           <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                           Actively Moving ({Math.round(speed)} km/h)
                         </span>
                       ) : (
                         <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-rose-100 text-rose-700 flex items-center gap-1.5 border border-rose-200 shadow-sm">
                           <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
                           Halted in Traffic
                         </span>
                       )}
                       
                       {delayMins > 0 && (
                         <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-orange-100 text-orange-700 border border-orange-200 shadow-sm">
                           Delayed ~{delayMins} min
                         </span>
                       )}
                     </div>
                  </div>
                  <div className="flex items-start justify-between">
                     <div>
                        <p className={`text-[10px] uppercase font-bold tracking-wider mb-1 ${isOffRoute ? 'text-rose-600' : 'text-slate-500'}`}>
                           {isOffRoute ? 'Vehicle Deviation Detected' : (eta !== null ? `Next stop in ${eta + delayMins} mins` : 'Calculating route...')}
                        </p>
                        <h2 className="text-2xl font-extrabold text-slate-800 leading-tight">
                           {isOffRoute && <span className="text-rose-500 mr-2">⚠</span>}
                           {route.stops && route.stops[currentStopIndex + 1]?.stopName || 'Destination Reached'}
                        </h2>
                     </div>
                     <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 border ${isOffRoute ? 'bg-rose-50 border-rose-100' : 'bg-emerald-50 border-emerald-100'} ${speed > 2 ? 'animate-pulse' : ''}`}>
                        <BusIcon className={`w-6 h-6 ${isOffRoute ? 'text-rose-600' : 'text-emerald-600'}`} />
                     </div>
                  </div>
               </div>

               {/* Chronological Timeline */}
               <div className="flex-1 overflow-y-auto px-6 py-6 custom-scrollbar bg-white">
                  <div className="relative">
                     {/* Timeline Track */}
                     <div className="absolute left-4 top-4 bottom-8 w-1 bg-slate-200 rounded-full"></div>
                     <div className="absolute left-4 top-4 w-1 bg-orange-500 rounded-full transition-all duration-1000 origin-top" style={{ height: `${busPositionPercentage}%` }}></div>

                     {route.stops && route.stops.map((stop, index) => {
                        const hasPassed = index < currentStopIndex;
                        const isCurrent = index === currentStopIndex;
                        const isLast = index === route.stops.length - 1;

                        return (
                           <div key={stop._id || index} className={`relative pl-12 py-4 ${!isLast ? 'min-h-[80px]' : ''} group`}>
                              <div className={`absolute left-[11px] top-5 w-3.5 h-3.5 rounded-full z-10 transition-colors duration-300 border-2 ${
                                 isCurrent ? 'bg-white border-orange-500 ring-4 ring-orange-500' :
                                 hasPassed ? 'bg-orange-500 border-orange-500' : 
                                 'bg-white border-slate-300 group-hover:border-orange-500'
                              }`}></div>
                              
                              <div>
                                 <h3 className={`font-bold text-lg leading-none ${isCurrent ? 'text-orange-500' : hasPassed ? 'text-slate-800' : 'text-slate-500'}`}>
                                    {stop.stopName}
                                 </h3>
                                 <div className="mt-1 flex flex-col gap-1">
                                    {stop.estimatedArrivalTime && (
                                       <p className="text-xs font-semibold text-slate-400 font-mono">
                                          {new Date(stop.estimatedArrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                       </p>
                                    )}
                                    {isCurrent && (
                                       <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded-md inline-flex w-max items-center gap-1 border border-yellow-100 mt-1">
                                          <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse"></span>
                                          Live Position
                                       </span>
                                    )}
                                 </div>
                              </div>
                           </div>
                        );
                     })}
                  </div>
               </div>
            </div>
         </div>
      </div>
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      `}</style>
    </div>
  );
};

// --- App Entry Point ---
export default function UserSide() {
  const [view, setView] = useState('search'); // search, busList, status
  const [buses, setBuses] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [fromStation, setFromStation] = useState('Majestic Bus Station');
  const [toStation, setToStation] = useState('ITPL');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const data = await searchRoutes(fromStation, toStation);
      console.log("Search results:", data);
      
      if (!data.routes || data.routes.length === 0) {
        alert(data.message || "No routes found between these stops. Please check the stop names.");
        setBuses([]);
        return;
      }

      // Transform data to match component expectations
      const transformedBuses = data.routes.flatMap(route => {
        if (!route.buses || route.buses.length === 0) {
          console.warn(`No buses found for route: ${route.routeName}`);
          return [{
            id: 'no-bus-' + route.routeId,
            busNumber: 'N/A',
            name: route.routeName,
            status: 'Unavailable',
            etaMinutes: null,
            routeId: route.routeId,
            route: route,
            bus: null,
            organizationName: route.adminId?.organizationName || 'System',
            noBusesAvailable: true
          }];
        }
        return route.buses.map(bus => ({
          id: bus.busId,
          busNumber: bus.busNumber,
          name: route.routeName,
          status: bus.status === 'ongoing' ? 'On Time' : bus.status === 'offline' ? 'Scheduled' : bus.status === 'delayed' ? 'Delayed' : bus.status === 'active' ? 'Active' : 'Scheduled',
          etaMinutes: 5, // Will be calculated
          routeId: route.routeId,
          route: route,
          bus: bus,
          organizationName: bus.organizationName
        }));
      });
      
      if (transformedBuses.length === 0) {
        alert("No routes found between those destinations today.");
        setBuses([]);
        return;
      }
      
      console.log(`Found ${transformedBuses.length} buses`);
      setBuses(transformedBuses);
      setView('busList');
    } catch (err) {
      console.error("Search error:", err);
      alert(err.response?.data?.msg || "Failed to fetch buses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectBus = async (busItem) => {
    try {
      // Fetch full route and bus details
      const data = await getBusesByRoute(busItem.routeId);
      const selectedBus = data.buses.find(b => b.busId === busItem.id);
      
      setSelectedRoute({
        ...busItem.route,
        bus: selectedBus,
        busNumber: busItem.busNumber,
        name: busItem.name,
        stops: busItem.route.stops || []
      });
      setView('status');
    } catch (err) {
      console.error("Error fetching bus details:", err);
      alert("Failed to load bus details");
    }
  };

  const handleBack = () => {
    if (view === 'status') setView('busList');
    else if (view === 'busList') setView('search');
  };

  if (view === 'search') {
    return (
      <SearchScreen
        onSearch={handleSearch}
        fromStation={fromStation}
        toStation={toStation}
        setFromStation={setFromStation}
        setToStation={setToStation}
      />
    );
  }

  if (view === 'busList') {
    return <BusListScreen buses={buses} onSelectBus={handleSelectBus} onBack={handleBack} loading={loading} />;
  }

  return (
    <BusStatusScreen 
      route={selectedRoute} 
      bus={{
        ...selectedRoute?.bus, 
        id: selectedRoute?.bus?.busId || selectedRoute?.bus?.id || selectedRoute?.busId 
      }} 
      onBack={handleBack} 
    />
  );
}











// import React, { useState, useEffect } from 'react';

// // --- Helper Components & Icons ---

// const SearchIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-white">
//         <circle cx="11" cy="11" r="8"></circle>
//         <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
//     </svg>
// );

// const BusIcon = ({ className }) => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
//         <path d="M8 6v6" /><path d="M15 6v6" /><path d="M2 12h19.6" /><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" />
//     </svg>
// );

// const ArrowDownIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-gray-400">
//         <line x1="12" y1="5" x2="12" y2="19"></line>
//         <polyline points="19 12 12 19 5 12"></polyline>
//     </svg>
// );

// // --- Mock Data for User App ---
// // This now represents a list of buses found for a specific search
// const availableBusesData = [
//     {
//         id: 'R101-A',
//         busNumber: 'KA-01-F-1234',
//         name: 'Majestic to ITPL',
//         platform: 5,
//         status: 'On Time',
//         etaMinutes: 5,
//         stops: [
//             { id: 1, name: 'Majestic Bus Station', time: '10:00 AM' },
//             { id: 2, name: 'Corporation Circle', time: '10:10 AM' },
//             { id: 3, name: 'Richmond Circle', time: '10:20 AM' },
//             { id: 4, name: 'MG Road', time: '10:30 AM' },
//             { id: 5, name: 'Indiranagar', time: '10:45 AM' },
//             { id: 6, name: 'Marathahalli', time: '11:00 AM' },
//             { id: 7, name: 'Graphite India', time: '11:10 AM' },
//             { id: 8, name: 'ITPL', time: '11:20 AM' },
//         ],
//         initialStopIndex: 3 // Where the bus starts for the simulation
//     },
//     {
//         id: 'R101-B',
//         busNumber: 'KA-02-G-9101',
//         name: 'Majestic to ITPL',
//         platform: 5,
//         status: 'Delayed',
//         etaMinutes: 18,
//         stops: [
//             { id: 1, name: 'Majestic Bus Station', time: '10:05 AM' },
//             { id: 2, name: 'Corporation Circle', time: '10:15 AM' },
//             { id: 3, name: 'Richmond Circle', time: '10:25 AM' },
//             { id: 4, name: 'MG Road', time: '10:35 AM' },
//             { id: 5, name: 'Indiranagar', time: '10:50 AM' },
//             { id: 6, name: 'Marathahalli', time: '11:05 AM' },
//             { id: 7, name: 'Graphite India', time: '11:15 AM' },
//             { id: 8, name: 'ITPL', time: '11:25 AM' },
//         ],
//         initialStopIndex: 1
//     }
// ];

// // --- Main Application Components ---

// const SearchScreen = ({ onSearch }) => {
//     return (
//         <div className="p-4 bg-gray-50 min-h-screen font-sans">
//             <header className="bg-blue-600 text-white p-4 rounded-lg shadow-md mb-6">
//                 <h1 className="text-2xl font-bold text-center">National Bus Tracker</h1>
//             </header>
//             <div className="bg-white p-6 rounded-lg shadow-md">
//                 <h2 className="text-xl font-semibold text-gray-800 mb-4">Find Your Bus</h2>
//                 <div className="space-y-4">
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700">From Station</label>
//                         <input type="text" defaultValue="Majestic Bus Station" className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
//                     </div>
//                     <div className="flex justify-center my-2">
//                         <ArrowDownIcon />
//                     </div>
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700">To Station</label>
//                         <input type="text" defaultValue="ITPL" className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
//                     </div>
//                     <button onClick={onSearch} className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg transition duration-300">
//                         <SearchIcon />
//                         Find Buses
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// const BusListScreen = ({ buses, onSelectBus, onBack }) => {
//     return (
//         <div className="bg-gray-50 min-h-screen font-sans">
//             <header className="bg-white shadow-md p-4 flex items-center sticky top-0 z-20">
//                 <button onClick={onBack} className="mr-4 text-blue-600">
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
//                 </button>
//                 <div>
//                     <h1 className="text-lg font-bold text-gray-900">Available Buses</h1>
//                     <p className="text-sm text-gray-600">Majestic to ITPL</p>
//                 </div>
//             </header>
//             <div className="p-4 space-y-4">
//                 {buses.map(bus => (
//                     <div key={bus.id} onClick={() => onSelectBus(bus)} className="bg-white rounded-lg shadow p-4 border border-gray-200 cursor-pointer hover:shadow-lg hover:border-blue-500 transition">
//                         <div className="flex justify-between items-center">
//                             <div>
//                                 <p className="font-bold text-lg text-gray-800">{bus.busNumber}</p>
//                                 <p className="text-sm text-gray-500">{bus.name}</p>
//                             </div>
//                             <div className="text-right">
//                                 <p className={`font-semibold text-sm ${bus.status === 'Delayed' ? 'text-orange-500' : 'text-green-600'}`}>{bus.status}</p>
//                                 <p className="text-gray-700">ETA: {bus.etaMinutes} min</p>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };


// const BusStatusScreen = ({ route, onBack }) => {
//     const [currentStopIndex, setCurrentStopIndex] = useState(route.initialStopIndex || 0);

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrentStopIndex(prevIndex => {
//                 if (prevIndex < route.stops.length - 1) {
//                     return prevIndex + 1;
//                 }
//                 clearInterval(timer);
//                 return prevIndex;
//             });
//         }, 3000);

//         return () => clearInterval(timer);
//     }, [route.stops.length]);
    
//     const busPositionPercentage = (currentStopIndex / (route.stops.length - 1)) * 100;

//     return (
//         <div className="bg-gray-100 min-h-screen font-sans">
//             <header className="bg-white shadow-md p-4 flex items-center sticky top-0 z-20">
//                 <button onClick={onBack} className="mr-4 text-blue-600">
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
//                 </button>
//                 <div>
//                     <h1 className="text-lg font-bold text-gray-900">{route.busNumber}</h1>
//                     <p className="text-sm text-gray-600">{route.name}</p>
//                 </div>
//             </header>
            
//             <div className="p-4">
//                 <div className="bg-white rounded-lg shadow p-4 mb-4 text-center">
//                     <p className="text-sm text-gray-500">Next stop in 5 mins</p>
//                     <h2 className="text-xl font-bold text-blue-600">{route.stops[currentStopIndex + 1]?.name || 'Destination Reached'}</h2>
//                     <p className="text-sm text-gray-500">Platform No: {route.platform}</p>
//                 </div>

//                 <div className="bg-white rounded-lg shadow p-6">
//                     <div className="relative">
//                         {/* The gray line for the route */}
//                         <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>

//                         {/* Bus Icon and its progress line */}
//                         <div 
//                             className="absolute left-[11px] top-0 h-full transition-all duration-1000" 
//                             style={{ height: `${busPositionPercentage}%` }}
//                         >
//                              <div className="absolute top-0 w-2 h-full bg-blue-500 rounded"></div>
//                              <BusIcon className="absolute right-[-14px] -bottom-3 w-8 h-8 text-white bg-blue-600 p-1 rounded-full shadow-lg z-10" />
//                         </div>

//                         {route.stops.map((stop, index) => {
//                             const hasPassed = index < currentStopIndex;
//                             const isCurrent = index === currentStopIndex;
                            
//                             return (
//                                 <div key={stop.id} className="relative pl-12 py-3">
//                                     <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center z-10 ${
//                                         hasPassed ? 'bg-blue-500' : 'bg-gray-300'
//                                     }`}>
//                                         <div className="w-3 h-3 bg-white rounded-full"></div>
//                                     </div>
//                                     <div>
//                                         <p className={`font-semibold ${hasPassed || isCurrent ? 'text-gray-900' : 'text-gray-500'}`}>{stop.name}</p>
//                                         <p className="text-sm text-gray-500">Scheduled: {stop.time}</p>
//                                         {isCurrent && <p className="text-xs text-blue-600 font-bold">Arrived</p>}
//                                         {hasPassed && <p className="text-xs text-green-600 font-bold">Crossed</p>}
//                                     </div>
//                                 </div>
//                             );
//                         })}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };


// // --- App Entry Point ---
// export default function UserSide() {
//     const [view, setView] = useState('search'); // 'search', 'busList', 'status'
//     const [selectedRoute, setSelectedRoute] = useState(null);

//     const handleSearch = () => {
//         // In a real app, you'd fetch data based on search inputs
//         setView('busList');
//     };
    
//     const handleSelectBus = (route) => {
//         setSelectedRoute(route);
//         setView('status');
//     };

//     const handleBack = () => {
//         if(view === 'status'){
//             setView('busList');
//         } else if (view === 'busList') {
//             setView('search');
//         }
//     };

//     if (view === 'search') {
//         return <SearchScreen onSearch={handleSearch} />;
//     }
    
//     if (view === 'busList') {
//         return <BusListScreen buses={availableBusesData} onSelectBus={handleSelectBus} onBack={handleBack} />
//     }
    
//     return <BusStatusScreen route={selectedRoute} onBack={handleBack} />;
// }
