import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Bell } from "lucide-react";
import { COLORS, FONT } from "../../constant/Constant";
import { fetchMyProfile } from "../../store/features/myProfile/myProfileThunks";
import { logout } from "../../store/features/auth/authThunks";
import { fetchUnreadNotifications } from "../../store/features/notifications/notificationsThunks";
import { type RootState, type AppDispatch } from "../../store/store";

const Header = () => {   
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { profile } = useSelector((state: RootState) => state.myProfile);
  const { unreadCount } = useSelector((state: RootState) => state.notifications);
  const { info: libInfo } = useSelector((state: RootState) => state.libraryInfo);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    dispatch(fetchMyProfile());
    dispatch(fetchUnreadNotifications());
  }, [dispatch]);

  
  const getInitials = (fullName: string) => {
    return fullName ? fullName.charAt(0).toUpperCase() : "?";
  };

  const handleLogout = () => {
    toast.success("Logged out successfully!");
    dispatch(logout());
    setShowLogoutConfirm(false);
  };

  const handleBellClick = () => {
    navigate('/notifications');
  };

  return (
    <>
      <div
        className="w-full text-white px-3 sm:px-6 py-2 sm:py-3 flex justify-between items-center flex-nowrap gap-2"
        style={{
          fontFamily: FONT.f1,
          background:
            "linear-gradient(90deg, " +
            COLORS.header.h1 +
            " 0%, " +
            COLORS.header.h2 +
            " 50%, " +
            COLORS.header.h3 +
            " 100%)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
            style={{
              background:
                "linear-gradient(90deg, " +
                COLORS.header.h1 +
                " 0%, " +
                COLORS.header.h2 +
                " 50%, " +
                COLORS.header.h3 +
                " 100%)",
            }}
          >
            {profile ? getInitials(profile.fullName) : "?"}
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold">{libInfo?.libraryName || "Staff Panel"}</h1>
            <div className="flex items-center gap-2 text-sm sm:text-base font-semibold">
              <span>Welcome: {profile ? profile.fullName : "Loading..."}</span>
              <span className="bg-blue-500 px-2 py-0.5 rounded text-xs">
                {profile ? profile.staffId : "..."}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          
          <button
            onClick={handleBellClick}
            className="relative p-2 rounded-full hover:bg-white/20 transition-colors"
          >
            <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          

          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="bg-pink-500 pl-3 pr-5 sm:px-2  py-1 sm:py-2 rounded-xl hover:bg-pink-600 
                          flex items-center gap-1 shrink-0"
          >
            <img
              src="src/assets/navbaricon/logouticon.png"
              alt="Logout"
              className="w-4 h-4"
            />
            <span className="text-xs sm:text-sm">Logout</span>
          </button>
        </div>
      </div>

     
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl p-6 max-w-sm mx-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Confirm Logout
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to logout?
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
