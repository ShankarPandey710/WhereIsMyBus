import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("official");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const data = await login({ email, password, role });

      // Navigate based on role
      if (data.user.role === "superadmin") {
        navigate("/superadmin");
      } else if (data.user.role === "admin") {
        navigate("/official"); // Admin uses the official dashboard
      } else if (data.user.role === "official") {
        navigate("/official");
      } else if (data.user.role === "driver") {
        navigate("/driver");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError(err.response?.data?.msg || "Login failed.  check your credentials.");
    }
  };


  
  return (
    <div
      className="min-h-screen flex items-center justify-center font-sans bg-cover bg-center"
      style={{ backgroundImage: "url('./people-waiting-bus-bus-stop.png')" }}
    >
      <div className="bg-white/95 p-10 rounded-2xl shadow-2xl shadow-black/20 w-full max-w-md backdrop-blur-md border border-white/50">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800">Agency Portal Login</h1>
          <p className="text-slate-500 font-medium">National Bus Tracking Platform</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

          {/* Email */}
          <div>
            <label className="block text-slate-700 text-sm font-bold mb-2 uppercase tracking-wide text-xs" htmlFor="email">
              Agency ID / Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.agency@gov.in"
              className="bg-slate-50 appearance-none border border-slate-200 rounded-xl w-full py-3 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-slate-700 text-sm font-bold mb-2 uppercase tracking-wide text-xs" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              className="bg-slate-50 appearance-none border border-slate-200 rounded-xl w-full py-3 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
            />
          </div>

          {/* Role Dropdown */}
          <div>
            <label className="block text-slate-700 text-sm font-bold mb-2 uppercase tracking-wide text-xs" htmlFor="role">
              Role
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl w-full py-3 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
            >
              <option value="superadmin">Super Admin</option>
              <option value="admin">Admin (Bus Organization)</option>
              <option value="official">Official</option>
              <option value="driver">Driver</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-8">
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl w-full shadow-lg shadow-red-500/30 transition-all active:scale-95"
            >
              Sign In
            </button>

            <Link to="/signup" className="w-full">
              <button
                type="button"
                className="bg-white border-2 border-slate-200 hover:border-red-600 hover:text-red-600 text-slate-700 font-bold py-3 px-6 rounded-xl w-full transition-all active:scale-95"
              >
                Sign Up
              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;