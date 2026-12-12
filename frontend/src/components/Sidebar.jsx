import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Activity,
  PlusCircle,
  ChartNoAxesCombined,
  UserRound,
  Settings,
  LogOut,
  Droplet,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { logout } = useAuth();

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Glucose Readings", path: "/readings", icon: Activity },
    { name: "Add Reading", path: "/add-reading", icon: PlusCircle },
    { name: "Reports", path: "/reports", icon: ChartNoAxesCombined },
    { name: "Profile", path: "/profile", icon: UserRound },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-0 z-100 flex h-screen w-64 flex-col shadow-2xl bg-slate-900 text-white">
      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
        <div className="rounded-xl bg-cyan-400 p-2 text-[#172D4B]">
          <Droplet size={25} />
        </div>

        <div>
          <h1 className="text-2xl font-bold">Sweety</h1>
          <p className="text-xs text-slate-300">Blood Glucose Tracker</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-8">
        <p className="mb-5 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          Main Menu
        </p>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/dashboard"}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-cyan-400 text-[#172D4B] shadow-lg"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Logout */}
      <div className="border-t border-white/10 p-4">
        <button
          onClick={logout}
          className="cursor-pointer flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
