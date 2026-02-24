import React from "react";
import { NavLink } from "react-router-dom";
import { FONT, COLORS } from "../../constant/Constant";

import dashboard from "../../assets/navbaricon/dashbord.png";
import book from "../../assets/navbaricon/bookicon.png";
import reading from "../../assets/navbaricon/readingicon.png";
import racks from "../../assets/navbaricon/racks.png";
import activity from "../../assets/navbaricon/activityicon.png";
import analytics from "../../assets/navbaricon/analyticsicon.png";
import profile from "../../assets/navbaricon/profileicon.png";

const navItems = [
  { name: "Dashboard", path: "/", icon: dashboard },
  { name: "Books", path: "/books", icon: book },
  { name: "Reading", path: "/reading", icon: reading },
  { name: "Racks", path: "/racks", icon: racks },
  { name: "Activity", path: "/activity", icon: activity },
  { name: "Analytics", path: "/analytics", icon: analytics },
  { name: "Profile", path: "/profile", icon: profile },
];

const Navbar = () => {
  return (
    <div
      style={{ fontFamily: FONT.f1, background: COLORS.books.b2 }}
      className="w-full flex justify-center"
    >
      <div className="w-full md:w-[77%] px-2 mt-4 relative">
        <div className="bg-[#ECECF0] rounded-full shadow px-2 py-2 flex items-center gap-2 overflow-x-auto scrollbar-hide">

          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-center md:justify-start gap-2 
                 px-2 md:px-4 py-2 rounded-full
                 min-w-[48px] md:min-w-fit
                 text-[10px] md:text-sm font-medium transition
                 ${isActive ? "bg-white text-black shadow" : "text-black"}`
              }
            >
              <img
                src={item.icon}
                alt={item.name}
                className="h-5 w-5 md:h-6 md:w-6"
              />
              <span className="hidden md:inline">{item.name}</span>
            </NavLink>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Navbar;