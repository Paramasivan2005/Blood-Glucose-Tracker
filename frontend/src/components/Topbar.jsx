import React from "react";
import { Bell, Search, Menu } from "lucide-react";

const Topbar = () => {
  return (
    <header className="md:ml-46 lg:ml-61 sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 shadow-sm md:px-8">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        {/* <button className="text-slate-600 md:hidden">
          <Menu size={24} />
        </button> */}

        <div>
          <h2 className="text-lg font-bold text-slate-800">Health Dashboard</h2>
          <p className="hidden text-xs text-slate-500 sm:block">
            Monitor your health every day
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 lg:flex">
          <Search size={17} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-32 bg-transparent text-sm outline-none"
          />
        </div>

        {/* Notification */}
        <button className="relative rounded-xl p-2 text-slate-600 hover:bg-slate-100">
          <Bell size={21} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-100 font-bold text-cyan-700">
            S
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">Sweety User</p>
            <p className="text-xs text-slate-500">Patient</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;