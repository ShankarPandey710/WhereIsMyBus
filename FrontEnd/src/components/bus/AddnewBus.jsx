import React, { useState, useEffect } from "react";
import { getRoutes, getDrivers } from "../../api/adminService";

function AddnewBus({ onAddBus }) {
  const [formData, setFormData] = useState({
    busNumber: "",
    capacity: "",
    route: "",
    driver: "",
    scheduledDepartureTime: "",
  });

  const [routes, setRoutes] = useState([]);
  const [drivers, setDrivers] = useState([]);

  // Fetch routes and drivers for dropdown
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch routes using admin service
        const routeData = await getRoutes();
        setRoutes(routeData.routes || []);

        // Fetch drivers using admin service
        const driverData = await getDrivers();
        setDrivers(driverData.drivers || []);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddBus(formData); // send data to parent
    setFormData({ busNumber: "", capacity: "", route: "", driver: "" });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl shadow-slate-200/40 border border-slate-100">
      <h2 className="text-xl font-extrabold text-slate-800 mb-6">Add New Bus</h2>
      <form onSubmit={handleSubmit}>
        {/* Bus Number */}
        <div className="mb-4">
          <label
            htmlFor="busNumber"
            className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2"
          >
            Bus Number
          </label>
          <input
            type="text"
            id="busNumber"
            name="busNumber"
            value={formData.busNumber}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 hover:border-slate-300 transition-colors"
            placeholder="e.g., KA-01-F-9999"
          />
        </div>

        {/* Capacity */}
        <div className="mb-4">
          <label
            htmlFor="capacity"
            className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2"
          >
            Capacity
          </label>
          <input
            type="number"
            id="capacity"
            name="capacity"
            value={formData.capacity}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 hover:border-slate-300 transition-colors"
            placeholder="e.g., 50"
          />
        </div>

        {/* Route Dropdown */}
        <div className="mb-4">
          <label
            htmlFor="route"
            className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2"
          >
            Route
          </label>
          <select
            id="route"
            name="route"
            value={formData.route}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 hover:border-slate-300 transition-colors"
          >
            <option value="">Select Route</option>
            {routes.map((r) => (
              <option key={r._id} value={r._id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        {/* Driver Dropdown */}
        <div className="mb-4">
          <label
            htmlFor="driver"
            className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2"
          >
            Driver
          </label>
          <select
            id="driver"
            name="driver"
            value={formData.driver}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 hover:border-slate-300 transition-colors"
          >
            <option value="">Select Driver</option>
            {drivers.map((d) => (
              <option key={d._id} value={d._id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-red-600 text-white font-bold py-3 mt-2 rounded-xl hover:bg-red-700 shadow-lg shadow-red-500/30 transition-all active:scale-[0.98]"
        >
          Add Bus
        </button>
      </form>
    </div>
  );
}

export default AddnewBus;
