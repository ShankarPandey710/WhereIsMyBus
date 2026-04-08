import React from "react";
import { useOutletContext } from "react-router-dom";
import LiveFleetMap from "./LiveFleetMap";
import Bus from "../icons/Bus";
import RouteIcon from "../icons/RouteIcon";
import Gauge from "../icons/Gauge";
import Users from "../icons/Users";

const Dashboard = () => {
  // Access data from Outlet context
  const { buses, routes } = useOutletContext();
  console.log(buses);

  const onTimeCount = buses.filter((b) => b.status === "On Time").length;
  const delayedCount = buses.filter((b) => b.status === "Delayed").length;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center">
          <div className="bg-red-50 border border-red-100 p-3 rounded-full mr-4">
            <Bus className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Total Buses</p>
            <p className="text-2xl font-bold text-slate-800">{buses.length}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center">
          <div className="bg-amber-50 border border-amber-100 p-3 rounded-full mr-4">
            <Bus className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">On Time</p>
            <p className="text-2xl font-bold text-slate-800">{onTimeCount}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center">
          <div className="bg-red-100 border border-red-200 p-3 rounded-full mr-4">
            <Bus className="w-6 h-6 text-red-700" />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Delayed</p>
            <p className="text-2xl font-bold text-slate-800">{delayedCount}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center">
          <div className="bg-yellow-50 border border-yellow-100 p-3 rounded-full mr-4 text-yellow-600">
            <RouteIcon />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Total Routes</p>
            <p className="text-2xl font-bold text-slate-800">{routes.length}</p>
          </div>
        </div>
      </div>

      {/* Live Map */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <div className="xl:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-[60vh]">
          <h2 className="text-xl font-bold mb-4 text-slate-800">Live Fleet Status</h2>
          <LiveFleetMap buses={buses} />
        </div>
      

      {/* Bus Details */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-[60vh] overflow-y-auto">
                    <h2 className="text-xl font-bold mb-4 text-slate-800">Bus Details</h2>
                    <ul className="space-y-4">
                        {buses.map(bus => (
                            <li key={bus._id} className="border-b border-slate-100 pb-3 last:border-0 hover:bg-slate-50 p-2 rounded-lg transition-colors">
                                <p className="font-bold text-slate-800">{bus.busNumber} <span className="font-normal text-slate-500">- {bus.route.name}</span></p>
                                <div className="flex justify-between text-sm text-slate-500 mt-2">
                                    <span className="flex items-center gap-1"><Gauge className="w-4 h-4 text-slate-400" /> {bus.speed} km/h</span>
                                    <span className="flex items-center gap-1"><Users className="w-4 h-4 text-slate-400" /> {bus.passengers}</span>
                                    <span className={`font-bold px-2 py-0.5 rounded text-[10px] uppercase ${bus.status === 'Delayed' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'}`}>{bus.status}</span>

                                </div>
                            </li>
                        ))}
                    </ul>
            </div>
        </div>
    </div>
  );
};

export default Dashboard;
