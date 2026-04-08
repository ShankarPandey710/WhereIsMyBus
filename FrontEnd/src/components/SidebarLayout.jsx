import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Bus from "../components/icons/Bus";
import RouteIcon from "../components/icons/RouteIcon";
import Megaphone from "../components/icons/Megaphone";
import MapPin from "../components/icons/MapPin";
import { useAuth } from "../context/AuthContext";

const SidebarLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Determine active tab dynamically
  const activeTab = location.pathname.split("/")[2]; // gets "dashboard", "buses", etc.

  const NavLink = ({ to, icon, label }) => {
    const tabName = to.split("/")[2]; 
    const isActive = activeTab === tabName;
    return (
      <button
        onClick={() => navigate(to)}
        className={`flex items-center w-full text-left px-4 py-3 rounded-lg transition ${
          isActive ? "bg-blue-600 text-white" : "hover:bg-gray-700"
        }`}
      >
        {icon}
        <span className="ml-2">{label}</span>
      </button>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm z-10">
        <div className="p-6 text-center border-b border-slate-200">
          <h1 className="text-2xl font-bold text-slate-900">Agency Portal</h1>
          <p className="text-sm text-slate-500">Bus Tracking System</p>
        </div>

        {/* <nav className="flex-1 p-4 space-y-2">
          <NavLink to="/official/dashboard" icon={<MapPin />} label="Dashboard" />
          <NavLink to="/official/buses" icon={<Bus className="w-5 h-5" />} label="Manage Buses" />
          <NavLink to="/official/routes" icon={<RouteIcon />} label="Manage Routes" />
          <NavLink to="/official/announcements" icon={<Megaphone />} label="Announcements" />
        </nav> */}

        <nav className="flex-1 p-4 space-y-2">
            <button
                onClick={() => navigate("/official/dashboard")}
                className={`flex items-center w-full text-left px-4 py-3 rounded-lg transition font-medium ${
                location.pathname === "/official/dashboard" ? "bg-red-50 text-red-600 border-r-4 border-red-600" : "text-slate-600 hover:bg-slate-50 hover:text-red-500"
                }`}
            >
                <MapPin className={location.pathname === "/official/dashboard" ? "text-red-600" : "text-slate-400"} />
                <span className="ml-2">Dashboard</span>
            </button>

            <button
                onClick={() => navigate("/official/buses")}
                className={`flex items-center w-full text-left px-4 py-3 rounded-lg transition font-medium ${
                location.pathname === "/official/buses" ? "bg-red-50 text-red-600 border-r-4 border-red-600" : "text-slate-600 hover:bg-slate-50 hover:text-red-500"
                }`}
            >
                <Bus className={`w-5 h-5 ${location.pathname === "/official/buses" ? "text-red-600" : "text-slate-400"}`} />
                <span className="ml-2">Manage Buses</span>
            </button>

            <button
                onClick={() => navigate("/official/routes")}
                className={`flex items-center w-full text-left px-4 py-3 rounded-lg transition font-medium ${
                location.pathname === "/official/routes" ? "bg-red-50 text-red-600 border-r-4 border-red-600" : "text-slate-600 hover:bg-slate-50 hover:text-red-500"
                }`}
            >
                <RouteIcon className={location.pathname === "/official/routes" ? "text-red-600" : "text-slate-400"} />
                <span className="ml-2">Manage Routes</span>
            </button>

            <button
                onClick={() => navigate("/official/announcements")}
                className={`flex items-center w-full text-left px-4 py-3 rounded-lg transition font-medium ${
                location.pathname === "/official/announcements" ? "bg-red-50 text-red-600 border-r-4 border-red-600" : "text-slate-600 hover:bg-slate-50 hover:text-red-500"
                }`}
            >
                <Megaphone className={location.pathname === "/official/announcements" ? "text-red-600" : "text-slate-400"} />
                <span className="ml-2">Announcements</span>
            </button>
            </nav>


        <div className="p-4 border-t border-slate-200">
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 font-medium text-slate-600 rounded-lg hover:bg-red-50 hover:text-red-600 transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children || <Outlet />}
      </main>
    </div>
  );
};

export default SidebarLayout;
