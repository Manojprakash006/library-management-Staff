import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, BookOpen, Library, LayoutGrid, Activity, BarChart3, User } from "lucide-react";
import { FONT, COLORS } from "../../constant/Constant";

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Books", path: "/books", icon: BookOpen },
  { name: "Reading", path: "/reading", icon: Library },
  { name: "Racks", path: "/racks", icon: LayoutGrid },
  { name: "Activity", path: "/activity", icon: Activity },
  { name: "Analytics", path: "/analytics", icon: BarChart3 },
  { name: "Profile", path: "/profile", icon: User },
];

const Navbar = () => {
 

  return (
    <div
      style={{ fontFamily: FONT.f1, background: COLORS.books.b2 }}
      className="w-full flex justify-center p-1.5 sm:px-1"
    >
      
      <div className="w-full px-1 sm:px-2">
       
        <div className="bg-[#ECECF0] rounded-2xl shadow px-3 py-2 overflow-x-auto backdrop-blur-md">
          <div
            className="flex flex-nowrap items-center justify-between pl-4 pr-4
          gap-1 sm:gap-2 md:gap-3 min-w-max"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `flex items-center justify-center gap-1 sm:gap-2 
                  px-2 sm:px-1 md:px-4 py-2 rounded-full
                  text-[9px] sm:text-[10px] md:text-sm font-medium
                  shrink-0
                  ${
                    isActive
                      ? "bg-white text-black shadow-md ring-2 ring-blue-500/20"
                      : "text-gray-600 hover:bg-white/50 hover:text-gray-900"
                  }`
                  }
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5 md:h-5 md:w-5" />
                  <span className="hidden sm:inline">{item.name}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;