import React from "react";
import { COLORS, FONT } from "../../constant/Constant";

const Header = () => {
  return (
    <div className="w-full text-white px-3 sm:px-6 py-2 sm:py-3 flex justify-between items-center flex-wrap gap-2"
style={{fontFamily: FONT.f1,
  background: "linear-gradient(90deg, " + COLORS.header.h1 + " 0%, " + COLORS.header.h2 + " 50%, " + COLORS.header.h3 + " 100%)"}}>
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold" style={{ background: "linear-gradient(90deg, " + COLORS.header.h1 + " 0%, " + COLORS.header.h2 + " 50%, " + COLORS.header.h3 + " 100%)" }}>
        J
     </div>
      <div>
         <h1 className="text-base sm:text-lg ">Staff Panel</h1>
        <div className="flex items-center gap-2 text-xs sm:text-sm">
         <span>Welcome: John Smith</span>
          <span className="bg-blue-500 px-2 py-0.5 rounded text-xs">
             STAFF001
          </span>
        </div>
       </div>
     </div>
     <button className="bg-pink-500 px-3 sm:px-4 py-1 sm:py-2 rounded-xl hover:bg-pink-600 flex items-center">
    <img src="src\assets\navbaricon\logouticon.png" alt="Logout" className="w-4 h-4 mr-2 inline " /> Logout
   </button>

    </div>
  );
};

export default Header;
