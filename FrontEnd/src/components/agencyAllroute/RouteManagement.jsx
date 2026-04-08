import React, { useEffect, useState } from "react";
import axios from "axios"; // changed API import to axios
import AddRoute from "../route/AddRoute";

const RouteManagement = () => {
  const [routes, setRoutes] = useState([]);

  // Fetch routes from backend on component mount
  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/pi/official/routes");
        setRoutes(res.data); // update state with fetched routes
      } catch (err) {
        console.error("Error fetching routes:", err);
      }
    };
    fetchRoutes();
  }, []);

  // Handle adding a new route
  const handleAddRoute = async (e) => {
    e.preventDefault();

    // Convert stops input to array of stop objects
    const stopsInput = e.target.stops.value.split(",").map((s, index) => ({
      stopName: s.trim(),
      latitude: 0, // placeholder, you can update with real values
      longitude: 0,
      stopOrder: index + 1
    }));

    const newRoute = {
      name: e.target.name.value,
      stops: stopsInput,
      distance: e.target.distance.value,
      estimatedTime: "N/A" // optional
    };

    try {
      const res = await axios.post("http://localhost:5000/pi/official/routes", newRoute);
      setRoutes([...routes, res.data]);
      e.target.reset();
    } catch (err) {
      console.error("Error adding route:", err);
    }
  };

  return (
    <div className="animate-fade-in-up">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Route Network</h2>
          <p className="text-sm text-slate-500 mt-1">Design and oversee your transit pathways.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Route Table */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden flex flex-col h-[600px]">
          <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12 1.586l-4 4v12.828l4-4V1.586zM3.707 3.293A1 1 0 002 4v10a1 1 0 00.293.707L6 18.414V5.586L3.707 3.293zM17.707 5.293L14 1.586v12.828l2.293 2.293A1 1 0 0018 16V6a1 1 0 00-.293-.707z" clipRule="evenodd" /></svg>
              </span>
              Designed Routes
            </h3>
            <span className="text-xs font-bold text-slate-500 bg-slate-200 px-2 py-1 rounded-full">{routes.length} Active</span>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <table className="min-w-full text-left border-collapse">
              <thead className="bg-white sticky top-0 z-10 shadow-sm">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">Route Identity</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">Stop Sequence</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 text-right">Span (km)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {routes.map(route => (
                  <tr key={route._id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-800">{route.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5 uppercase">ID: {route._id.substring(0,6)}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {route.stops.slice(0, 3).map((stop, idx) => (
                           <span key={idx} className="bg-red-50 border border-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                             {stop.stopName}
                           </span>
                        ))}
                        {route.stops.length > 3 && (
                           <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-full">
                             +{route.stops.length - 3} more
                           </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-mono text-slate-600 font-medium bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100">{route.distance}</span>
                    </td>
                  </tr>
                ))}
                {routes.length === 0 && (
                  <tr>
                    <td colSpan="3" className="text-center py-12 text-slate-400">
                      <div className="flex flex-col items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-200 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        <p>No routes drafted yet.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* AddRoute Component Container */}
        <div className="xl:col-span-1 h-[600px] overflow-y-auto custom-scrollbar">
          <AddRoute handleAddRoute={handleAddRoute} />
        </div>
      </div>
      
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

export default RouteManagement;









// import React from "react";
// import { useOutletContext } from "react-router-dom";

// const RouteManagement = () => {
//   // Get state from Outlet context
//   const { routes, setRoutes } = useOutletContext();

//   const handleAddRoute = (e) => {
//     e.preventDefault();
//     const newRoute = {
//       id: `R${(Math.random() * 900 + 100).toFixed(0)}`,
//       name: e.target.name.value,
//       stops: parseInt(e.target.stops.value),
//       distance: e.target.distance.value
//     };
//     setRoutes([...routes, newRoute]);
//     e.target.reset();
//   };

//   return (
//     <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//       <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
//         <h2 className="text-xl font-bold mb-4">Manage Routes</h2>
//         <div className="overflow-x-auto">
//           <table className="w-full text-left">
//             <thead>
//               <tr className="border-b">
//                 <th className="p-2">Route Name</th>
//                 <th className="p-2">Stops</th>
//                 <th className="p-2">Distance</th>
//               </tr>
//             </thead>
//             <tbody>
//               {routes.map(route => (
//                 <tr key={route.id} className="border-b hover:bg-gray-50">
//                   <td className="p-2 font-semibold">{route.name}</td>
//                   <td className="p-2">{route.stops}</td>
//                   <td className="p-2">{route.distance}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//       <div className="bg-white p-6 rounded-lg shadow">
//         <h2 className="text-xl font-bold mb-4">Add New Route</h2>
//         <form onSubmit={handleAddRoute}>
//           <div className="mb-4">
//             <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Route Name</label>
//             <input type="text" id="name" name="name" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g., Majestic to ITPL" />
//           </div>
//           <div className="mb-4">
//             <label htmlFor="stops" className="block text-sm font-medium text-gray-700 mb-1">Number of Stops</label>
//             <input type="number" id="stops" name="stops" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g., 20" />
//           </div>
//           <div className="mb-4">
//             <label htmlFor="distance" className="block text-sm font-medium text-gray-700 mb-1">Distance (km)</label>
//             <input type="text" id="distance" name="distance" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g., 22 km" />
//           </div>
//           <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">Add Route</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default RouteManagement;
