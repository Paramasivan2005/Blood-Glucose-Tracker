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
    <aside className="fixed left-0 top-0 z-100 hidden h-screen w-48 flex-col bg-slate-900 text-white shadow-2xl transition-all duration-300 md:flex lg:w-64">
      {/* Logo */}
      <div className="flex h-20 shrink-0 items-center justify-center gap-3 border-b border-slate-700 px-4 lg:justify-start">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-slate-900">
          <Droplet size={25} />
        </div>

        <span className="text-xl font-bold tracking-wide">Sweety</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto px-3 py-6">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3.5 transition-all duration-200 ${
                  isActive
                    ? "bg-cyan-400 text-slate-900 shadow-lg shadow-cyan-400/20"
                    : "text-slate-300 hover:bg-slate-800 hover:text-cyan-400"
                }`
              }
            >
              <Icon size={21} className="shrink-0" />

              <span className="whitespace-nowrap text-sm font-medium">
                {item.name}
              </span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="shrink-0 border-t border-slate-700 p-3">
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3.5 text-slate-300 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={21} className="shrink-0" />

          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;