import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const SignUpPage = () => {
  const [role, setRole] = useState("driver");
  const { register: registerUser } = useAuth();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const payload = {
        name: data.name,
        email: data.email,
        password: data.password,
        role,
        licenseNumber: role === "driver" ? data.licenseNumber : undefined,
        phone: role === "driver" ? data.phone : undefined,
        experience: role === "driver" ? data.experience : undefined,
        govtIdNumber: role === "official" ? data.govtIdNumber : undefined,
        documentType: role === "official" ? data.documentType : undefined,
        documentUrl: role === "official" ? data.documentUrl : undefined,
      };

      const res = await registerUser(payload);

      alert(`Welcome ${res.user.name}, your account has been created!`);
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Signup failed. Please try again.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center font-sans bg-cover bg-center"
      style={{ backgroundImage: "url('./people-waiting-bus-bus-stop.png')" }}
    >
      <div className="bg-white/95 p-10 rounded-2xl shadow-2xl shadow-black/20 w-full max-w-md backdrop-blur-md border border-white/50 my-10 max-h-[90vh] overflow-y-auto custom-scrollbar">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800">Create an Account</h1>
          <p className="text-slate-500 font-medium">National Bus Tracking Platform</p>
        </div>

        {/* Role selection */}
        <div className="mb-6 flex gap-3 justify-center">
          <button
            type="button"
            onClick={() => setRole("driver")}
            className={`px-6 py-2.5 rounded-xl font-bold transition-all ${
              role === "driver" ? "bg-red-600 text-white shadow-lg shadow-red-500/30" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Driver
          </button>
          <button
            type="button"
            onClick={() => setRole("official")}
            className={`px-6 py-2.5 rounded-xl font-bold transition-all ${
              role === "official" ? "bg-red-600 text-white shadow-lg shadow-red-500/30" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Official
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-slate-700 text-xs font-bold mb-2 uppercase tracking-wide">Full Name</label>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              placeholder="Tushar Kumar"
              className="bg-slate-50 appearance-none border border-slate-200 rounded-xl w-full py-3 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-slate-700 text-xs font-bold mb-2 uppercase tracking-wide">Email</label>
            <input
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
              })}
              placeholder="example@gmail.com"
              className="bg-slate-50 appearance-none border border-slate-200 rounded-xl w-full py-3 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-slate-700 text-xs font-bold mb-2 uppercase tracking-wide">Password</label>
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "At least 6 characters" },
              })}
              placeholder="********"
              className="bg-slate-50 appearance-none border border-slate-200 rounded-xl w-full py-3 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-slate-700 text-xs font-bold mb-2 uppercase tracking-wide">Confirm Password</label>
            <input
              type="password"
              {...register("confirmPassword", {
                required: "Confirm password",
                validate: (v) => v === watch("password") || "Passwords do not match",
              })}
              placeholder="********"
              className="bg-slate-50 appearance-none border border-slate-200 rounded-xl w-full py-3 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
            />
            {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
          </div>

          {/* Driver-specific fields */}
          {role === "driver" && (
            <>
              <div>
                <label className="block text-slate-700 text-xs font-bold mb-2 uppercase tracking-wide">License Number</label>
                <input
                  type="text"
                  {...register("licenseNumber", { required: "License is required" })}
                  placeholder="DL-1234567890"
                  className="bg-slate-50 appearance-none border border-slate-200 rounded-xl w-full py-3 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                />
                {errors.licenseNumber && <p className="text-red-500 text-xs mt-1">{errors.licenseNumber.message}</p>}
              </div>
              <div>
                <label className="block text-slate-700 text-xs font-bold mb-2 uppercase tracking-wide">Phone</label>
                <input
                  type="text"
                  {...register("phone", { required: "Phone is required" })}
                  placeholder="9876543210"
                  className="bg-slate-50 appearance-none border border-slate-200 rounded-xl w-full py-3 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
              </div>
            </>
          )}

          {/* Official-specific fields */}
          {role === "official" && (
            <>
              <div>
                <label className="block text-slate-700 text-xs font-bold mb-2 uppercase tracking-wide">Govt ID Number</label>
                <input
                  type="text"
                  {...register("govtIdNumber")}
                  placeholder="ABC123456"
                  className="bg-slate-50 appearance-none border border-slate-200 rounded-xl w-full py-3 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-slate-700 text-xs font-bold mb-2 uppercase tracking-wide">Document Type</label>
                <input
                  type="text"
                  {...register("documentType")}
                  placeholder="ID Proof"
                  className="bg-slate-50 appearance-none border border-slate-200 rounded-xl w-full py-3 px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 mt-4 rounded-xl w-full shadow-lg shadow-red-500/30 transition-all active:scale-95"
          >
            Sign Up
          </button>
        </form>

        <button
          onClick={() => navigate("/login")}
          className="bg-white border-2 border-slate-200 hover:border-red-600 hover:text-red-600 text-slate-700 font-bold py-3 px-6 rounded-xl w-full mt-4 transition-all active:scale-95"
        >
          Back to Login
        </button>
      </div>
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default SignUpPage;
