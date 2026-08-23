import React, { useState } from "react";
import { Sun, UserPlus } from "lucide-react";
import logo from "../assets/logo.png";

const Header = () => {
  const [activeTab, setActiveTab] = useState("HOME");
  const navItems = ["HOME", "DOCTORS", "ABOUT", "CONTACT"];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-[#080e1a]/95 backdrop-blur-md border-b border-slate-800/60 text-white px-8 py-3 flex items-center justify-between shadow-xl select-none">
      {/* Brand / Logo */}
      <div className="flex items-center gap-2 cursor-pointer">
        <img
          src={logo}
          alt="ClinixFlow"
          className="h-8 w-auto object-contain"
        />
      </div>

      {/* Center Navigation Pill Bar */}
      <nav className="flex items-center bg-[#11192b]/80 border border-slate-700/40 rounded-full p-1 backdrop-blur-md">
        {navItems.map((item) => {
          const isActive = activeTab === item;
          return (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`px-5 py-1.5 rounded-full text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-[#00c4cc] text-white shadow-[0_0_16px_rgba(0,196,204,0.7)]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {item}
            </button>
          );
        })}
      </nav>

      {/* Right Actions (Theme Toggle, Sign In, Join Now) */}
      <div className="flex items-center gap-5">
        {/* Theme Toggle Button */}
        <button
          aria-label="Toggle theme"
          className="w-9 h-9 rounded-full bg-[#131d33] border border-slate-700/60 flex items-center justify-center text-amber-400 hover:bg-slate-700/60 transition cursor-pointer shadow-sm"
        >
          <Sun className="w-4 h-4 text-amber-400 fill-amber-400/20" />
        </button>

        {/* Sign In Link */}
        <button className="text-[#00c4cc] hover:text-[#00e5ee] font-semibold text-sm transition-colors cursor-pointer">
          Sign In
        </button>

        {/* Join Now Button */}
        <button className="bg-[#00c4cc] hover:bg-[#00b0b8] active:scale-95 text-white font-semibold text-sm px-5 py-2 rounded-full flex items-center gap-2 shadow-lg shadow-[#00c4cc]/20 transition-all duration-200 cursor-pointer">
          <UserPlus className="w-4 h-4 stroke-[2.5]" />
          <span>Join Now</span>
        </button>
      </div>
    </header>
  );
};

export default Header;