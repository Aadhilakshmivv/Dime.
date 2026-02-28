import React, { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Facebook,
  Chrome,
  Apple,
  ArrowRight,
} from "lucide-react";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsAnimating(true);

    setTimeout(() => {
      if (onLogin) onLogin(email.split("@")[0]);
      setIsAnimating(false);
    }, 600);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden font-sans">
      
      {/* 🌌 Background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-[4000ms] ease-out scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=2000')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-slate-900/70 to-emerald-900/60 backdrop-blur-[6px]" />
      </div>

      {/* ✨ Ambient Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/20 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-500/20 blur-[120px] rounded-full"></div>

      {/* 💎 Glass Card */}
      <div
        className={`relative z-10 w-full max-w-md mx-4 aspect-[5/6] bg-white/70 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_80px_rgba(0,0,0,0.35)] border border-white/30 p-8 flex flex-col justify-between transition-all duration-500 ${
          isAnimating ? "scale-95 opacity-50" : "scale-100 opacity-100"
        }`}
      >
        {/* Header */}
        <div className="text-center space-y-3 pt-2">
          <h1 className="text-4xl font-black tracking-tight bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
            Dime.
          </h1>
          <h2 className="text-2xl font-bold text-slate-800">
            Welcome Back
          </h2>
          <p className="text-sm text-slate-600">
            Login to continue managing your finances.
            <button className="ml-1 text-violet-600 font-semibold hover:underline transition-all">
              Sign Up
            </button>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 mt-8 flex-grow">
          
          {/* Email */}
          <div className="relative group">
            <Mail
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition"
              size={18}
            />
            <input
              type="email"
              required
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full py-4 pl-12 pr-4 bg-white/60 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-semibold text-slate-700 placeholder:text-slate-400"
            />
          </div>

          {/* Password */}
          <div className="space-y-1">
            <div className="relative group">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition"
                size={18}
              />
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full py-4 pl-12 pr-12 bg-white/60 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-semibold text-slate-700 placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="flex justify-end pr-2 pt-1">
              <button
                type="button"
                className="text-xs font-semibold text-slate-500 hover:text-violet-500 transition"
              >
                Forgot password?
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white rounded-2xl font-bold text-lg shadow-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:shadow-emerald-400/40 active:scale-[0.98] flex items-center justify-center gap-2"
          >
            Login to Dime <ArrowRight size={20} strokeWidth={3} />
          </button>
        </form>

        {/* Social Section */}
        <div className="space-y-6">
          <div className="relative flex items-center">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="mx-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              or login via
            </span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          <div className="flex gap-3">
            {[
              {
                icon: <Facebook size={20} className="text-blue-600" />,
              },
              {
                icon: <Chrome size={20} className="text-red-500" />,
              },
              {
                icon: <Apple size={20} className="text-black" />,
              },
            ].map((social, idx) => (
              <button
                key={idx}
                type="button"
                className="flex-1 py-3 bg-white/70 backdrop-blur-md border border-white/30 rounded-2xl flex items-center justify-center shadow-md hover:shadow-xl hover:scale-[1.05] transition-all duration-300"
              >
                {social.icon}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4">
          <p className="text-[10px] text-center text-slate-500 leading-relaxed">
            By using Dime you agree with our{" "}
            <span className="underline cursor-pointer hover:text-emerald-600">
              Terms of Use
            </span>{" "}
            and{" "}
            <span className="underline cursor-pointer hover:text-emerald-600">
              Privacy Policy
            </span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;