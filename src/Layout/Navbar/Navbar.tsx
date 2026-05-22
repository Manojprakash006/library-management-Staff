import { NavLink } from "react-router-dom";
import { LayoutDashboard, BookOpen, Library, LayoutGrid, Activity, BarChart3, User, PlusCircle, Users, ClipboardList, Calendar, CreditCard } from "lucide-react";
import { FONT, COLORS } from "../../constant/Constant";
import IssueBook from "../../Components/IssueBook/IssueBook";
import { useState } from "react";
import { usePermissions } from "../../hooks/usePermissions";

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Books", path: "/books", icon: BookOpen },
  { name: "Issued", path: "/issued", icon: ClipboardList },
  { name: "Members", path: "/members", icon: Users },
  { name: "Payments", path: "/payments", icon: CreditCard },
  { name: "Reading", path: "/reading", icon: Library },
  { name: "Racks", path: "/racks", icon: LayoutGrid },
  { name: "Activity", path: "/activity", icon: Activity },
  { name: "Requests", path: "/requests", icon: ClipboardList },
  { name: "Leaves", path: "/leaves", icon: Calendar },
  { name: "Analytics", path: "/analytics", icon: BarChart3 },
  { name: "Profile", path: "/profile", icon: User },
];

const Navbar = () => {
  const [showIssueModal, setShowIssueModal] = useState(false);
  const { checkPermission } = usePermissions();

  return (
    <header 
      className="w-full flex justify-center pt-3 pb-3 px-4 select-none"
      style={{ fontFamily: FONT.f1 }}
    >
      <div className="w-full max-w-[1400px] lg:w-[90%] xl:w-[85%] 2xl:w-[75%]">
        <nav className="bg-[#ECECF0] rounded-[24px] sm:rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-white/50 overflow-hidden">
          <div className="overflow-x-auto light-scrollbar px-1.5 py-1.5">
            <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2 w-full lg:justify-between px-1 min-w-max">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-4 py-2.5 rounded-full shrink-0 transition-all duration-300
                       ${isActive
                        ? "bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.08)] scale-[1.02]"
                        : "text-[#717182] hover:text-black hover:bg-white/50"}`
                    }
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <Icon className="w-5 h-5" strokeWidth={2.5} />
                      </div>
                      <span
                        className="text-[14px] whitespace-nowrap hidden sm:block"
                        style={{
                          fontFamily: "Arimo, sans-serif",
                          fontWeight: "600"
                        }}
                      >
                        {item.name}
                      </span>
                    </div>
                  </NavLink>
                );
              })}

              {checkPermission('CAN_MANAGE_ISSUES') && (
                <button
                  onClick={() => setShowIssueModal(true)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full shrink-0 transition-all duration-300 bg-[#0A0A0A] text-white hover:bg-gray-800 shadow-[0_4px_12px_rgba(0,0,0,0.08)] scale-[1.02] ml-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <PlusCircle className="w-5 h-5" strokeWidth={2.5} />
                    </div>
                    <span
                      className="text-[14px] whitespace-nowrap hidden sm:block"
                      style={{
                        fontFamily: "Arimo, sans-serif",
                        fontWeight: "600"
                      }}
                    >
                      Issue
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>
        </nav>
      </div>

      <style>{`
        .light-scrollbar::-webkit-scrollbar {
          height: 3px;
        }
        .light-scrollbar::-webkit-scrollbar-track {
          background: transparent;
          margin: 0 40px;
        }
        .light-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        .light-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.12);
        }
        .light-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 0, 0, 0.05) transparent;
        }
      `}</style>
      
      {showIssueModal && (
        <IssueBook onClose={() => setShowIssueModal(false)} />
      )}
    </header>
  );
};

export default Navbar;