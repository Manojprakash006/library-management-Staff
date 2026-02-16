import React from "react";
import { NavLink } from "react-router-dom";
import { FONT ,COLORS} from "../../constant/Constant";

const Navbar = () => {

  const activeClass ="bg-white  text-blue-600 font-semibold  rounded-xl p-1 m-1 flex items-center gap-2";
      const normalClass = "hover:text-blue-600 flex items-center gap-2 p-1 m-1 rounded-xl";

  return (
    <div style={{ fontFamily: FONT.f1, background: COLORS.books.b1 }} className="w-full justify-center items-center flex">
    <div className="bg-gray-200 py-3 px-8 m-6 rounded-2xl md:rounded-full w-auto flex flex-nowrap gap-6 overflow-x-auto scrollbar-hide">
     <NavLink to="/" className={({ isActive }) => isActive ? activeClass : normalClass}>
      <img src="src/assets/navbaricon/dashbord.png" alt="d" />
       Dashboard</NavLink>
     <NavLink to="/books" className={({ isActive }) => isActive ? activeClass : normalClass}>
       <img src="src/assets/navbaricon/bookicon.png" alt="b" />
         Books</NavLink>
       <NavLink to="/reading" className={({ isActive }) => isActive ? activeClass : normalClass}>
        <img src="src/assets/navbaricon/readingicon.png" alt="r" />
         Reading </NavLink>
       <NavLink to="/racks" className={({ isActive }) => isActive ? activeClass : normalClass}>
        <img src="src/assets/navbaricon/racks.png" alt="r" />
        Racks </NavLink>
      <NavLink to="/activity" className={({ isActive }) => isActive ? activeClass : normalClass}>
         <img src="src/assets/navbaricon/activityicon.png" alt="a" />
         Activity </NavLink>
       <NavLink to="/analytics" className={({ isActive }) => isActive ? activeClass : normalClass}>
         <img src="src/assets/navbaricon/analyticsicon.png" alt="a" />
         Analytics </NavLink>
       <NavLink to="/profile" className={({ isActive }) => isActive ? activeClass : normalClass}>
         <img src="src/assets/navbaricon/profileicon.png" alt="p" />
         Profile </NavLink>
      </div>
   </div>
 );
};

export default Navbar;
