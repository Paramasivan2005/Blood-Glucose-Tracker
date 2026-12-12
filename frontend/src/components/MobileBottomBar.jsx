import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Activity,
  PlusCircle,
  ChartNoAxesCombined,
  UserRound,
} from "lucide-react";

const MobileBottomBar = () => {
  const navItems = [
    { name: "Home", path: "/dashboard", icon: LayoutDashboard },
    { name: "Readings", path: "/readings", icon: Activity },
    { name: "Add", path: "/add-reading", icon: PlusCircle },
    { name: "Reports", path: "/reports", icon: ChartNoAxesCombined },
    { name: "Profile", path: "/profile", icon: UserRound },
  ];

  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full border-t border-gray-200 bg-white px-2 pb-[env(safe-area-inset-bottom)] pt-2 shadow-[0_-4px_15px_rgba(0,0,0,0.08)] md:hidden">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `flex min-w-0 flex-1 flex-col items-center gap-1 py-2 text-[10px] font-medium transition ${
                  isActive
                    ? "text-cyan-600"
                    : "text-gray-400 hover:text-cyan-600"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={21} strokeWidth={isActive ? 2.5 : 2} />
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileBottomBar;
