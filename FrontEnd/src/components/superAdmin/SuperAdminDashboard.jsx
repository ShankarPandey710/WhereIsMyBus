import React, { useState, useEffect } from "react";
import socket from "../../socket";
import { getAllAdmins, getAdminDetails, deleteAdmin, getAllBuses } from "../../api/superAdminService";

const SuperAdminDashboard = () => {
  const [admins, setAdmins] = useState([]);
  const [buses, setBuses] = useState([]);
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("admins");

  useEffect(() => {
    fetchAdmins();
    fetchBuses();

    // Listen for real-time bus location updates
    socket.on("busLocationUpdate", (data) => {
      setBuses((prevBuses) =>
        prevBuses.map((bus) =>
          bus._id === data.busId
            ? {
                ...bus,
                currentLocation: data.location,
                status: data.status,
                tripStatus: data.tripStatus,
              }
            : bus
        )
      );
    });

    // Listen for bus started notifications
    socket.on("busStartedNotification", (data) => {
      setBuses((prevBuses) =>
        prevBuses.map((bus) =>
          bus._id === data.busId
            ? {
                ...bus,
                status: "ongoing",
                tripStatus: "in-progress",
                currentLocation: data.location,
              }
            : bus
        )
      );
    });

    // Listen for bus stopped notifications
    socket.on("busStoppedNotification", (data) => {
      setBuses((prevBuses) =>
        prevBuses.map((bus) =>
          bus._id === data.busId
            ? {
                ...bus,
                status: "offline",
                tripStatus: "completed",
              }
            : bus
        )
      );
    });

    return () => {
      socket.off("busLocationUpdate");
      socket.off("busStartedNotification");
      socket.off("busStoppedNotification");
    };
  }, []);

  const fetchAdmins = async () => {
    try {
      const data = await getAllAdmins();
      setAdmins(data.admins);
    } catch (err) {
      console.error("Error fetching admins:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchBuses = async () => {
    try {
      const data = await getAllBuses();
      setBuses(data.buses);
    } catch (err) {
      console.error("Error fetching buses:", err);
    }
  };

  const handleViewAdmin = async (adminId) => {
    try {
      const data = await getAdminDetails(adminId);
      setSelectedAdmin(data);
    } catch (err) {
      console.error("Error fetching admin details:", err);
    }
  };

  const handleDeleteAdmin = async (adminId) => {
    if (!window.confirm("Are you sure you want to delete this admin?")) {
      return;
    }

    try {
      await deleteAdmin(adminId);
      setAdmins(admins.filter((admin) => admin._id !== adminId));
      alert("Admin deleted successfully");
    } catch (err) {
      console.error("Error deleting admin:", err);
      alert("Failed to delete admin");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-medium">Loading Dashboard Data...</p>
      </div>
    );
  }

  const activeBuses = buses.filter(b => b.status === 'ongoing' || b.tripStatus === 'in-progress').length;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-amber-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-red-500/20">S</div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">SuperAdmin</h1>
            <p className="text-xs text-slate-500">Master Control Platform</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
             <p className="text-sm font-bold text-slate-700">System Admin</p>
             <p className="text-xs text-yellow-600 font-medium flex items-center gap-1 justify-end"><span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span> Online</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-50 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <p className="text-sm text-slate-500 font-semibold mb-1 uppercase tracking-wider">Total Agencies</p>
              <h2 className="text-4xl font-extrabold text-slate-800">{admins.length}</h2>
              <p className="text-xs text-red-600 mt-2 font-medium flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" /></svg>
                Registered Organizations
              </p>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-amber-50 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <p className="text-sm text-slate-500 font-semibold mb-1 uppercase tracking-wider">Total Fleet Size</p>
              <h2 className="text-4xl font-extrabold text-slate-800">{buses.length}</h2>
              <p className="text-xs text-amber-600 mt-2 font-medium">Registered Vehicles</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-yellow-50 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <p className="text-sm text-slate-500 font-semibold mb-1 uppercase tracking-wider">Active Operations</p>
              <h2 className="text-4xl font-extrabold text-slate-800">{activeBuses}</h2>
              <p className="text-xs text-yellow-600 mt-2 font-medium flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
                Live on Route
              </p>
            </div>
          </div>
        </div>

        {/* Custom Tabs */}
        <div className="flex space-x-2 mb-6 bg-slate-200/50 p-1 rounded-xl w-max">
          <button
            onClick={() => setActiveTab("admins")}
            className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
              activeTab === "admins"
                ? "bg-white text-red-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
            }`}
          >
            Manage Organizations
          </button>
          <button
            onClick={() => setActiveTab("buses")}
            className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
              activeTab === "buses"
                ? "bg-white text-red-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
            }`}
          >
            Fleet Database
          </button>
        </div>

        {/* Admins Tab */}
        {activeTab === "admins" && (
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/30 border border-slate-100 overflow-hidden animate-fade-in-up">
            <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-800">Bus Organizations Registry</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-100">
                <thead className="bg-slate-50/80">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Organization</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Admin Contact</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-50">
                  {admins.map((admin) => (
                    <tr key={admin._id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="h-10 w-10 flex-shrink-0 bg-red-50 text-red-600 rounded-lg flex items-center justify-center font-bold text-lg">
                            {admin.organizationName.charAt(0)}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-bold text-slate-800">{admin.organizationName}</div>
                            <div className="text-xs text-slate-500">ID: {admin._id.substring(0,8)}...</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-slate-800">{admin.name}</div>
                        <div className="text-xs text-slate-500">{admin.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                           Active
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-medium space-x-3">
                        <button
                          onClick={() => handleViewAdmin(admin._id)}
                          className="text-amber-600 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg transition"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => handleDeleteAdmin(admin._id)}
                          className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition"
                        >
                          Revoke
                        </button>
                      </td>
                    </tr>
                  ))}
                  {admins.length === 0 && (
                    <tr><td colSpan="4" className="px-6 py-8 text-center text-slate-500">No organizations found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Buses Tab */}
        {activeTab === "buses" && (
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/30 border border-slate-100 overflow-hidden p-6 animate-fade-in-up">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Global Fleet Directory</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {buses.map((bus) => {
                const isOnline = bus.status === "ongoing" || bus.tripStatus === "in-progress";
                return (
                  <div key={bus._id} className="border border-slate-100 rounded-xl p-5 hover:border-red-200 hover:shadow-lg hover:shadow-red-100/50 transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="bg-slate-100 text-slate-800 font-mono font-bold px-3 py-1 rounded-md text-sm group-hover:bg-red-50 group-hover:text-red-700 transition-colors">
                        {bus.busNumber}
                      </div>
                      <span className={`px-2 py-1 text-[10px] uppercase tracking-wider font-bold rounded flex items-center gap-1 ${
                          isOnline ? "bg-yellow-100 text-yellow-700" : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {isOnline && <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse"></span>}
                        {isOnline ? 'Online' : 'Offline'}
                      </span>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="text-sm">
                        <span className="text-slate-500 text-xs uppercase font-bold tracking-wider">Agency:</span>
                        <p className="font-medium text-slate-800 truncate">{bus.adminId?.organizationName || "N/A"}</p>
                      </div>
                      <div className="text-sm">
                        <span className="text-slate-500 text-xs uppercase font-bold tracking-wider">Route:</span>
                        <p className="font-medium text-slate-800 truncate">{bus.route?.name || "Unassigned"}</p>
                      </div>
                    </div>

                    {isOnline && bus.currentLocation ? (
                      <div className="bg-amber-50 p-2 rounded-lg border border-amber-100/50">
                        <p className="text-[10px] uppercase font-bold tracking-wider text-amber-600 mb-1">GPS Fix</p>
                        <p className="text-xs font-mono text-amber-800">
                          {bus.currentLocation.lat.toFixed(4)}, {bus.currentLocation.lng.toFixed(4)}
                        </p>
                      </div>
                    ) : (
                      <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 text-center">
                        <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">No Signal</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {buses.length === 0 && <p className="text-center text-slate-500 py-8">Fleet database is empty.</p>}
          </div>
        )}

        {/* Admin Details Modal */}
        {selectedAdmin && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden animate-zoom-in">
              <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center font-bold text-lg">
                    {selectedAdmin.admin.organizationName.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-800 leading-tight">
                      {selectedAdmin.admin.organizationName}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">Organization Detailed View</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedAdmin(null)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 transition"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-6 bg-slate-50/30">
                {/* Routes Stats */}
                <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                  <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded bg-red-100 text-red-600 flex items-center justify-center text-xs">R</span>
                    Registered Routes ({selectedAdmin.routes.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedAdmin.routes.map((route) => (
                      <div key={route._id} className="border border-slate-100 p-3 rounded-lg bg-slate-50 hover:bg-white hover:border-red-200 transition">
                        <p className="font-bold text-slate-800 text-sm">{route.name}</p>
                        <p className="text-xs text-slate-500 mt-1">{route.numberOfStops} designated stops</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Fleet Stats */}
                <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                  <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded bg-amber-100 text-amber-600 flex items-center justify-center text-xs">B</span>
                    Fleet Vehicles ({selectedAdmin.buses.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedAdmin.buses.map((bus) => (
                      <div key={bus._id} className="border border-slate-100 p-3 rounded-lg bg-slate-50 hover:bg-white hover:border-amber-200 transition">
                        <div className="flex justify-between items-start mb-1">
                          <p className="font-bold text-slate-800 font-mono text-sm">{bus.busNumber}</p>
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${bus.status==='active' || bus.status==='ongoing' ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-200 text-slate-600'}`}>{bus.status}</span>
                        </div>
                        <p className="text-xs text-slate-500">Route: {bus.route?.name || "N/A"}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Driver Stats */}
                <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
                  <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded bg-orange-100 text-orange-600 flex items-center justify-center text-xs">D</span>
                    Registered Drivers ({selectedAdmin.drivers.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedAdmin.drivers.map((driver) => (
                      <div key={driver._id} className="border border-slate-100 p-3 rounded-lg flex items-center gap-3 bg-slate-50">
                        <div className="w-8 h-8 rounded-full bg-slate-200 flex flex-shrink-0 items-center justify-center text-slate-500 text-xs font-bold">
                          {driver.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 text-sm">{driver.name}</p>
                          <p className="text-[10px] text-slate-500 font-mono mt-0.5">{driver.licenseNumber}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 text-right">
                <button onClick={() => setSelectedAdmin(null)} className="px-5 py-2 bg-slate-800 text-white text-sm font-bold rounded-lg hover:bg-slate-900 transition">Close View</button>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <style jsx>{`
        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-zoom-in {
          animation: zoomIn 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default SuperAdminDashboard;

